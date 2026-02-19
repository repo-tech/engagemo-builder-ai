import { defineFeature, loadFeature } from "jest-cucumber";
import { mount, shallow, ShallowWrapper } from "enzyme";
import { act } from "@testing-library/react";
import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";

import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import CustomisableUserProfiles from "../../src/CustomisableUserProfiles.web";
import MyProfile, { BootstrapInput } from "../../src/MyProfile/MyProfile.web";
import LogoutModal from "../../src/LogoutModal.web";
import OptionLayout from "../../src/OptionLayout.web";
import ProfileOption from "../../src/ProfileOption.web";
import ProfileUpdatedModal from "../../src/MyProfile/ProfileUpdatedModal.web";
import CustomisableUserProfilesController from "../../src/CustomisableUserProfilesController";
import ChangePassword, {
  CommonButtons,
  ConfirmPasswordMessages,
  PasswordInput,
} from "../../src/ChangePassword/ChangePassword.web";
const navigation = require("react-navigation");

const screenProps = {
  navigation: navigation,
  id: "CustomisableUserProfiles",
};

const feature = loadFeature(
  "./__tests__/features/CustomisableUserProfiles-scenario.web.feature"
);

defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });

  test("User navigates to CustomisableUserProfiles", ({
    given,
    when,
    then,
  }) => {
    let wrapper: ShallowWrapper;
    given("I am a user loading CustomisableUserProfiles", () => {
      wrapper = shallow(<CustomisableUserProfiles {...screenProps} />);
    });

    then("CustomisableUserProfiles will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("User navigates to LogoutModal", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    const props = {
      doLogout: jest.fn(),
      configJSON: {
        logout: {
          title: `Are you sure you want to`,
          subTitle: `Log Out?`,
        },
      },
      handleCloseLogoutModal: jest.fn(),
    };
    given("I am a user loading LogoutModal", () => {
      wrapper = shallow(<LogoutModal {...props} />);
    });

    then("LogoutModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("User navigates to OptionLaout", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    const props = {
      redirect: jest.fn(),
      configJSON: {},
      handleLogOut: jest.fn(),
    };
    given("I am a user loading OptionLaout", () => {
      wrapper = shallow(<OptionLayout {...props} />);
    });

    then("OptionLaout will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("User navigates to ProfileOption", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    const props = {
      image: "image",
      option: "Log Out",
      callback: jest.fn(),
    };
    given("I am a user loading ProfileOption", () => {
      wrapper = shallow(<ProfileOption {...props} />);
    });

    then("ProfileOption will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("User navigates to ProfileUpdateModal", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    const props = {
      configJSON: {
        profileUpdated: {
          title: `Profile Updated Successfully!`,
          subTitle: `You have successfully updated your profile.`,
        },
      },
      handleCloseModal: jest.fn(),
    };
    given("I am a user loading ProfileUpdateModal", () => {
      wrapper = shallow(<ProfileUpdatedModal {...props} />);
    });

    then("ProfileUpdateModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("CustomisableUserProfilesController", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: CustomisableUserProfilesController;
    let message: Message;
    let mockResponse = {
      data: {
        id: 1,
        attributes: {
          full_name: "John Doe",
          email: "jhon@yopmail.com",
          gender: "male",
          summary: "test",
          password: "password",
          institution: "IIT",
          image: "string",
        },
      },
    };
    let profileState = {
      id: 1,
      fullName: "John Doe",
      email: "jhon@yopmail.com",
      gender: "male",
      summary: "test",
      currentPassword: "password",
      institution: "IIT",
      image: "string",
    };
    given("CustomisableUserProfilesController is loaded", () => {
      wrapper = shallow(<CustomisableUserProfiles {...screenProps} />);
    });
    when("CustomisableUserProfilesController is initialized", () => {
      instance = wrapper.instance() as CustomisableUserProfilesController;
      instance.getProfileData()
      instance.updateProfileData({fullName:"Jhone new"})
      instance.handleChangePassword('Password', 'Password@123')
    });
    then("GET profile data api call is successful", () => {
      window.localStorage.setItem("authToken", "token");
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        mockResponse
      );
      instance.apiProfileDataCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      expect(wrapper.state("profile")).toEqual(profileState);
    });
    then("UPDATE profile data api call is successful", () => {
      window.localStorage.setItem("authToken", "token");
      instance.getProfileData = jest.fn();
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        mockResponse
      );
      instance.apiUpdateProfileDataCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      expect(instance.getProfileData).toHaveBeenCalled();
    });
    then("redirect executes without error", () => {
      instance.getProfileData = jest.fn();
      instance.redirect("My Profile");
      expect(instance.getProfileData).toHaveBeenCalled();
      expect(wrapper.state("headerTitle")).toEqual("My Profile");
    });
    then("handleLogOut executes without error", () => {
      instance.handleLogOut();
      expect(wrapper.state("logoutOpenModal")).toEqual(true);
    });
    then("doLogout executes without error", () => {
      instance.doLogout();
      const token = window.localStorage.getItem("authToken");
      expect(token).toEqual(null);
    });
    // then("getProfileData executes without error",()=>{
    //   const returnValue = instance.getProfileData()
    //   expect(returnValue).toBe(true);
    // })
    // then("updateProfileData executes without error",()=>{
    //   const returnValue = instance.updateProfileData({fullName:"Jhone new"})
    //   expect(returnValue).toBe(true);
    // })
    then("handleCloseLogoutModal executes without error", () => {
      instance.handleCloseLogoutModal();
      expect(wrapper.state("logoutOpenModal")).toEqual(false);
    });
    then("setInputValue executes without error", () => {
      instance.setInputValue("inputvalue");
      expect(wrapper.state("txtInputValue")).toEqual("inputvalue");
    });
    then("setEnableField executes without error", () => {
      instance.setEnableField();
      expect(wrapper.state("enableField")).toEqual(true);
    });
    then("hideModal executes without error", () => {
      instance.hideModal();
      expect(wrapper.state("isVisibleModal")).toEqual(false);
    })
    then("handleClickShowPassword executes without error",()=>{
      instance.handleClickShowPassword()
      expect(wrapper.state("showPassword")).toEqual(false);
    })
    then("handleClickShowNewPassword executes without error",()=>{
      instance.handleClickShowNewPassword()
      expect(wrapper.state("showNewPassword")).toEqual(false);
    })
    then("handleClickShowConfirmPassword executes without error",()=>{
      instance.handleClickShowConfirmPassword()
      expect(wrapper.state("showConfirmPassword")).toEqual(false);
    })
    then("handleCancel executes without error",()=>{
      instance.handleCancel()
    })
    then("hideErrorModal executes without error",()=>{
      instance.hideErrorModal()
      expect(wrapper.state("isVisibleErrorModal")).toEqual(false);
    })
  });
  test("User navigates to MyProfile", ({ given, when, then }) => {
    let wrapper: any;
    const props = {
      profile: {
        fullName: "John Doe",
        email: "john@yopmail.com",
        institution: "IIT",
        gender: "male",
        summary: "This is summary",
        currentPassword: "password",
      },
      configJSON: {
        profileUpdated: {
          title: `Profile Updated Successfully!`,
          subTitle: `You have successfully updated your profile.`,
        },
        errorMessage: {
          institution: "invalid"
        }
      },
      updateProfileData: jest.fn(),
    };
    given("I am a user loading MyProfile", () => {
      wrapper = shallow(<MyProfile {...props} />);
    });

    then("MyProfile will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("I click on select image circle layout", async () => {
      wrapper.find(`[data-testid="edit-save-button"]`).simulate("click");
      wrapper
        .find(`[data-testid="select-image-circle-layout"]`)
        .simulate("click");
      const uploadInputProps: any = wrapper
        .find(`[data-testid="image-upload-input"]`)
        .props();
      const mockFile = new File(["mockContent"], "mockFile.png", {
        type: "image/png",
      });
      uploadInputProps.onChange({ target: { files: [mockFile] } });
      wrapper.find(`[data-testid="cancel-btn"]`).simulate("click");
      wrapper.find(`[data-testid="edit-save-button"]`).simulate("click");
      wrapper.find(`[data-testid="edit-save-button"]`).simulate("click");
      const profileUpdateProps: any = wrapper
        .find(`[data-testid="profile-update-modal"]`)
        .props();
      profileUpdateProps.handleCloseModal();
      expect(wrapper).toBeTruthy();
    });
    then("I am typing in input fields", async () => {
      wrapper.find(`[data-testid="edit-save-button"]`).simulate("click");
      wrapper
        .find(`[data-testid="fullName"]`)
        .simulate("change", { target: { value: "John new" } });
        wrapper
        .find(`[data-testid="institution"]`)
        .simulate("change", { target: { value: " ",name: "institution" } });
      wrapper.find(`[data-testid="edit-save-button"]`).simulate("click");
      expect(wrapper).toBeTruthy();
    });
    then("I am click on show password", async () => {
      wrapper = mount(<MyProfile {...props} />);
      wrapper.find(`[data-testid="edit-save-button"]`).at(0).simulate("click");
      wrapper.find(`[data-testid="show-password"]`).at(0).simulate("click");
      expect(wrapper).toBeTruthy();
    });
    then("I enter invalid input", async () => {
      const props = {
        profile: {
          fullName: "",
          email: "",
          institution: "",
          gender: "",
          summary: "",
          currentPassword: "",
        },
        configJSON: {
          profileUpdated: {
            title: `Profile Updated Successfully!`,
            subTitle: `You have successfully updated your profile.`,
          },
          errorMessage: {
            password: `Please enter a valid password.<br/>Your password must Include at least :<br/>- 8 characters length<br/>- One upper case character (A-Z)<br/>- One lower case character (a-z)<br/>- One digit (0-9)<br/>- One Symbol/Special character (!,#,$,etc)`,
            institution: `Please enter a valid Institution`,
            email: `Please enter a valid email`,
            fullName: `Please enter a valid name`,
            imageSize: `File size should be less than 50 KB`,
            imageFormat: `Supported formats: JPEG and PNG`,
          },
        },
        updateProfileData: jest.fn(),
      };
      wrapper = mount(<MyProfile {...props} />);
      wrapper.find(`[data-testid="edit-save-button"]`).at(0).simulate("click");
      wrapper.find(`[data-testid="fullName"]`).at(0).simulate("change",{target:{value:""}});
      wrapper.find(`[data-testid="email"]`).at(0).simulate("change",{target:{value:""}});
      wrapper.find(`[data-testid="institution"]`).at(0).simulate("change",{target:{value:""}});
      wrapper.find(`[data-testid="currentPassword"]`).at(0).simulate("change",{target:{value:""}});
      wrapper.find(`[data-testid="edit-save-button"]`).at(0).simulate("click");
      expect(wrapper).toBeTruthy();
    });
    then("I enter invalid image", async () => {
      const props = {
        profile: {
          fullName: "John Doe",
          email: "john@yopmail.com",
          institution: "IIT",
          gender: "male",
          summary: "This is summary",
          currentPassword: "password",
        },
        configJSON: {
          errorMessage: {
            imageFormat: "error",
            imageSize: "error",
          },
          profileUpdated: {
            title: `Profile Updated Successfully!`,
            subTitle: `You have successfully updated your profile.`,
          },
        },
        updateProfileData: jest.fn(),
      };
      wrapper = mount(<MyProfile {...props} />);
      wrapper.find(`[data-testid="edit-save-button"]`).at(0).simulate("click");
      wrapper
        .find(`[data-testid="select-image-circle-layout"]`)
        .at(0)
        .simulate("click");
      const uploadInputProps: any = wrapper
        .find(`[data-testid="image-upload-input"]`)
        .props();
      const mockFile = new File(["mockContent"], "mockFile.gif", {
        type: "image/gif",
      });
      uploadInputProps.onChange({ target: { files: [mockFile] } });
      wrapper.find(`[data-testid="edit-save-button"]`).at(0).simulate("click");
      expect(wrapper).toBeTruthy();
    });
    then("I enter invalid image with wrong size", async () => {
      const props = {
        profile: {
          fullName: "John Doe",
          email: "john@yopmail.com",
          institution: "IIT",
          gender: "male",
          summary: "This is summary",
          currentPassword: "password",
        },
        configJSON: {
          errorMessage: {
            imageFormat: "error",
            imageSize: "error",
          },
          profileUpdated: {
            title: `Profile Updated Successfully!`,
            subTitle: `You have successfully updated your profile.`,
          },
        },
        updateProfileData: jest.fn(),
      };
      wrapper = mount(<MyProfile {...props} />);
      wrapper.find(`[data-testid="edit-save-button"]`).at(0).simulate("click");
      wrapper
        .find(`[data-testid="select-image-circle-layout"]`)
        .at(0)
        .simulate("click");
      const uploadInputProps: any = wrapper
        .find(`[data-testid="image-upload-input"]`)
        .props();
      act(() => {
        const desiredSizeInBytes = 1000000;
        const uint8Array = new Uint8Array(desiredSizeInBytes);
        uint8Array.fill(0);
        const blob = new Blob([uint8Array], {
          type: "application/octet-stream",
        });
        const mockFile = new File([blob], "mockFile.png", {
          type: "image/png",
        });
        uploadInputProps.onChange({ target: { files: [mockFile] } });
        wrapper
          .find(`[data-testid="edit-save-button"]`)
          .at(0)
          .simulate("click");
      });
      expect(wrapper).toBeTruthy();
    });
    then("I click on cancel on edit home page", async () => {
      const props = {
        profile: {
          fullName: "John Doe",
          email: "john@yopmail.com",
          institution: "IIT",
          gender: "male",
          summary: "This is summary",
          currentPassword: "password",
        },
        configJSON: {
          errorMessage: {
            imageFormat: "error",
            imageSize: "error",
          },
          profileUpdated: {
            title: `Profile Updated Successfully!`,
            subTitle: `You have successfully updated your profile.`,
          },
        },
        updateProfileData: jest.fn(),
        redirect: jest.fn(),
      };
      wrapper = mount(<MyProfile {...props} />);
      wrapper.find(`[data-testid="cancel-btn"]`).at(0).simulate("click");
      expect(wrapper).toBeTruthy();
    });
  });

  test("User navigates to ChangePassword", ({ given, when, then }) => {
    // let wrapper: ShallowWrapper;
    let instance: CustomisableUserProfilesController;
    given("I am a user loading ChangePassword", () => {
      // wrapper = shallow(<ChangePassword navigation='' id=''/>);
      const wrapper = mount(<ChangePassword navigation="" id="" />);
      expect(wrapper).toBeDefined();
    });
    then("User can submit the form", () => {
      const wrapper = mount(<ChangePassword navigation='' id=''/>);
      instance = wrapper.instance() as CustomisableUserProfilesController;
      const form = wrapper.find('form');
      
      const oldpasswordInput= wrapper.find(`[data-test-id="oldpassword"]`)
      oldpasswordInput.simulate('change', { target: { name: 'old_password', value: 'password@123' } });
      oldpasswordInput.find(`[data-test-id="eyeicon"]`).at(0).simulate('click');
      
      const confirmpasswordInput= wrapper.find(`[data-test-id="confirmpassword"]`)
      confirmpasswordInput.simulate('change', { name: 'confirm_new_password', target: { value: 'Password@12345' } });
      confirmpasswordInput.find(`[data-test-id="eyeicon"]`).at(1).simulate('click');
     
      const newpasswordInput= wrapper.find(`[data-test-id="newpassword"]`)
      newpasswordInput.simulate('change', { name: 'new_password', target: { value: 'Password@12345' } });
      newpasswordInput.find(`[data-test-id="eyeicon"]`).at(2).simulate('click');
      expect(wrapper.find(".error")).toHaveLength(0);
      form.simulate("submit");

      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {data:"Password update success"}
      );
      instance.postChangePasswordApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {errors:[{password:"must be different"}]}
      );
      instance.postChangePasswordApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);

      
    });
    then("button click behaviour", () => {
      const wrapper = mount(<ChangePassword navigation="" id="" />);
      const commonButtonsComponent = wrapper.find("CommonButtons"); // Mock the CommonButtons component's function
      commonButtonsComponent
        .find(`[data-test-id="btnAddGroup"]`)
        .simulate("click"); // Expect that the mock function was called
      commonButtonsComponent
        .find(`[data-test-id="btnCancel"]`)
        .simulate("click"); // Expect that the mock function was called
    });
  });

  test("User navigates to CommonButtons", ({ given, then }) => {
    given("I am a user loading CommonButtons", () => {
      const wrapper = shallow(
        <CommonButtons
          error={false}
          handleCancel={() => {}}
          values={{
            old_password: "",
            new_password: "",
            confirm_new_password: "",
          }}
          handleChangePassword={() => {}}
        />
      );
      expect(wrapper.exists()).toBe(true);
    });
    then('renders the "Cancel" and "Done" buttons', () => {
      const wrapper = shallow(
        <CommonButtons
          error={false}
          handleCancel={() => {}}
          values={{
            old_password: "",
            new_password: "",
            confirm_new_password: "",
          }}
          handleChangePassword={() => {}}
        />
      );
      expect(wrapper.find('[data-test-id="btnCancel"]').text()).toEqual(
        "Cancel"
      );
      expect(wrapper.find('[data-test-id="btnAddGroup"]').text()).toEqual(
        "Done"
      );
    });
  });

  test("User navigates to ConfirmPasswordMessages", ({ given, then }) => {
    given("I am a user loading ConfirmPasswordMessages", () => {
      const wrapper = shallow(
        <ConfirmPasswordMessages
          errors={{}}
          values={{
            old_password: "password123",
            confirm_new_password: "password",
            new_password: "password",
          }}
        />
      );
      expect(wrapper.exists()).toBe(true);
    })
    then('displays success message when passwords match', () => { 
      const wrapper = shallow( <ConfirmPasswordMessages errors={{}} values={{ old_password: 'password123', confirm_new_password: 'password', new_password: 'password' }} />); 
      expect(wrapper.find('div').text()).toEqual('Passwords matched'); });
    then('displays an empty div when passwords do not match', () => { 
      const wrapper = shallow( <ConfirmPasswordMessages errors={{ confirm_new_password: true, new_password: true }} values={{ old_password: 'password123', confirm_new_password: 'password', new_password: 'otherpassword' }} />);
      expect(wrapper.find('div').text()).toEqual(' '); });
    then('displays the error message when passwords do not match', () => {
       const wrapper = shallow( <ConfirmPasswordMessages errors={{ confirm_new_password: true, new_password: true }} values={{  old_password: 'password123', confirm_new_password: 'password', new_password: 'otherpassword' }} />); 
       expect(wrapper.find('div').text()).not.toEqual('Passwords matched'); });
  })

  test("User navigates to PasswordInput", ({ given, then }) => {
    given('I am a User loading PasswordInput', () => { 
      const wrapper = shallow( <PasswordInput label="Password" name="password" value="" onChange={(e) => {e.persist();}} enablePasswordField={false} handleClickShowPassword={() => {}} error={false} placeholder="Password" isSuccess={false} />); 
      expect(wrapper.exists()).toBe(true); 
    });
    then('renders password input with placeholder styling when value is empty', () => { 
      const wrapper = shallow( <PasswordInput label="Password" name="password" value="" onChange={(e) => {e.persist();}} enablePasswordField={false} handleClickShowPassword={() => {}} error={false} placeholder="Password" isSuccess={false} />); 
      expect(wrapper.find('input').prop('style')).toEqual({
          borderRadius: "8px",
          border: "1px solid #C0C0C0",
          padding: "8px 15px",
          marginTop: "10px",
          display: "block",
          width: "100%",
          minHeight: "50px",
          fontFamily: "Poppins",
          fontSize: "18px",
          color: "#3f526d",
        }, 
      );
     });

     then('renders success styling when isSuccess is true', () => {
       const wrapper = shallow( <PasswordInput label="Password" name="password" value="password" onChange={(e) => {e.persist();}} enablePasswordField={false} handleClickShowPassword={() => {}} error={false} placeholder="Password" isSuccess={true} />); 
       expect(wrapper.find('label').prop('style')).toEqual({
        fontFamily: "Poppins",
        fontSize: "14px",
        fontWeight: 600,
        color: "#108336",
      });
      expect(wrapper.find("input").prop("style")).toEqual({
        borderRadius: "8px",
        border: "1px solid  #108336",
        padding: "8px 15px",
        marginTop: "10px",
        display: "block",
        width: "100%",
        minHeight: "50px",
        fontSize: "16px",
      });
    });

     then('renders error styling when error is true', () => { 
      const wrapper = shallow( <PasswordInput label="Password" name="password" value="" onChange={(e) => {e.persist();}} enablePasswordField={false} handleClickShowPassword={() => {}} error={true} placeholder="Password" isSuccess={false} />); 
      expect(wrapper.find('label').prop('style')).toEqual({
        fontFamily: "Poppins",
        fontSize: "14px",
        fontWeight: 600,
        color: "#fe575a",
      });
    });
  });

  test("User navigates to Gender Select Option", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    const props = {
      doLogout: jest.fn(),
      configJSON: {
        logout: {
          title: `Are you sure you want to`,
          subTitle: `Log Out?`,
        },
      },
      handleCloseLogoutModal: jest.fn(),
    };
    given("I am a User loading Edit profile", () => {
      wrapper = shallow(<BootstrapInput />);
    });

    then("Gender Select Option will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
});

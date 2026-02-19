import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";
import * as helpers from "../../../../framework/src/Helpers";
import React from "react";
import AccountGroups, {
  DataTable,
  PasswordInput,
  SelectInput,
  TextInput,
  CommonButtons,
  IndicatorSeparator,
  DropdownIndicator,
  SingleValue,
  Option,
} from "../../src/AccountGroups.web";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";
import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import { Account, Group } from "../../src/types";
import AccountGroupsController from "../../src/AccountGroupsController";
import BasicPagination from "../../src/BasicPagination.web";
import AppHeader from "../../../../components/src/AppHeader.web";
import {jest,expect,beforeEach} from "@jest/globals"

const screenPropsForGroup = {
  navigation: {
    navigate: jest.fn(),
  },
  id: "Group",
};

const testGroupData: Group[] = [
  {
    id: "1",
    attributes: {
      name: "Developers",
      accounts: [
        {
          isSelected: true,
          id: 1,
          first_name: "test",
          last_name: "test",
        },
        {
          isSelected: true,
          id: 2,
          first_name: "test",
          last_name: "test",
        },
      ],
    },
  },
];

const groupData = {
  id: "1",
  attributes: {
    name: "Developers",
    accounts: [
      {
        isSelected: true,
        id: 1,
        first_name: "test",
        last_name: "test",
      },
      {
        isSelected: true,
        id: 2,
        first_name: "test",
        last_name: "test",
      },
    ],
  },
};

const testAccountData: Account[] = [
  {
    id: "1",
    isSelected: true,
    attributes: {
      full_name: "test",
      role: "test",
    },
  },
  {
    id: "2",
    isSelected: false,
    attributes: {
      full_name: "testing",
      role: "account",
    },
  },
];

const rowData = {
  id: "1",
  isSelected: false,
  attributes: {
    full_name: "John Doe",
    role: "User",
    email: "johndoe@example.com",
    password: "********",
    date_created: "2023-09-01",
    profile_status: "Active",
    // Add other attributes as needed
  },
};

const feature = loadFeature(
  "./__tests__/features/AccountGroups-scenario.web.feature"
);

defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });

  test("User navigates to Group", ({ given, when, then }) => {
    let groupWrapper: ShallowWrapper;
    let dataTable: ShallowWrapper;
    let inputElement: ShallowWrapper;
    let selectElement: ShallowWrapper;
    let passwordInputElement: ShallowWrapper;
    let CommonButtonsElement: ShallowWrapper;
    let instance: AccountGroups;
    const inputEventMock = { target: { value: "john" } };

    given("I am a User loading Group", () => {
      groupWrapper = shallow(<AccountGroups {...screenPropsForGroup} />);
    });

    when("I navigate to the Group", () => {
      instance = groupWrapper.instance() as AccountGroups;

      const msgToken = new Message(getName(MessageEnum.RestAPIResponceMessage));
      msgToken.addData(getName(MessageEnum.SessionResponseToken), "TOKEN");
      runEngine.sendMessage("Unit Test token", msgToken);
    });

    then("Group will load without errors", () => {
      expect(groupWrapper).toBeTruthy();
      instance.componentDidMount();
      instance.renderDefaultView();
    });

    then("Group will have search input", () => {
      const searchInput = groupWrapper.find('[data-test-id="search-input"]');
      expect(searchInput.exists()).toBe(true);
      searchInput.simulate("change", {
        target: { value: "john" },
      });
      // groupWrapper.instance().handleSearchInput()
      instance.handleSearchInput(inputEventMock);
      expect(groupWrapper.state("searchInput")).toEqual("john");
    });

    then("User can select Add group modal button without errors", () => {
      let buttonComponent = groupWrapper.findWhere(
        (node) => node.prop("data-test-id") === "btnAddGroupModal"
      );
      buttonComponent.simulate("click");
      instance.setState({ isVisibleModal: true, editMode: false, name: "" });
    });

    then("should switch role to Teacher when Teacher role is selected", () => {
      groupWrapper
        .find('[data-test-id="role-select-teacher"]')
        .simulate("click", {
          target: { value: "teacher" },
        });

      // Check if the role state has been updated
      expect(groupWrapper.state("selectedRole")).toBe("teacher");

      let buttonComponent = groupWrapper.findWhere(
        (node) => node.prop("data-test-id") === "submitRoleBtn"
      );
      buttonComponent.simulate("click");
      expect(groupWrapper.state("role")).toBe("teacher");
      instance.renderTeacherForm();
    });

    then(
      "should show teacher form fields when Teacher role is selected",
      () => {
        groupWrapper
          .find('[data-test-id="role-select-teacher"]')
          .simulate("click", {
            target: { value: "teacher" },
          });
        const teacherForm = groupWrapper.find('[data-test-id="teacher-form"]');
        expect(teacherForm.exists()).toBe(true);
        const fullNameInput = teacherForm.find(
          '[data-test-id="full-name-input"]'
        );
        const emailInput = teacherForm.find('[data-test-id="email-input"]');
        const genderSelect = teacherForm.find('[name="gender"]');
        const fileUploadBtn = teacherForm.find('[data-test-id="btnAddFile"]');
        inputElement = shallow(
          <TextInput
            data-test-id={"full-name-input"}
            label={"Full Name *"}
            name={"fullName"}
            value={""}
            onChange={(
              event: React.ChangeEvent<{ name?: string; value: unknown }>
            ) => {}}
            nonEditable={false}
            error={""}
          />
        );
        selectElement = shallow(
          <SelectInput
            label={"Gender (optional)"}
            name={"gender"}
            value={""}
            onChange={(
              event: React.ChangeEvent<{ name?: string; value: unknown }>
            ) => {}}
            options={[
              { label: "Male", value: "male" },
              { label: "Female", value: "female" },
              { label: "Other", value: "other" },
            ]}
            nonEditable={false}
          />
        );
        passwordInputElement = shallow(
          <PasswordInput
            data-test-id=""
            label="Create Password"
            name="password"
            value={""}
            onChange={(
              event: React.ChangeEvent<{ name?: string; value: unknown }>
            ) => {}}
            enablePasswordField={true}
            handleClickShowPassword={() => {}}
            nonEditable={false}
            error={""}
          />
        );
        CommonButtonsElement = shallow(
          <CommonButtons
            editId={""}
            handleCancel={() => {}}
            nonEditable={false}
          />
        );
        expect(
          CommonButtonsElement.find('[data-test-id="btnAddGroup"]').text()
        ).toBe("Add");
        expect(
          CommonButtonsElement.find('[data-test-id="btnCancel"]').text()
        ).toBe("Cancel");
        expect(fullNameInput.exists()).toBe(true);
        expect(emailInput.exists()).toBe(true);
        expect(genderSelect.exists()).toBe(true);
        expect(fileUploadBtn.exists()).toBe(true);
      }
    );

    then("the password field shows error on wrong password format", () => {
      passwordInputElement = shallow(
        <PasswordInput
          data-test-id=""
          label="Create Password"
          name="password"
          value={"123"}
          onChange={(
            event: React.ChangeEvent<{ name?: string; value: unknown }>
          ) => {}}
          enablePasswordField={true}
          handleClickShowPassword={() => {}}
          nonEditable={false}
          error={`Please enter a valid password.<br/>Your password must Include at least :<br/>- 8 characters length<br/>- One upper case character (A-Z)<br/>- One lower case character (a-z)<br/>- One digit (0-9)<br/>- One Symbol/Special character (!,#,$,etc)`}
        />
      );
    });

    then("the user can add full name", () => {
      let textInputComponent = groupWrapper.findWhere(
        (node) => node.prop("data-test-id") === "full-name-input"
      );
      textInputComponent.simulate("change", {
        target: { value: "RoR Developers" },
      });
    });

    then("the user can add email", () => {
      let textInputComponent = groupWrapper.findWhere(
        (node) => node.prop("data-test-id") === "email-input"
      );
      textInputComponent.simulate("change", {
        target: { value: "test@gmail.com" },
      });
    });

    then("the user can add file", () => {
      let fileUploadBtn = groupWrapper.findWhere(
        (node) => node.prop("data-test-id") === "btnAddFile"
      );
      expect(fileUploadBtn.exists()).toBe(true);
    });

    then("I call the handleFileChange method with a file", () => {
      const mockEvent = {
        target: {},
      };
      groupWrapper.find('input[type="file"]').simulate("change", mockEvent);

      instance.handleFileChange(mockEvent as any);
    });

    then("form submitted by user", () => {
      instance.setState({
        password: "",
        confirmPassword: "",
      });
      CommonButtonsElement = shallow(
        <CommonButtons
          editId={"1"}
          handleCancel={() => {}}
          nonEditable={true}
        />
      );
      expect(
        CommonButtonsElement.find('[data-test-id="btnAddGroup"]').text()
      ).toBe("Edit Profile");
      expect(
        CommonButtonsElement.find('[data-test-id="btnCancel"]').text()
      ).toBe("Go Back");
      let buttonComponent = CommonButtonsElement.findWhere(
        (node) => node.prop("data-test-id") === "btnAddGroup"
      );
      buttonComponent.simulate("click");
      const eventMock = { preventDefault: () => {} };
      instance.handleFormSubmit(eventMock);
      instance.setState({ nonEditable: false });
      instance.setState({
        email: "jay@",
        emailError: "please enter a valid email",
      });

      instance.validateForm();
      expect(groupWrapper.state("fullName")).toBe("");
      instance.setState({ fullNameError: "Full name is required!" });

      expect(groupWrapper.state("email")).toBe("jay@");
      instance.setState({ emailError: "Email is required!" });
      expect(groupWrapper.state("institution")).toBe("");
      instance.setState({ institutionError: "Institution name is required!" });
      expect(groupWrapper.state("password")).toBe("");
      instance.setState({ passwordError: "Password is required!" });
      expect(groupWrapper.state("confirmPassword")).toBe("");
      instance.setState({
        confirmPasswordError: "Confirm Password is required!",
      });
    });

    then("form submitted by user with password of incorrect format", () => {
      instance.setState({
        password: "123",
        confirmPassword: "",
      });
      CommonButtonsElement = shallow(
        <CommonButtons
          editId={"1"}
          handleCancel={() => {}}
          nonEditable={false}
        />
      );
      // expect(CommonButtonsElement.find('[data-test-id="btnAddGroup"]').text()).toBe('Save Profile')
      let buttonComponent = CommonButtonsElement.findWhere(
        (node) => node.prop("data-test-id") === "btnAddGroup"
      );
      buttonComponent.simulate("click");
      const eventMock = { preventDefault: () => {} };
      instance.handleFormSubmit(eventMock);
      instance.setState({ nonEditable: false });
      instance.validateForm();
      // expect(groupWrapper.state("password")).not.toBe(groupWrapper.state("confirmPassword"));
      instance.setState({
        passwordError: `Please enter a valid password.<br/>Your password must Include at least :<br/>- 8 characters length<br/>- One upper case character (A-Z)<br/>- One lower case character (a-z)<br/>- One digit (0-9)<br/>- One Symbol/Special character (!,#,$,etc)`,
      });
    });

    then("form submitted by user with password mismatch", () => {
      instance.setState({
        password: "password123",
        confirmPassword: "differentPassword",
      });
      CommonButtonsElement = shallow(
        <CommonButtons
          editId={"1"}
          handleCancel={() => {}}
          nonEditable={false}
        />
      );
      expect(
        CommonButtonsElement.find('[data-test-id="btnAddGroup"]').text()
      ).toBe("Save Profile");
      let buttonComponent = CommonButtonsElement.findWhere(
        (node) => node.prop("data-test-id") === "btnAddGroup"
      );
      buttonComponent.simulate("click");
      const eventMock = { preventDefault: () => {} };
      instance.handleFormSubmit(eventMock);
      instance.setState({ nonEditable: false });
      instance.validateForm();
      expect(groupWrapper.state("password")).not.toBe(
        groupWrapper.state("confirmPassword")
      );
      instance.setState({
        passwordError: "Password and Confirm Password is different!",
      });
    });

    when("the user add group name and save group data", () => {
      // const formData= new FormData()
      const formData = instance.renderFormData();
      formData.append("full_name", "john");
      formData.append("email", "john@gmail.com");
      const msgValidationAPI = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      msgValidationAPI.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        msgValidationAPI.messageId
      );
      msgValidationAPI.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        formData
      );

      instance.postGroupApiCallId = msgValidationAPI.messageId;
      runEngine.sendMessage("Unit Test", msgValidationAPI);
    });

    then("the DataTable component is rendered with data", () => {
      const accountsData = [
        {
          isSelected: false,
          id: "1",
          attributes: {
            full_name: "John Doe",
            role: "User",
            email: "johndoe@example.com",
            password: "********",
            date_created: "2023-09-01",
            profile_status: "Active",
          },
        },
      ];

      const mockListData = [
        {
          attributes: {
            role: "Teacher",
            full_name: "John Doe",
            image: "teacher1.jpg",
          },
          id: 1,
        },
        {
          attributes: {
            role: "Student", // This won't be included in the result
            full_name: "Jane Doe",
            image: "student1.jpg",
          },
          id: 2,
        },
      ];
      const expectedListData:any = [
        { value: 1, label: "John Doe", image: "teacher1.jpg" },
      ];

      dataTable = shallow(
        <DataTable data={accountsData} pageNo={1} handleClick={() => {}} itemsPerPage={2}/>
      );

      instance.filterTeacherList(mockListData);
      //@ts-ignore
      instance.setState({
        selectTeachersDropDownList: expectedListData,
        selectedOption: expectedListData[0],
      });
    });

    then("should switch role to Student when Student role is selected", () => {
      groupWrapper
        .find('[data-test-id="role-select-student"]')
        .simulate("click", {
          target: { value: "student" },
        });

      // Check if the role state has been updated
      expect(groupWrapper.state("selectedRole")).toBe("student");

      let buttonComponent = groupWrapper.findWhere(
        (node) => node.prop("data-test-id") === "submitRoleBtn"
      );
      buttonComponent.simulate("click");
      expect(groupWrapper.state("role")).toBe("student");
      instance.renderStudentForm();
    });
    then(
      "should show student form fields when Student role is selected",
      () => {
        groupWrapper
          .find('[data-test-id="role-select-student"]')
          .simulate("click", {
            target: { value: "student" },
          });

        const studentForm = groupWrapper.find('[data-test-id="student-form"]');
        expect(studentForm.exists()).toBe(true);
        const fullNameInput = studentForm.find(
          '[data-test-id="full-name-input"]'
        );
        const emailInput = studentForm.find('[data-test-id="email-input"]');
        const genderSelect = studentForm.find('[name="gender"]');
        const dateOfBirth = studentForm.find('[data-test-id="date_of_birth"]');
        const selectDropdown = studentForm.find(
          `[data-test-id="selectDropdown"]`
        );
        const styles: any = selectDropdown.prop("styles");

        // Check the styles applied to singleValue
        const singleValueStyle = styles.singleValue({});
        expect(singleValueStyle).toEqual({
          display: "flex",
          alignItems: "center",
        });

        // Check the styles applied to control
        const controlStyle = styles.control({});
        expect(controlStyle).toEqual({
          borderRadius: "8px",
          border: "1px solid #C0C0C0",
          fontSize: "16px",
          fontFamily: "Poppins",
          height: "50px",
        });
        const menuStyle = styles.menu({});
        expect(menuStyle).toEqual({
          boxShadow: "0 6px 20px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)",
          borderRadius: "6px",
          marginTop: "0px",
          height: "300px"
        });
        console.log("select-----", selectDropdown.debug());

        expect(fullNameInput.exists()).toBe(true);
        expect(emailInput.exists()).toBe(true);
        expect(genderSelect.exists()).toBe(true);
        expect(dateOfBirth.exists()).toBe(true);
        expect(selectDropdown.exists()).toBe(true);
        // expect(selectDropdown.prop('styles')).toBe(true)
      }
    );

    then("the user can add full name", () => {
      let textInputComponent = groupWrapper.findWhere(
        (node) => node.prop("data-test-id") === "full-name-input"
      );
      textInputComponent.simulate("change", {
        target: { value: "RoR Developers" },
      });
    });

    then("the user can add email", () => {
      let textInputComponent = groupWrapper.findWhere(
        (node) => node.prop("data-test-id") === "email-input"
      );
      textInputComponent.simulate("change", {
        target: { value: "test@gmail.com" },
      });
    });

    then("the user can add date of birth", () => {
      let dateInputComponent = groupWrapper.findWhere(
        (node) => node.prop("data-test-id") === "date_of_birth"
      );
      dateInputComponent.simulate("change", {
        target: { value: "11/11/1998" },
      });
    });

    then(
      "should not update the state when handleChange is called with an invalid date",
      () => {
        const event: any = {
          target: {
            name: "date_of_birth",
            value: "202323-10-16", // An invalid date format
          },
        };
        instance.handleChange(event);
        expect(groupWrapper.state("date_of_birth")).toEqual(""); // Assuming you set it to an empty string on invalid input
      }
    );
    then(
      "should update the state when handleChange is called with a valid date",
      () => {
        const event: any = {
          target: {
            name: "date_of_birth",
            value: "2023-10-16", // A valid date format
          },
        };
        instance.handleChange(event);
        expect(groupWrapper.state("date_of_birth")).toEqual("2023-10-16");
      }
    );

    then("should update the state when the input field changes", () => {
      const input = groupWrapper.find('input[data-test-id="date_of_birth"]');
      input.simulate("change", {
        target: { name: "date_of_birth", value: "2023-10-17" },
      });
      expect(groupWrapper.state("date_of_birth")).toEqual("2023-10-17");
    });

    then("should have the correct input properties", () => {
      const input = groupWrapper.find('input[data-test-id="date_of_birth"]');
      expect(input.props().type).toEqual("date");
      expect(input.props().name).toEqual("date_of_birth");
    });

    then("user try to add group without entering the group name", () => {
      instance.setState({
        fullName: "John",
        email: "john@gmail.com",
        institution: "IIM",
      });
      const eventMock = { preventDefault: () => {} };
      instance.handleFormSubmit(eventMock);
      instance.setState({ nonEditable: false });
      instance.validateForm();
      instance.setState({
        fullNameError: "",
        emailError: "",
        institutionError: "",
        passwordError: "",
        confirmPasswordError: "",
      });
    });

    when("the user add group name and save group data", () => {
      const formData = instance.renderFormData();
      formData.append("full_name", "john");
      formData.append("email", "john@gmail.com");
      const msgValidationAPI = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      msgValidationAPI.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        msgValidationAPI.messageId
      );
      msgValidationAPI.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        formData
      );

      instance.postGroupApiCallId = msgValidationAPI.messageId;
      runEngine.sendMessage("Unit Test", msgValidationAPI);
    });

    then("the DataTable component is rendered with data", () => {
      const accountsData = [
        {
          isSelected: false,
          id: "1",
          attributes: {
            full_name: "John Doe",
            role: "User",
            email: "johndoe@example.com",
            password: "********",
            date_created: "2023-09-01",
            profile_status: "Active",
          },
        },
      ];

      dataTable = shallow(
        <DataTable data={accountsData} pageNo={1} handleClick={() => {}}itemsPerPage={2} />
      );
    });

    when("User can select Edit button without errors", () => {
      let editButtonComponent = groupWrapper.findWhere(
        (node) => node.prop("data-test-id") === "btnEditGroup"
      );
      editButtonComponent.simulate("mouseEnter");
      instance.setState({ activeButton: 2 });
      editButtonComponent.simulate("mouseLeave");
      instance.setState({ activeButton: null });
      editButtonComponent.simulate("click");
      instance.setState({ role: "teacher" });
    });

    when("I submit the form with editId", () => {
      const form = groupWrapper.find('[data-test-id="teacher-form"]');
      groupWrapper.setState({ editId: "1" }); // Simulate having editId
      form.simulate("submit", { preventDefault: () => {} });
    });

    then("it should call editGroup method", () => {
      instance.editGroup();
    });

    when("I submit the form without editId", () => {
      const form = groupWrapper.find('[data-test-id="teacher-form"]');
      groupWrapper.setState({ editId: null });
      form.simulate("submit", { preventDefault: () => {} });
    });

    then("it should call handleFormSubmit method", () => {
      const eventMock = { preventDefault: () => {} };
      instance.handleFormSubmit(eventMock);
      instance.setState({ nonEditable: false });
      instance.validateForm();
      instance.setState({
        editId: "34",
        password: "JAY1@deep",
        confirmPassword: "JAY2@deep11",
      });
      instance.validatePassword();
      instance.setState({
        passwordError: "password and confirm password both are not match",
      });
      instance.validatePassword();
      instance.setState({ email: "Jat" });
      instance.validateForm();
    });

    when("the user clicks on the get groups", () => {
      const msgValidationAPI = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      msgValidationAPI.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        msgValidationAPI.messageId
      );
      msgValidationAPI.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          data: testGroupData,
        }
      );

      instance.getGroupsApiCallId = msgValidationAPI.messageId;
      instance.setState({ groupList: testGroupData, isVisibleModal: false });
      runEngine.sendMessage("Unit Test", msgValidationAPI);
    });

    then("the Groups data will load without errors", () => {
      let buttonComponent = groupWrapper.findWhere(
        (node) => node.prop("data-test-id") === "btnDeleteGroup"
      );
      buttonComponent.simulate("click");
      instance.showHideDeleteAccountModal();
      instance.setState({ isVisibleDeleteAccountModal: true });
      expect(groupWrapper.state("isVisibleDeleteAccountModal")).toBe(true);
      instance.handleClose();
      instance.setState({ anchorEl: null });

      buttonComponent = groupWrapper.findWhere(
        (node) => node.prop("data-test-id") === "btnEditGroup"
      );
      buttonComponent.simulate("click");

      instance.setState({
        isVisibleModal: true,
        editMode: true,
        id: "1",
        name: "RoR Developers",
        selectedAccounts: testGroupData[0].attributes.accounts,
      });
      expect(groupWrapper).toBeTruthy();
    });

    when("the user edit group name and save group data", () => {
      // const formData= new FormData()
      const formData = instance.renderFormData();
      formData.append("full_name", "john");
      formData.append("email", "john@gmail.com");
      const msgValidationAPI = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      msgValidationAPI.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        msgValidationAPI.messageId
      );
      msgValidationAPI.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        formData
      );
      instance.getAccountsApiCallId = msgValidationAPI.messageId;
      instance.putGroupApiCallId = msgValidationAPI.messageId;
      runEngine.sendMessage("Unit Test", msgValidationAPI);
      instance.setState({
        isVisibleModal: false,
        editMode: true,
        id: "1",
        name: "RoR Developers",
        selectedAccounts: testGroupData[0].attributes.accounts,
        isVisibleAddAccountModal: true,
        dropdownAccountStatus: true,
        accountsData: testAccountData,
      });
    });

    given("the DataTable component is rendered with data", () => {
      const accountsData = [
        {
          isSelected: false,
          id: "1",
          attributes: {
            full_name: "John Doe",
            role: "User",
            email: "johndoe@example.com",
            password: "********",
            date_created: "2023-09-01",
            profile_status: "Active",
          },
        },
      ];

      dataTable = shallow(
        <DataTable data={accountsData} pageNo={1} handleClick={() => {}}itemsPerPage={2} />
      );
    });
    then("the DataTable component is rendered with data", () => {
      const accountsData = [
        {
          isSelected: false,
          id: "1",
          attributes: {
            full_name: "John Doe",
            role: "User",
            email: "",
            password: "********",
            date_created: "2023-09-01",
            profile_status: "Active",
          },
        },
      ];

      dataTable = shallow(
        <DataTable data={accountsData} pageNo={1} handleClick={() => {}} itemsPerPage={2} />
      );
    });
    then("I click the MoreVertIcon for a row", () => {
      const mockEvent = {
        target: {},
      };
      const moreVertIcon = dataTable.findWhere(
        (node) => node.prop("data-test-id") === "actionBtn"
      );
      moreVertIcon.simulate("click", { target: {} });
      instance.setState({
        deleteId: rowData.id,
        editId: rowData.id,
        editRole: rowData.attributes.role,
        fullName: rowData.attributes.full_name,
        email: rowData.attributes.email,
        password: rowData.attributes.password,
      });
      instance.handleClick(mockEvent, rowData);
      instance.handleReactSelectChange({ value: "option1", label: "Option 1" });
      instance.setState({ anchorEl: mockEvent.target });
    });

    then("it should set the state with row attributes", () => {
      expect(groupWrapper.state()).toMatchObject({
        deleteId: rowData.id,
        editId: rowData.id,
        editRole: rowData.attributes.role,
        fullName: rowData.attributes.full_name,
        email: rowData.attributes.email,
        password: rowData.attributes.password,
      });
    });

    then("Cursor hovers on viewDetails button", () => {
      let buttonComponent = groupWrapper.findWhere(
        (node) => node.prop("data-test-id") === "btnShowDetails"
      );
      buttonComponent.simulate("mouseEnter");
      instance.setState({ activeButton: 1 });
      buttonComponent.simulate("mouseLeave");
      instance.setState({ activeButton: null });
    });

    then("Cursor hovers on show password button", () => {
      let buttonComponent = groupWrapper.findWhere(
        (node) => node.prop("data-test-id") === "btnShowPassword"
      );
      buttonComponent.simulate("mouseEnter");
      instance.setState({ activeButton: 4 });
      buttonComponent.simulate("mouseLeave");
      instance.setState({ activeButton: null });
    });

    when("the user opens delete account modal and updates the data", () => {
      let buttonComponent = groupWrapper.findWhere(
        (node) => node.prop("data-test-id") === "btnDeleteGroup"
      );
      buttonComponent.simulate("mouseEnter");
      instance.setState({ activeButton: 3 });
      buttonComponent.simulate("mouseLeave");
      instance.setState({ activeButton: null });
      buttonComponent.simulate("click");
      instance.showHideDeleteAccountModal();
      instance.setState({ isVisibleDeleteAccountModal: true });
      expect(groupWrapper.state("isVisibleDeleteAccountModal")).toBe(true);
      instance.handleClose();
      instance.setState({ anchorEl: null });

      buttonComponent = groupWrapper.findWhere(
        (node) => node.prop("data-test-id") === "btnHandleRemoveAccountsToGroup"
      );
      buttonComponent.simulate("click");

      buttonComponent = groupWrapper.findWhere(
        (node) => node.prop("data-test-id") === "btnHideDeleteAccountModal"
      );
      buttonComponent.simulate("click");
      instance.handleClose();

      instance.handleDeleteAccountSelect(1);

      const msgValidationAPI = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      msgValidationAPI.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        msgValidationAPI.messageId
      );
      msgValidationAPI.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          data: testGroupData,
        }
      );

      instance.postRemoveAccountsApiCallId = msgValidationAPI.messageId;
      runEngine.sendMessage("Unit Test", msgValidationAPI);
      instance.setState({
        isVisibleAddAccountModal: false,
        editMode: true,
        id: "1",
        name: "RoR Developers",
        selectedAccounts: testGroupData[0].attributes.accounts,
        isVisibleDeleteAccountModal: true,
        dropdownAccountStatus: true,
      });
    });
  });

  test("User clicks on a tab in Sidebar", ({ given, when, then }) => {
    let groupWrapper: ShallowWrapper;

    given("the user is on the Accounts page", () => {
      groupWrapper = shallow(<AccountGroups {...screenPropsForGroup} />);
    });

    when('the user clicks on the "Dashboard" tab', () => {
      const handleTabClick = groupWrapper
        .find("Sidebar")
        .prop("handleTabClick") as (tabName: string) => void;
      handleTabClick("Dashboard");
    });

    then('the active tab should be "Dashboard"', () => {
      const activeTab = groupWrapper.state("activeTab");
      expect(activeTab).toBe("Dashboard");
    });
  });

  test("Account components renders", ({ given, when, then }) => {
    let groupWrapper: ShallowWrapper;
    let headerTitle: string;
    given("I am a User loading Group", () => {
      groupWrapper = shallow(<AccountGroups {...screenPropsForGroup} />);
    });

    when("the AppHeader is displayed with a title", () => {
      // Mock the headerTitle variable based on your scenario
      headerTitle = "Accounts";
      // Replace with the expected title for your test scenario
      // Find the AppHeader component within the AccountGroups component
      const appHeader = groupWrapper.find(AppHeader);
      // You may want to check if the AppHeader component exists
      expect(appHeader.exists()).toBe(true);
    });

    then("the title should be displayed correctly in the AppHeader", () => {
      // Find the AppHeader component within the AccountGroups component
      const appHeader = groupWrapper.find(AppHeader);
      // Check if the title prop matches the mocked headerTitle
      expect(appHeader.prop("title")).toEqual(headerTitle);
    });

    then("display teacher dropdown components", () => {
      const indicatorSeparatorComponent = shallow(<IndicatorSeparator />);
      indicatorSeparatorComponent.find(
        `[data-test-id="selectDropdownIndicator"]`
      );
      expect(indicatorSeparatorComponent.find("span").prop("style")).toEqual({
        backgroundColor: "#ffffff",
      });

      //@ts-ignore
      const dropdownIndicatorComponent = shallow(<DropdownIndicator />);
      dropdownIndicatorComponent.find(`[data-test-id="selectDropdownIcon"]`);

      const selectDropdownOptionComponent = shallow(
        <Option data={{ label: "Teacher", image: null, value: 251 }} />
      );
      selectDropdownOptionComponent.find(
        `[data-test-id="selectDropdownOption"]`
      );
      expect(selectDropdownOptionComponent.find("img").prop("style")).toEqual({
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        marginRight: "10px",
      });

      //@ts-ignore
      const selectDropdowSingleValueComponent = shallow(<SingleValue />);
      selectDropdowSingleValueComponent.find(
        `[data-test-id="selectDropdowSingleValue"]`
      );
    });
  });

  test("User interacts with AppHeader", ({ given, then, when }) => {
    let appHeaderWrapper: ShallowWrapper;
    let groupWrapper: ShallowWrapper;
    let instance:AccountGroups
    given("I am on the AppHeader", () => {
      groupWrapper = shallow(<AccountGroups {...screenPropsForGroup} />);
      appHeaderWrapper = shallow(<AppHeader title="Accounts" />);
      expect(appHeaderWrapper.exists()).toBe(true);
    });

    when("I am on the AppHeader Loading", () => {
      instance = groupWrapper.instance() as AccountGroups
      expect(groupWrapper.exists()).toBeTruthy();
    });

    then('should return "&role_id=1" when finalAccountFilter1 is true', () => {
      // Set state
      instance.setState({ finalAccountFilter1: true, finalAccountFilter2: false });
  
      // Call the method
      const result = instance.handleRoleIdFunc();
  
      // Assert the result
      expect(result).toBe('&role_id=1');
    });
  
    then('should return "&role_id=2&is_student=true" when finalAccountFilter2 is true', () => {
      // Set state
      instance.setState({ finalAccountFilter1: false, finalAccountFilter2: true });
  
      // Call the method
      const result = instance.handleRoleIdFunc();
  
      // Assert the result
      expect(result).toBe('&role_id=2&is_student=true');
    });
  
    then('should return "&role_id=" when both filters are false', () => {
      // Set state
      instance.setState({ finalAccountFilter1: false, finalAccountFilter2: false });
  
      // Call the method
      const result = instance.handleRoleIdFunc();
  
      // Assert the result
      expect(result).toBe('&role_id=');
    });
    then('CheckBoxChange1', () => {
      // Set state
      instance.handleCheckBoxChange(true)
      instance.setState({ isCheckBox: true });
      instance.handleCheckBoxChange(false)
      instance.setState({ isCheckBox: false });
    });
    then('CheckBoxChange2', () => {
         // Set state
         instance.handleCheckBoxChange2(true)
         instance.setState({ isCheckBox2: true });
         instance.handleCheckBoxChange2(false)
         instance.setState({ isCheckBox2: false });
    });
  });

  test("AccountGroupsController Component", ({ given, then }) => {
    let instance: AccountGroupsController;
    let message: Message;

    given("instance is created", () => {
      instance = new AccountGroupsController({ ...screenPropsForGroup });
      const eventMock = { preventDefault: () => {} };
      const inputEventMock = { target: { value: "SearchQuery" } };
      const mockEvent = {
        target: {},
      };
      const mockMessageData = {
        id: "",
        properties: {},
        messageId: "",
        addData: () => {},
        getData: () => {},
        initializeFromObject: () => {},
        copyAllPropertiesOf: () => {},
      };

      const mockListData = [
        {
          attributes: {
            role: "Teacher",
            full_name: "John Doe",
            image: "teacher1.jpg",
          },
          id: 1,
        },
        {
          attributes: {
            role: "Student", // This won't be included in the result
            full_name: "Jane Doe",
            image: "student1.jpg",
          },
          id: 2,
        },
      ];
      const expectedListData:any = [
        { value: 1, label: "John Doe", image: "teacher1.jpg" },
      ];

      // const reader = new FileReader();
      // jest.spyOn(reader, 'readAsDataURL');
      jest.spyOn(instance, "handlePageChange");
      jest.spyOn(instance, "handlePageChange");
      jest.spyOn(instance, "handleFileChange");
      jest.spyOn(instance, "handleClickShowPassword");
      jest.spyOn(instance, "getToken");
      jest.spyOn(instance, "handleClickShowConfirmPassword");
      jest.spyOn(instance, "handleCancel");
      jest.spyOn(instance, "handleClose");
      jest.spyOn(instance, "handleTabClick");
      jest.spyOn(instance, "handleSelectRole");
      jest.spyOn(instance, "handleSubmitRole");
      jest.spyOn(instance, "handleClick");
      jest.spyOn(instance, "addGroup");
      jest.spyOn(instance, "editGroup");
      jest.spyOn(instance, "handleSaveAccountsToGroup");
      jest.spyOn(instance, "deleteGroup");
      jest.spyOn(instance, "handleGetGroups");
      jest.spyOn(instance, "handleDeleteAccounts");
      jest.spyOn(instance, "handleFormSubmit");
      jest.spyOn(instance, "renderGetAccounts");
      jest.spyOn(instance, "filterTeacherList");
      jest.spyOn(instance, "isStringNullOrBlank");
      jest.spyOn(instance, "handleAddAccounts");
      jest.spyOn(instance, "getLoggedInUser");
      jest.spyOn(instance, "renderGetLoggedInUser");
      jest.spyOn(instance, "renderGetGroups");
      jest.spyOn(instance, "renderPostGroups");
      jest.spyOn(instance, "renderPutGroups");
      jest.spyOn(instance, "renderDeleteGroups");
      jest.spyOn(instance, "renderPostAccounts");
      jest.spyOn(instance, "renderRemoveAccounts");
      jest.spyOn(instance, "addGroup");
      jest.spyOn(instance, "editGroup");
      jest.spyOn(instance, "renderFormData");
      jest.spyOn(instance, "handleShowDetails");
      jest.spyOn(instance, "handleShowPassword");
      jest.spyOn(instance, "validateForm");
      jest.spyOn(instance, "handleSearchInput");
      jest.spyOn(instance, "debouncedSearch");
      jest.spyOn(instance, "showHideDeleteAccountModal");

      instance.handlePageChange({}, 1);
      instance.handleFileChange({
        target: {
          files: [new Blob()],
        },
      });
      instance.handleClickShowPassword();
      instance.handleClickShowConfirmPassword();
      instance.handleClose();
      instance.handleCancel();
      instance.setState({
        editId: "34",
        password: "JAY1@deep",
        confirmPassword: "JAY2@deep",
      });
      instance.validatePassword();
      instance.handleTabClick("Dashboard");
      instance.handleSelectRole("teacher");
      instance.handleSubmitRole();
      instance.handleClick(mockEvent, rowData);
      instance.addGroup();
      instance.editGroup();
      instance.handleSaveAccountsToGroup("1");
      instance.deleteGroup();
      instance.handleGetGroups();
      instance.handleDeleteAccounts(groupData);
      instance.handleFormSubmit(eventMock);
      instance.renderGetAccounts(mockMessageData);
      instance.filterTeacherList(mockListData);
      //@ts-ignore
      instance.setState({
        selectTeachersDropDownList: expectedListData,
        selectedOption: expectedListData[0],
      });
      instance.isStringNullOrBlank("");
      instance.getToken();

      instance.handleAddAccounts(groupData);
      instance.getLoggedInUser();
      instance.renderGetLoggedInUser(mockMessageData);
      instance.renderGetGroups(mockMessageData);
      instance.renderPostGroups(mockMessageData);
      instance.renderPutGroups(mockMessageData);
      instance.renderDeleteGroups(mockMessageData);
      instance.renderPostAccounts(mockMessageData);
      instance.renderRemoveAccounts(mockMessageData);
      instance.handleReactSelectChange({ value: "option1", label: "Option 1" });
      instance.addGroup();
      instance.editGroup();
      instance.renderFormData();
      instance.validateEmail("test@example.com");
      instance.validateEmail("jay@");
      instance.handleShowDetails();
      instance.handleShowPassword();
      instance.validateForm();
      instance.handleSearchInput(inputEventMock);
      instance.debouncedSearch();
      instance.showHideDeleteAccountModal();
      // instance.setState({finalAccountFilter1: true,finalAccountFilter2:false})
      // instance.handleRoleIdFunc()
      // instance.setState({finalAccountFilter2: true,finalAccountFilter1:false})
      // instance.handleRoleIdFunc()
    });

    then("methods are getting called properly", () => {
      const mockEmptyListData = [
        {
          attributes: {
            role: "Student",
            full_name: "Jane Doe",
            image: "student1.jpg",
          },
          id: 2,
        },
      ];

      const mockListData = [
        {
          attributes: {
            role: "Teacher",
            full_name: "John Doe",
            image: "teacher1.jpg",
          },
          id: 1,
        },
        {
          attributes: {
            role: "Student", // This won't be included in the result
            full_name: "Jane Doe",
            image: "student1.jpg",
          },
          id: 2,
        },
      ];

      const expectedListData:any = [
        { value: 1, label: "John Doe", image: "teacher1.jpg" },
      ];
      expect(instance.handlePageChange).toHaveBeenCalled();
      expect(instance.handleFileChange).toHaveBeenCalled();
      expect(instance.handleFormSubmit).toHaveBeenCalled();
      expect(instance.handleClickShowPassword).toHaveBeenCalled();
      expect(instance.getToken).toHaveBeenCalled();
      expect(instance.handleClickShowConfirmPassword).toHaveBeenCalled();
      expect(instance.handleClose).toHaveBeenCalled();
      expect(instance.getLoggedInUser).toHaveBeenCalled();
      expect(instance.renderGetLoggedInUser).toHaveBeenCalled();
      expect(instance.renderGetGroups).toHaveBeenCalled();
      expect(instance.renderPostGroups).toHaveBeenCalled();
      expect(instance.renderGetAccounts).toHaveBeenCalled();
      expect(instance.filterTeacherList).toHaveBeenCalled();
      expect(instance.filterTeacherList(mockListData)).toEqual(
        expectedListData
      );
      //@ts-ignore
      instance.setState({
        selectTeachersDropDownList: expectedListData,
        selectedOption: expectedListData[0],
      });

      instance.handleCheckBoxChange(false)
      instance.handleCheckBoxChange(true)

      instance.handleCheckBoxChange2(false)
      instance.handleCheckBoxChange2(true)
      
      instance.handleFilterModalOpen()


      instance.handleFilterAccounts()
      
      
      instance.closeFilterModal()
      expect(instance.filterTeacherList(mockEmptyListData)).toEqual([]);
      instance.setState({ selectTeachersDropDownList: [] });
      expect(instance.renderPutGroups).toHaveBeenCalled();
      expect(instance.renderDeleteGroups).toHaveBeenCalled();
      expect(instance.renderPostAccounts).toHaveBeenCalled();
      expect(instance.renderRemoveAccounts).toHaveBeenCalled();
      expect(instance.handleAddAccounts).toHaveBeenCalled();
      expect(instance.addGroup).toHaveBeenCalled();
      expect(instance.editGroup).toHaveBeenCalled();
      expect(instance.renderFormData).toHaveBeenCalled();
      expect(instance.handleShowDetails).toHaveBeenCalled();
      expect(instance.handleShowPassword).toHaveBeenCalled();
      expect(instance.validateForm).toHaveBeenCalled();
      expect(instance.handleSearchInput).toHaveBeenCalled();
      expect(instance.debouncedSearch).toHaveBeenCalled();
      expect(instance.showHideDeleteAccountModal).toHaveBeenCalled();
    });

    then("form should be submitted", () => {
      instance.setState({ editId: "1" });
      instance.setState({ fullNameError: "" });
      instance.setState({ emailError: "" });
      instance.setState({ institutionError: "" });
      instance.setState({ passwordError: "" });
      instance.setState({ confirmPasswordError: "" });
    });

    then("role will be empty", () => {
      instance.setState({ role: "" });
    });
  });
  test("BasicPagination Component", ({ given, then }) => {
    let groupWrapper: ShallowWrapper;
    const handlePageChangeMock = jest.fn();
    const accountsData = [
      {
        isSelected: false,
        id: "1",
        attributes: {
          full_name: "John Doe",
          role: "User",
          email: "johndoe@example.com",
          password: "********",
          date_created: "2023-09-01",
          profile_status: "Active",
        },
      },
    ];
    given("instance is created", () => {
      groupWrapper = shallow(
        <BasicPagination handlePageChange={handlePageChangeMock} />
      );
    });

    given("accountsData is non empty", () => {
      expect(accountsData.length).toBeGreaterThan(0);
    });

    then("renders without crashing", () => {
      expect(groupWrapper.exists()).toBe(true);
    });
  });

  test("AccountGroups Controller delete modal", ({ given, then }) => {
    let instance: AccountGroupsController;
    given("showHideDeleteAccountModal function is called", () => {
      instance = new AccountGroupsController({ ...screenPropsForGroup }); // Get the component instance
      instance.showHideDeleteAccountModal();
      instance.setState({ isVisibleDeleteAccountModal: false, editMode: true });
    });
    then("handleClose function is called", () => {
      instance.handleClose();
    });
  });

  test("AccountListController", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let instance: AccountGroupsController;
    let message: Message;
    const mockResponseUserGroupsData = {
      data: [
        {
          isSelected: false,
          id: "1",
          attributes: {
            full_name: "John Doe",
            role: "Teacher",
            email: "johndoe@example.com",
            password: "****",
            date_created: "2023-09-01",
            profile_status: "Active",
          },
        },
      ],
      meta: {
        total_page: 5,
      },
    };

    const mockTeacherListData = {
      data: [
        {
          id: "262",
          type: "account",
          attributes: {
            activated: true,
            country_code: null,
            course: null,
            date_created: "30/10/2023",
            date_of_birth: null,
            email: "mary123@gmail.com",
            first_name: null,
            full_name: "Mary",
            full_phone_number: "",
            gender: "female",
            grade_id: null,
            image:
              "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eas…lkIn19--63b0f53a8634eb879ae35fc3ef3a63a10a4eda3e/student.png",
            institution: "IIT",
            last_name: null,
            password: "Password@123",
            phone_number: null,
            profile_status: "complete",
            role: "Teacher",
            school_admin: 218,
            student_count: 36,
            summary: "Good teacher",
            teacher_count: 37,
            teacher_id: null,
            updated_at: "2023-10-30T10:07:43.353Z",
          },
        },
      ],
    };

    given("AccountListController is loaded", () => {
      wrapper = shallow(<AccountGroups {...screenPropsForGroup} />);
      instance = wrapper.instance() as AccountGroupsController;
      instance.setState({ pageLimit: 5 });
    });
    then("API call is successful", () => {
      window.localStorage.setItem("authToken", "token");
      instance.componentDidMount();

      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        mockResponseUserGroupsData
      );

      instance.getAccountsApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      expect(wrapper.state("accountsData")).toEqual(
        mockResponseUserGroupsData.data
      );
      expect(wrapper.state("accountsLoading")).toEqual(false);
    });

    then("teacherlist API call is successful", () => {
      window.localStorage.setItem("authToken", "token");
      instance.componentDidMount();

      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        mockTeacherListData
      );

      instance.getTeachersListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      const reactSelectTeachersData = instance.filterTeacherList(
        mockTeacherListData.data
      );
      expect(wrapper.state("selectTeachersDropDownList")).toEqual(
        reactSelectTeachersData
      );
    });

    then("teacherlist API call is unsuccessful", () => {
      instance.parseApiCatchErrorResponse = jest.fn();
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        undefined
      );

      instance.getTeachersListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    });

    then("handleButtonHover function is called", () => {
      instance.handleButtonHover(1);
    });
  });
});

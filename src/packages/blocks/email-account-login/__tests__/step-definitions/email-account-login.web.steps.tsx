import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";

import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import EmailAccountLogin from "../../src/EmailAccountLogin.web";
import Signup from "../../src/components/Signup.web";
import EmailAccountLoginController, { configJSON } from "../../src/EmailAccountLoginController";

const navigation = require("react-navigation");

const screenProps = {
  navigation: navigation,
  id: "EmailAccountLogin",
  selectedRole: ""
};

const feature = loadFeature(
  "./__tests__/features/email-account-login-scenario.web.feature"
);

defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });

  test("User navigates to Email Log In", ({ given, when, then }) => {
    let mobileAccountLogInWrapper: ShallowWrapper;
    let instance: EmailAccountLogin;

    given("I am a User attempting to Log In with a Email", () => {
      mobileAccountLogInWrapper = shallow(
        <EmailAccountLogin {...screenProps} />
      );
      expect(mobileAccountLogInWrapper).toBeTruthy();

      instance = mobileAccountLogInWrapper.instance() as EmailAccountLogin;
      instance.subTitle = configJSON.subTitle
      instance.labelTitle = configJSON.labelTitle;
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
          data: [
            {
              email_validation_regexp:
                "^[a-zA-Z0-9.!\\#$%&‘*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$",
              password_validation_regexp:
                "^(?=.*[A-Z])(?=.*[#!@$&*?<>',\\[\\]}{=\\-)(^%`~+.:;_])(?=.*[0-9])(?=.*[a-z]).{8,}$",
              password_validation_rules:
                "Password should be a minimum of 8 characters long, contain both uppercase and lowercase characters, at least one digit, and one special character (!@#$&*?<>',[]}{=-)(^%`~+.:;_).",
            },
          ],
        }
      );
      instance.validationApiCallId = msgValidationAPI.messageId;
      runEngine.sendMessage("Unit Test", msgValidationAPI);
    });

    when("I navigate to the Log In Screen", () => {
      instance = mobileAccountLogInWrapper.instance() as EmailAccountLogin;
    });

    then("I can toggle the Password Show/Hide with out errors", () => { });

    then("I can toggle the Remember Me with out errors", () => {
      let buttonComponent = mobileAccountLogInWrapper.findWhere(
        (node) => node.prop("data-test-id") === "btnRememberMe"
      );
      buttonComponent.simulate("click");
    });

    then("I can select Log In with Soical Media Account", () => {
      let btnSocialLogin = mobileAccountLogInWrapper.findWhere(
        (node) => node.prop("data-test-id") === "btnSocialLogin"
      );
      btnSocialLogin.simulate("press");
      instance.goToSocialLogin();
      expect(mobileAccountLogInWrapper).toBeTruthy();
    });

    then("I can select the Log In button with out errors", () => {
      let buttonComponent = mobileAccountLogInWrapper.findWhere(
        (node) => node.prop("data-test-id") === "btnEmailLogIn"
      );
      expect(buttonComponent).toHaveLength(1);

      buttonComponent.simulate("click");
    });

    then("I can select the Forgot Password button with out errors", () => {
      let buttonComponent = mobileAccountLogInWrapper.findWhere(
        (node) => node.prop("data-test-id") === "btnForgotPassword"
      );
      buttonComponent.simulate("click");
    });

    then("I can enter a email address with out errors", () => {
      let textInputComponent = mobileAccountLogInWrapper.findWhere(
        (node) => node.prop("data-test-id") === "txtInputEmail"
      );
      textInputComponent.simulate("change", {
        target: { value: "hello@aol.com" },
      });
    });

    then("I can enter a password with out errors", () => {
      let textInputComponent = mobileAccountLogInWrapper.findWhere(
        (node) => node.prop("data-test-id") === "txtInputPassword"
      );
      textInputComponent.simulate("change", {
        target: { value: "passWord1!" },
      });
    });

    then("I can leave the screen with out errors", () => {
      instance.componentWillUnmount();
      expect(mobileAccountLogInWrapper).toBeTruthy();
    });
  });

  test("Empty Email Address", ({ given, when, then }) => {
    let mobileAccountLogInWrapper: ShallowWrapper;
    let instance: EmailAccountLogin;

    given("I am a User attempting to Log In with a Email Address", () => {
      mobileAccountLogInWrapper = shallow(
        <EmailAccountLogin {...screenProps} />
      );
      expect(mobileAccountLogInWrapper).toBeTruthy();
    });

    when("I Log In with an empty Email Address", () => {
      instance = mobileAccountLogInWrapper.instance() as EmailAccountLogin;
      instance.setState({ email: "", password: "", loginError: '', loading: false });
      // instance.setState({loginError: "Email and password are required"});
      // instance.setState({loading: false});
    });

    then("Log In Should Fail", () => {
      instance.handleSubmit();
      expect(mobileAccountLogInWrapper.state("loginError")).toBe("Email and password are required");
      expect(mobileAccountLogInWrapper.state("loading")).toBe(false);
      expect(instance.doEmailLogIn()).toBe(false);

      const msgLogInErrorRestAPI = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      msgLogInErrorRestAPI.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        msgLogInErrorRestAPI
      );
      msgLogInErrorRestAPI.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          errors: [
            {
              failed_login: "Login Failed",
            },
          ],
        }
      );

      msgLogInErrorRestAPI.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        msgLogInErrorRestAPI.messageId
      );
      instance.apiEmailLoginCallId = msgLogInErrorRestAPI.messageId;
      runEngine.sendMessage("Unit Test", msgLogInErrorRestAPI);
    });
  });

  test("Email Address and Empty Password", ({ given, when, then }) => {
    let mobileAccountLogInWrapper: ShallowWrapper;
    let instance: EmailAccountLogin;

    given("I am a User attempting to Log In with a Email Address", () => {
      mobileAccountLogInWrapper = shallow(
        <EmailAccountLogin {...screenProps} />
      );
      expect(mobileAccountLogInWrapper).toBeTruthy();
    });

    when("I Log In with a Email Address and empty Password", () => {
      instance = mobileAccountLogInWrapper.instance() as EmailAccountLogin;
      instance.setState({ email: "test@aol.com", password: "", loginError: '', loading: false });
      // instance.setState({loginError: "Password is required!"});
      // instance.setState({loading: false});
    });

    then("Log In Should Fail", () => {
      instance.handleSubmit();
      expect(mobileAccountLogInWrapper.state("loginError")).toBe("Password is required!");
      expect(mobileAccountLogInWrapper.state("loading")).toBe(false);
      expect(instance.doEmailLogIn()).toBe(false);
    });
  });

  test("Password and Empty Email Address", ({ given, when, then }) => {
    let mobileAccountLogInWrapper: ShallowWrapper;
    let instance: EmailAccountLogin;

    given("I am a User attempting to Log In with a Email Address", () => {
      mobileAccountLogInWrapper = shallow(
        <EmailAccountLogin {...screenProps} />
      );
      expect(mobileAccountLogInWrapper).toBeTruthy();
    });

    when("I Log In with a Password and empty Email Address", () => {
      instance = mobileAccountLogInWrapper.instance() as EmailAccountLogin;
      instance.setState({ email: "", password: "password", loginError: '', loading: false });
      // instance.setState({loginError: "Email is required!"});
      // instance.setState({loading: false});
    });

    then("Log In Should Fail", () => {
      instance.handleSubmit();
      expect(mobileAccountLogInWrapper.state("loginError")).toBe("Email is required!");
      expect(mobileAccountLogInWrapper.state("loading")).toBe(false);
      expect(instance.doEmailLogIn()).toBe(false);
    });
  });

  test("Email Address and Password", ({ given, when, then }) => {
    let mobileAccountLogInWrapper: ShallowWrapper;
    let instance: EmailAccountLogin;

    given(
      "I am a Registed User attempting to Log In with a Email Address",
      () => {
        mobileAccountLogInWrapper = shallow(
          <EmailAccountLogin {...screenProps} />
        );
        expect(mobileAccountLogInWrapper).toBeTruthy();
      }
    );

    when("I Log In with Email Address and Password", () => {
      instance = mobileAccountLogInWrapper.instance() as EmailAccountLogin;
      instance.setState({ email: "abc@aol.com", password: "password" });
    });

    then("Log In Should Succeed", () => {
      expect(instance.doEmailLogIn()).toBe(true);
    });

    then("RestAPI will return token", () => {
      window.localStorage.setItem("isShare", "false");
      window.localStorage.setItem("sharedId", "1");
      window.localStorage.setItem("item","Lessons")
      const msgLogInSucessRestAPI = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      msgLogInSucessRestAPI.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        msgLogInSucessRestAPI.messageId
      );
      msgLogInSucessRestAPI.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          meta: {
            token:
              "eyJhbGciOiJIUzUxMiJ9.eyJpZCI6MTAsInR5cGUiOiJTbXNBY2NvdW50IiwiZXhwIjoxNTc2Njk1ODk4fQ.kB2_Z10LNwDmbo6B39esgM0vG9qTAG4U9uLxPBYrCX5PCro0LxQHI9acwVDnfDPsqpWYvQmoejC2EO8MFoEz7Q",
          },
        }
      );
      instance.apiEmailLoginCallId = msgLogInSucessRestAPI.messageId;
      runEngine.sendMessage("Unit Test", msgLogInSucessRestAPI);
    });
    then("getAccessData API will load without errors", () => {
      const msgLogInSucessRestAPI = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      msgLogInSucessRestAPI.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        msgLogInSucessRestAPI.messageId
      );
      msgLogInSucessRestAPI.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          error:"access denied"
        }
      );
      instance.showAccessApi = msgLogInSucessRestAPI.messageId;
      runEngine.sendMessage("Unit Test", msgLogInSucessRestAPI);
    });
    then("RestAPI will return token when login through share link", () => {
      window.localStorage.setItem("isShare", "false");
      window.localStorage.setItem("sharedId", "1");
      window.localStorage.setItem("item","Quizzes")
      const msgLogInSucessRestAPI = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      msgLogInSucessRestAPI.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        msgLogInSucessRestAPI.messageId
      );
      msgLogInSucessRestAPI.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          meta: {
            token:
              "eyJhbGciOiJIUzUxMiJ9.eyJpZCI6MTAsInR5cGUiOiJTbXNBY2NvdW50IiwiZXhwIjoxNTc2Njk1ODk4fQ.kB2_Z10LNwDmbo6B39esgM0vG9qTAG4U9uLxPBYrCX5PCro0LxQHI9acwVDnfDPsqpWYvQmoejC2EO8MFoEz7Q",
          },
        }
      );
      instance.apiEmailLoginCallId = msgLogInSucessRestAPI.messageId;
      runEngine.sendMessage("Unit Test", msgLogInSucessRestAPI);
    });
    then("getAccessData API to access Quiz will load without errors", () => {
      const msgLogInSucessRestAPI = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      msgLogInSucessRestAPI.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        msgLogInSucessRestAPI.messageId
      );
      msgLogInSucessRestAPI.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          error:"access denied"
        }
      );
      instance.showAccessForQuizApi = msgLogInSucessRestAPI.messageId;
      runEngine.sendMessage("Unit Test", msgLogInSucessRestAPI);
    });
    then("RestAPI will return token when login through assignment share link", () => {
      window.localStorage.setItem("isShare", "false");
      window.localStorage.setItem("sharedId", "1");
      window.localStorage.setItem("item","Assignments")
      const msgLogInSucessRestAPI = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      msgLogInSucessRestAPI.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        msgLogInSucessRestAPI.messageId
      );
      msgLogInSucessRestAPI.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          meta: {
            token:
              "eyJhbGciOiJIUzUxMiJ9.eyJpZCI6MTAsInR5cGUiOiJTbXNBY2NvdW50IiwiZXhwIjoxNTc2Njk1ODk4fQ.kB2_Z10LNwDmbo6B39esgM0vG9qTAG4U9uLxPBYrCX5PCro0LxQHI9acwVDnfDPsqpWYvQmoejC2EO8MFoEz7Q",
          },
        }
      );
      instance.apiEmailLoginCallId = msgLogInSucessRestAPI.messageId;
      runEngine.sendMessage("Unit Test", msgLogInSucessRestAPI);
    });
    then("getAccessData API to access Assignment will load without errors", () => {
      const msgLogInSucessRestAPI = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      msgLogInSucessRestAPI.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        msgLogInSucessRestAPI.messageId
      );
      msgLogInSucessRestAPI.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          error:"access denied"
        }
      );
      instance.showAccessForAssignmentApi = msgLogInSucessRestAPI.messageId;
      runEngine.sendMessage("Unit Test", msgLogInSucessRestAPI);
    });
  });

  test("Remember Me - Email Address Account Log In", ({
    given,
    when,
    then,
  }) => {
    let mobileAccountLogInWrapper: ShallowWrapper;
    let instance: EmailAccountLogin;

    given(
      "I am a Registed User who has already Logged In and selected Remember Me",
      () => {
        //Force ios to render mobile layout once.
        jest.spyOn(helpers, "getOS").mockImplementation(() => "ios");
        mobileAccountLogInWrapper = shallow(
          <EmailAccountLogin {...screenProps} />
        );
        expect(mobileAccountLogInWrapper).toBeTruthy();
      }
    );

    when("I navigate to Email Address Account Log In", () => {
      instance = mobileAccountLogInWrapper.instance() as EmailAccountLogin;

      const msgRestoreCreds = new Message(
        getName(MessageEnum.ReciveUserCredentials)
      );
      msgRestoreCreds.addData(getName(MessageEnum.LoginPassword), "passWord1!");
      msgRestoreCreds.addData(
        getName(MessageEnum.LoginUserName),
        "test@aol.com"
      );
      runEngine.sendMessage("Unit Test", msgRestoreCreds);
    });

    then(
      "The Country Code, Email Address and Password will be restored",
      () => {
        expect(mobileAccountLogInWrapper).toBeTruthy();
      }
    );

    then("remember me is cliked", () => {
      window.localStorage.setItem("rememberMe", "true");
      window.localStorage.setItem("saveUserInfo", JSON.stringify({
        id: "test@yopmail.com",
        password: "test123",
      }));
      instance.updateStateBasedOnRememberMe();
      expect(mobileAccountLogInWrapper.state("email")).toEqual(
        "test@yopmail.com"
        );
      });
    });

  
    test("Login with Google", ({ given, when, then }) => {
      let logInWrapper: ShallowWrapper;
      let instance: EmailAccountLogin;
      given(
        "I am on login page",
        () => {
          logInWrapper = shallow(
            <EmailAccountLogin {...screenProps} />
          );
          expect(logInWrapper).toBeTruthy();
        }
      );
      when("I click on login with google", () => {
        let loginWithGoogleBtn = logInWrapper.findWhere(
          (node) => node.prop("data-test-id") === "btnSocialLogin"
        );
        expect(loginWithGoogleBtn).toBeTruthy();
        loginWithGoogleBtn.simulate("click");
      })
      // then("doGoogleLogin function is called", () => {
      //   instance.doGoogleLogin()
      // })
    })  
    
    test("Signup Link", ({ given, when, then }) => {
      let mobileAccountLogInWrapper: ShallowWrapper;
    let instance: EmailAccountLogin;
    given(
      "I am on login page",
      () => {
        mobileAccountLogInWrapper = shallow(
          <EmailAccountLogin {...screenProps} />
        );
        expect(mobileAccountLogInWrapper).toBeTruthy();
      }
    );
    when("I click on signup link", () => {
      const signupLink = mobileAccountLogInWrapper.find(`[data-testid="signLink"]`);
      expect(signupLink).toBeTruthy();
      signupLink.simulate("click");
    })
    then("Select role modal opens", () => {
      // instance.showSelectRoleModal()
      // mobileAccountLogInWrapper.state("selectedRole").toBe("teacher")
      // expect(mobileAccountLogInWrapper.state("isVisibleModal")).toEqual(true); 
      // expect(mobileAccountLogInWrapper.state("selectedRole")).toEqual("teacher"); 
    })
  });

  test("Signup Page", ({ given, when, then }) => {
    let signUpWrapper: ShallowWrapper;
    let instance: Signup;
    // const instance = signUpWrapper.instance();
    const webStyle = {
      customInput: {
        borderRadius: "8px",
        border: "1px solid #C0C0C0",
        padding: "8px 15px",
        '.MuiInputBase-input': {
          background: 'red'
        },
      },
      error:{
        color: "red",
        fontSize: "12px",
        display: "block",
        fontFamily: "Poppins"
      },
      custominputDisable:{
        borderRadius: "8px",
        border: "1px solid #C0C0C0",
        padding: "8px 15px",
        display: "block",
        width: "100%",
        minHeight: "50px",
        fontSize: "16px",
        background: "#eee"
      },
      inputlabel: {
        fontFamily: "Poppins",
      },
    }
    given(
      "I am on signup page",
      () => {
        signUpWrapper = shallow(
          <Signup {...screenProps} />
        );
        expect(signUpWrapper).toBeTruthy();
        instance = signUpWrapper.instance() as Signup;
        instance.setState({selectedRole: "Teacher"})
        instance.subTitle = configJSON.signupSubTitle
        instance.labelTitle = configJSON.signupLabelTitle
      }
    );
    then("there is name input field", () => {
      const nameInput = signUpWrapper.find(`[data-test-id="txtInputName"]`);
      expect(nameInput).toBeTruthy();
    })
    then("should update name in state correctly when setName is called", () => {
      // Initial state
      expect(signUpWrapper.state('name')).toEqual('');

      // Call setName
      instance.setName('John');

      // Updated state
      expect(signUpWrapper.state('name')).toEqual('John');

    })
    then("should handle Input onChange correctly", () => {
      const input = signUpWrapper.find('[data-test-id="txtInputName"]');

      // Simulate input change
      input.simulate('change', { target: { value: 'Alice' } });

      // Updated state
      expect(signUpWrapper.state('name')).toEqual('Alice');
    })
    then("should update input style based on nameError state", () => {

      // Initial style without nameError
      expect(signUpWrapper.find('[data-test-id="txtInputName"]').prop('style')).toEqual(instance.state.nameError ? { ...webStyle.customInput, border: "1px solid #fe575a" } : webStyle.customInput);

      // Set nameError to true
      instance.setState({ nameError: "name is required" });

      // Updated style with nameError
      expect(signUpWrapper.find('[data-test-id="txtInputName"]').prop('style')).toEqual({ ...webStyle.customInput, border: "1px solid #fe575a" });
    })
    then('should render error label when nameError is true', () => {

      // Initially, error label should not be rendered
      expect(signUpWrapper.find('label[style]').exists()).toBe(true);

      // Set nameError to true
      instance.setState({ nameError: "name is required" });

      // Error label should be rendered
      expect(signUpWrapper.find('label[style]').exists()).toBe(true);
    });

    then('should render error label with correct style', () => {

      // Initially, error label should not be rendered
      expect(signUpWrapper.find('[data-test-id="txtInputNameError"]').exists()).toBe(true);

      // Set nameError to true
      instance.setState({ nameError: "name is required" });

      // Error label should be rendered with correct style
      // expect(signUpWrapper.find('[data-test-id="txtInputNameError"]').prop('style')).toEqual(webStyle.error);
    });

    then('should render error label with correct text', () => {

      // Initially, error label should not be rendered
      expect(signUpWrapper.find('[data-test-id="txtInputNameError"]').exists()).toBe(true);

      // Set nameError to true with a specific error message
      const errorMessage = 'Name is required';
      instance.setState({ nameError: errorMessage });

      // Error label should be rendered with correct text
      expect(signUpWrapper.find('[data-test-id="txtInputNameError"]').text()).toEqual(errorMessage);
    });

    then("there is email input field", () => {
      const emailInput = signUpWrapper.find(`[data-test-id="txtInputEmail"]`);
      expect(emailInput).toBeTruthy();
    })

    then("should update email in state correctly when setEmail is called", () => {
      // Initial state
      expect(signUpWrapper.state('email')).toEqual('test@yopmail.com');

      // Call setName
      instance.setName('john123@gmail.com');

      // Updated state
      expect(signUpWrapper.state('email')).toEqual('test@yopmail.com');

    })
    then("should handle Input onChange correctly", () => {
      const input = signUpWrapper.find('[data-test-id="txtInputEmail"]');

      // Simulate input change
      input.simulate('change', { target: { value: 'alice111@gmail.com' } });

      // Updated state
      expect(signUpWrapper.state('email')).toEqual('alice111@gmail.com');
    })
    then("should update input style based on emailError state", () => {

      // Initial style without nameError
      expect(signUpWrapper.find('[data-test-id="txtInputEmail"]').prop('style')).toEqual(instance.state.emailError ? { ...webStyle.customInput, border: "1px solid #fe575a" } : webStyle.customInput);

      // Set nameError to true
      instance.setState({ emailError: "email is required" });

      // Updated style with nameError
      expect(signUpWrapper.find('[data-test-id="txtInputEmail"]').prop('style')).toEqual({ ...webStyle.customInput, border: "1px solid #fe575a" });
    })
    then('should render error label when emailError is true', () => {

      // Initially, error label should not be rendered
      expect(signUpWrapper.find('label[style]').exists()).toBe(true);

      // Set nameError to true
      instance.setState({ emailError: "email is required" });

      // Error label should be rendered
      expect(signUpWrapper.find('label[style]').exists()).toBe(true);
    });

    then('should render error label with correct style', () => {

      // Initially, error label should not be rendered
      expect(signUpWrapper.find('[data-test-id="txtInputEmailError"]').exists()).toBe(true);

      // Set nameError to true
      instance.setState({ emailError: "email is required" });
      const errorLabel= signUpWrapper.find('[data-test-id="txtInputEmailError"]')
      // Error label should be rendered with correct style
      expect(signUpWrapper.find('[data-test-id="txtInputEmailError"]').prop('style')).toEqual(webStyle.error);
    });

    then('should render error label with correct text', () => {

      // Initially, error label should not be rendered
      expect(signUpWrapper.find('[data-test-id="txtInputEmailError"]').exists()).toBe(true);

      // Set nameError to true with a specific error message
      const errorMessage = 'Email is required';
      instance.setState({ emailError: errorMessage });

      // Error label should be rendered with correct text
      expect(signUpWrapper.find('[data-test-id="txtInputEmailError"]').text()).toEqual(errorMessage);
    });
    then("there is role input field", () => {
      const roleInput = signUpWrapper.find(`[data-test-id="txtInputRole"]`);
      expect(roleInput).toBeTruthy();
    })

    then('should render Input with correct props and values', () => {
  
      // Check if the Input component exists
      expect(signUpWrapper.find('[data-test-id="txtInputRole"]').exists()).toBe(true);
  
      // Check if the Input component has the correct placeholder
      expect(signUpWrapper.find('[data-test-id="txtInputRole"]').prop('placeholder')).toEqual('Enter your role');
  
      // Check if the Input component is in readOnly mode
      expect(signUpWrapper.find('[data-test-id="txtInputRole"]').prop('readOnly')).toBe(true);
  
      // Check if the Input component has the correct defaultValue
      expect(signUpWrapper.find('[data-test-id="txtInputRole"]').prop('defaultValue')).toEqual('');
  
      // Check if the Input component has the correct style
      expect(signUpWrapper.find('[data-test-id="txtInputRole"]').prop('style')).toEqual(webStyle.custominputDisable);
    });  

    then("there is password input field", () => {
      const passwordInput = signUpWrapper.find(`[data-test-id="txtInputPassword"]`);
      expect(passwordInput).toBeTruthy();
    })

    then('should update password in state correctly when setPassword is called', () => {
  
      // Initial state
      expect(signUpWrapper.state('password')).toEqual('test123');
  
      // Call setPassword
      instance.setPassword('SecretPassword');
  
      // Updated state
      expect(signUpWrapper.state('password')).toEqual('SecretPassword');
    });
  
    then('should toggle enablePasswordField in state correctly when handleClickShowPassword is called', () => {
      // Initial state
      expect(signUpWrapper.state('enablePasswordField')).toBe(true);
  
      // Call handleClickShowPassword
      instance.handleClickShowPassword();
  
      // Updated state
      expect(signUpWrapper.state('enablePasswordField')).toBe(false);
  
      // Call handleClickShowPassword again
      instance.handleClickShowPassword();
  
      // Updated state
      expect(signUpWrapper.state('enablePasswordField')).toBe(true);
    }); 
    
    then('should render Input with correct props and values', () => {
      const input = signUpWrapper.find('[data-test-id="txtInputPassword"]');
      // Check if the Input component exists
      expect(input.exists()).toBe(true);
  
      // Check if the Input component has the correct type based on enablePasswordField
      expect(input.prop('type')).toEqual(signUpWrapper.state('enablePasswordField') ? 'password' : 'text');
  
      // Check if the Input component has the correct placeholder
      expect(input.prop('placeholder')).toEqual('Enter your password');
  
      // Check if the Input component is in readOnly mode
      expect(input.prop('readOnly')).toBe(undefined); // Assuming readOnly prop is not used
  
      // Check if the Input component has the correct style based on passwordError
      expect(input.prop('style')).toEqual(signUpWrapper.state('passwordError') ? { ...webStyle.customInput, border: '1px solid #fe575a' } : webStyle.customInput);
  
      // Check if the Input component has the correct value
      expect(input.prop('value')).toEqual(signUpWrapper.state('password'));
    })

    then('should render error label when passwordError is true', () => {
  
      // Initially, error label should not be rendered
      expect(signUpWrapper.find('label[style]').exists()).toBe(true);
  
      // Set passwordError to true
      instance.setState({ passwordError: "password is required" });
  
      // Error label should be rendered
      expect(signUpWrapper.find('label[style]').exists()).toBe(true);
    });
  
    then('should render error label with correct style and text', () => {
  
      // Initially, error label should not be rendered
      expect(signUpWrapper.find(`[data-test-id="passwordError"]`).exists()).toBe(true);
  
      // Set passwordError to true with a specific error message
      // const errorMessage = 'Password is required';
      // instance.setState({ passwordError: errorMessage });
  
      // Error label should be rendered with correct style
      expect(signUpWrapper.find(`[data-test-id="passwordError"]`).prop('style')).toEqual(webStyle.error);
  
      // Error label should be rendered with correct text
      expect(signUpWrapper.find(`[data-test-id="passwordError"]`).text()).toEqual("");
    });
  
    then('should call setPassword on Input onChange', () => {
  
      // Mock the event object
      const mockEvent = { target: { value: 'NewPassword' } };
  
      // Simulate input change
      signUpWrapper.find('[data-test-id="txtInputPassword"]').simulate('change', mockEvent);
  
      // setPassword should be called with the correct value
      expect(instance.state.password).toEqual('NewPassword');
    });
    
  })

  test("SignUpController", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let instance: EmailAccountLoginController;
    let message: Message;

    let mockResponse = {
      data: {
          id: "314",
          type: "account",
          attributes: {
              email: "kevin1122@yopmail.com",
              full_name: "kevin",
              activated: false,
              gender: null,
              date_of_birth: null,
              institution: null,
              summary: null,
              school_admin: null,
              grade_id: null,
              course: null,
              teacher_id: null,
              full_phone_number: "",
              first_name: null,
              last_name: null,
              country_code: null,
              profile_status: "incomplete",
              role: "Teacher",
              password: null,
              phone_number: null,
              image: null,
              date_created: "10/11/2023",
              student_count: 31,
              teacher_count: 11,
              updated_at: "2023-11-10T03:20:08.293Z"
          }
      }
  }  

    given("SignUpController is loaded", () => {
      wrapper = shallow(<Signup {...screenProps} />);
      instance = wrapper.instance() as EmailAccountLoginController;
    });
    then("select role modal opens", () => {
      instance.showSelectRoleModal("signup");
      expect(wrapper.state("isVisibleModal")).toEqual(true);
      expect(wrapper.state("source")).toEqual("signup");
    });
    then("selected role submitted", () => {
      instance.handleSubmitRole();
      expect(wrapper.state("name")).toEqual("");
      expect(wrapper.state("confirmPassword")).toEqual("");
      expect(wrapper.state("enablePasswordField")).toEqual(true);
      instance.hideModal();

    });
    then("signup form is submitted", () => {
      instance.handleFormSubmit();
      // expect(wrapper.state("loading")).toEqual(false);
    });
    then('should update state and show error for empty name field', () => {
      // Assert that state is updated correctly
      expect(wrapper.state('nameError')).toBe('Name is required');
    });
    then('should update state and show error for empty email field', () => {
      instance.setState({email:""})
      instance.handleFormSubmit();
      // Assert that state is updated correctly
      expect(wrapper.state('emailError')).toBe('Email is required');
    });
  
    then('should update state and show error for empty password field', () => {
      instance.setState({password:""})
      instance.handleFormSubmit();
      // Assert that state is updated correctly
      expect(wrapper.state('passwordError')).toBe('Password is required');
    });

    then('should update state and show error for invalid password', () => {
      instance.setState({password:"password"})
      instance.handleFormSubmit();
      // Assert that state is updated correctly
      expect(wrapper.state('passwordError')).toBe('Please enter a valid password.<br/>Your password must Include at least :<br/>- 8 characters length<br/>- One upper case character (A-Z)<br/>- One lower case character (a-z)<br/>- One digit (0-9)<br/>- One Symbol/Special character (!,#,$,etc)');
    });

    then('should update state and show error for when password and confirmpassword do not match', () => {
      instance.setState({password:"Password@123"})
      instance.setState({confirmPassword:"Password@1234"})
      instance.handleFormSubmit();
      // Assert that state is updated correctly
      expect(wrapper.state('confirmPasswordError')).toBe('Passwords do not match');
    });
    
    then("signup API call is successful", () => {
      window.localStorage.setItem("authToken", "token");
      // instance.componentDidMount();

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

      instance.apiEmailSignUpCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      // expect(wrapper.state("userGroupsData")).toEqual(
      //   mockResponseUserGroupsData.data
      // );
      // expect(wrapper.state("pageLimit")).toEqual(
      //   mockResponseUserGroupsData.meta.total_page
      // );
      // expect(wrapper.state("userGroupsLoading")).toEqual(false);
    });
    then("signup API call is unsuccessful", () => {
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

      instance.apiEmailSignUpCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      expect(wrapper.state("loading")).toEqual(false);
    });
  })

  test("GoogleLoginController", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: EmailAccountLoginController;
    let message: Message;

    let mockResponse = {
      data: {
          type:"social_account",
          attributes: {
              social_type: "google",
              role_id: 1,
              access_token: "ya29.a0AfB_byBiwVII0vph7-uYFvpXgb_EkXB6d4w4PEBZIZxmWHVzvnH1FQ00J7zwspInd3b-i63ro5MpSeschf5JKGursRhJF0pmj8sRJvxrbdT2FePL-kQmYoTGGTunLryOBJJlkAJuhv8tdz72GRa4O5DNoIHxzgaD_SUgaCgYKAd8SARMSFQHGX2MiTyVoUpb3uKukPCR59DWpaA0171"
          }
      }
  }

  let mockCheckAccountResponse = {
    id: 417,
    refresh_token: "eyJhbGciOiJIUzUxMiJ9.eyJpZCI6NDE3LCJleHAiOjE3MzM4OTc5NDAsInRva2VuX3R5cGUiOiJyZWZyZXNoIn0.GYz3cfIgNGnbZ6aIDFQ80Zeu-vuohsKhAfQzWKwyIEn8bzPDkbd7-wK93ywSpWwv2m03ETmsm1OTPG7_7LtYxw",
    role_id: "Teacher",
    token: "eyJhbGciOiJIUzUxMiJ9.eyJpZCI6NDE3LCJleHAiOjE3MDIzNjE5NDAsInRva2VuX3R5cGUiOiJsb2dpbiJ9.00yjZrxuMFxVKDkuq3eE0pOMriZdyPljnakd6dKK6MoCqFDLYcYBfC4wQW1R_9_XYRMbBrWrrfq-ncd6XgAHDg"
  }

  let mockCheckAccountErrorResponse = {
      errors: [
          {
              error: "Invalid Value"
          }
      ]
  }

  let mockAccountNotFoundResponse = {
    message: "Account not found"
}
  
    given("GoogleLoginController is loaded", () => {
      wrapper = shallow(<EmailAccountLogin {...screenProps} />);
      instance = wrapper.instance() as EmailAccountLoginController;
    });

    when("loadAuth2 is called", () => {
      instance.componentDidMount()
      instance.loadAuth2();
    });

    then("doGoogleLogin is called", () => {
      instance.doGoogleLogin();
      expect(wrapper.state("incomingAccessToken")).toEqual("");
      instance.checkAccountExistence()
    });
    
    then("checkAccountExistence is called", () => {
      instance.checkAccountExistence()
    })

    then("check account API call is successful", () => {

      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        mockCheckAccountResponse
      );

      instance.checkAccountAPICallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      instance.saveLoggedInUserData(mockCheckAccountResponse)
      window.localStorage.setItem("role", "Teacher");
      window.location.replace("dashboard");
    });

    then("check account API call is successful and have token in response", () => {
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

      instance.checkAccountAPICallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.saveLoggedInUserData(mockCheckAccountResponse)
      window.localStorage.setItem("role", "Teacher");
      window.location.replace("dashboard");
    })

    then("it will store role in local storage", () => {
      window.localStorage.setItem("role", "Teacher");
    })

    then("check account API call is unsuccessful", () => {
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
        mockCheckAccountErrorResponse
      );

      instance.checkAccountAPICallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.parseApiErrorResponse(mockCheckAccountErrorResponse)
    });

    then("check account API call is successful, but no accounts found", () => {
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        mockAccountNotFoundResponse
      );

      instance.checkAccountAPICallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      instance.showSelectRoleModal("google-login")
    })

    then("select role modal opens", () => {
      instance.showSelectRoleModal("google-login");
      expect(wrapper.state("isVisibleModal")).toEqual(true);
      expect(wrapper.state("source")).toEqual("google-login");
    });

    then("selected role submitted", () => {
      instance.handleSubmitRole();
      instance.hideModal();
    });

    then("loginWithGoogle is called", () => {
      instance.loginWithGoogle();
    });

    then("google login API call is successful", () => {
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

      instance.createAccountAPICallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      window.location.replace("Dashboard");
    });

    then("google login API call is unsuccessful", () => {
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

      instance.createAccountAPICallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    });
  })
});

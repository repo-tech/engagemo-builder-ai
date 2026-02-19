import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";
import { jest, expect, beforeEach } from "@jest/globals";

import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import ForgotPassword from "../../src/ForgotPassword.web";

const navigation = require("react-navigation");

const screenProps = {
  navigation: navigation,
  id: "ForgotPassword",
  selectedRole: ""
};

const feature = loadFeature(
  "./__tests__/features/forgot-password-scenario.web.feature"
);
jest.useFakeTimers();

defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });

  test("User navigates to Email Log In", ({ given, when, then }) => {
    let mobileAccountLogInWrapper: ShallowWrapper;
    let instance: ForgotPassword;

    given("I am a User attempting to Log In with a Email", () => {
      mobileAccountLogInWrapper = shallow(<ForgotPassword {...screenProps} />);
    });

    when("I navigate to the Log In Screen", () => {
      instance = mobileAccountLogInWrapper.instance() as ForgotPassword;
    });

    when("I change the email value", () => {
      let buttonComponent = mobileAccountLogInWrapper.findWhere(
        (node) => node.prop("data-test-id") === "txtInputEmail"
      );
      buttonComponent.simulate("change", { target: { value: 'test@example.com' } });
      instance.handleNavigation("HomePage")
    });

    then("I change value of email", () => {
      expect(mobileAccountLogInWrapper.state('email')).toBe('test@example.com');
    });

    when("I click signup and redirect to signup page", () => {
      let buttonComponent = mobileAccountLogInWrapper.findWhere(
        (node) => node.prop("data-test-id") === "signLink"
      );
      buttonComponent.simulate("Click");
    });

    then("I redirect to signup page", () => {
      expect(mobileAccountLogInWrapper.state('isVisibleModal')).toBe(true);
      expect(mobileAccountLogInWrapper.state('source')).toBe('signup');
    });

    when("I click login and redirect to login page", () => {
      let buttonComponent = mobileAccountLogInWrapper.findWhere(
        (node) => node.prop("data-test-id") === "loginLink"
      );
      buttonComponent.simulate("Click");
    });

    then("I redirect to login page", () => {
      expect(mobileAccountLogInWrapper.state('isVisibleModal')).toBe(true);
      expect(mobileAccountLogInWrapper.state('source')).toBe('login');

      const btnEmailLogIn = mobileAccountLogInWrapper.findWhere((node) => (node.prop("data-testid") === 'btnEmailLogIn'))
      expect(btnEmailLogIn.exists()).toBeTruthy();
      instance.setState({ email: "" })
      btnEmailLogIn.simulate("click");
      btnEmailLogIn.prop("onClick")();
      instance.setState({ email: "yes@mail.com" })
      btnEmailLogIn.simulate("click");
      btnEmailLogIn.prop("onClick")();

      const responseMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      responseMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        responseMessage.messageId
      );

      const countryMessage = new Message(
        getName(MessageEnum.CountryCodeMessage)
      );

      countryMessage.addData(
        getName(MessageEnum.CountryCodeMessage),
        countryMessage.messageId
      );
      countryMessage.addData(
        getName(MessageEnum.CountyCodeDataMessage),
        " + 91 1234567890"
      );
      instance.handleCountryCodeApiCall(countryMessage)
      countryMessage.addData(
        getName(MessageEnum.CountyCodeDataMessage),
        "456789"
      );
      instance.handleCountryCodeApiCall(countryMessage)
      runEngine.sendMessage(countryMessage.id, countryMessage);


      instance.validationAPICallId=responseMessage.messageId

      responseMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {data:[{password_validation_rules:"ife",email_validation_regexp:'vbiuehvie'}]}
      );
      instance.setState({confirmPassword:"veui"})
      
      instance.handleValidationApiCall(responseMessage, {data:[{password_validation_rules:"ife",email_validation_regexp:'vbiuehvie'}]})
      instance.setState({confirmPassword:""})
      responseMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        undefined
      );
      instance.handleValidationApiCall(responseMessage, undefined)

      instance.requestEmailOtpCallId = responseMessage.messageId

      responseMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {meta:{token:"vbiue"}}
      );
      instance.handleEmailOtpApiCall(responseMessage,{meta:{token:"vbiue"}})
      responseMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {errors:['vneo']}
      );
      instance.handleEmailOtpApiCall(responseMessage,{errors:['vneo']})


      instance.requestPhoneOtpCallId=  responseMessage.messageId
      responseMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {meta:{token:"vbiue"}}
      );
      instance.handlePhoneOtpApiCall(responseMessage, {meta:{token:"vbiue"}})
      responseMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {errors:['vrik']}
      );
      instance.handlePhoneOtpApiCall(responseMessage, {errors:['vrik']})

      instance.requestGoToConfirmationCallId = responseMessage.messageId
      instance.handleGoToRequestApiCall(responseMessage, {message:"vnoe"})
      instance.handleGoToRequestApiCall(responseMessage, {errors:["vnoe"]})
      
      instance.validateEmail('gyyiu')
      instance.handlePostPasswordApi()
      instance.validateEmail('gyyiu@yopmail.com')
      instance.handlePostPasswordApi()
      instance.setState({loginError:'Email is not correct!', loading: false, email:""})
      instance.postChangePasswordApiCallId = responseMessage.messageId;
      jest.advanceTimersByTime(4000)
      instance.handleLoginSuccessRemoved()
      responseMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { message: "Password reset link has been sent to your email" }
      );
      instance.handlePostResetPasswordResp(responseMessage,{ message: "Password reset link has been sent to your email" } )
      responseMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { errors:["nviorl"]  }
      );
      instance.handlePostResetPasswordResp(responseMessage,{ errors:["nviorl"]  } )

      instance.setState({loginSuccess: 'Success'})

      const crossTick = mobileAccountLogInWrapper.findWhere((node)=>(node.prop("data-testid") ==='crossTick')) 
      expect(crossTick.exists()).toBeTruthy();
      crossTick.simulate("click");
      crossTick.prop("onClick")()

      runEngine.sendMessage(responseMessage.id, responseMessage);

      instance.setState({loginError: 'Email is required!'})
      const loginErrorMsg = mobileAccountLogInWrapper.findWhere((node)=>(node.prop("data-testid") ==='loginErrorMsg')) 
      expect(loginErrorMsg.exists()).toBeTruthy();
      loginErrorMsg.simulate("click");
      loginErrorMsg.prop("onClick")()
      runEngine.sendMessage(responseMessage.id, responseMessage);
      instance.receive('', responseMessage)
    });

    then("I can leave the screen with out errors", () => {
      instance.componentWillUnmount();
      expect(mobileAccountLogInWrapper).toBeTruthy();
    });
  });
});

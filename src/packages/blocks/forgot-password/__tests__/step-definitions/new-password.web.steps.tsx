import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";

import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import ForgotPassword from "../../src/NewPassword.web";
import EmailAccountLogin from "../../../email-account-login/src/EmailAccountLogin.web";
import Signup from "../../../email-account-login/src/components/Signup.web";
import {expect, beforeEach, jest} from "@jest/globals"
const navigation = require("react-navigation");

const screenProps = {
  navigation: navigation,
  id: "ForgotPassword",
  selectedRole: ""
};

const feature = loadFeature(
  "./__tests__/features/new-password-scenario.web.feature"
);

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

    when("I click on the show password", () => {
      let buttonComponent = mobileAccountLogInWrapper.findWhere(
        (node) => node.prop("data-test-id") === "txtInputPassword"
      );
      // buttonComponent.simulate("Click");
      buttonComponent.simulate("change", { target: { value: 'test@example.com' } });
      instance.handleNavigation("HomePage")
    });

    then("I see password on after click", () => {
      expect(mobileAccountLogInWrapper.state('password')).toBe('test@example.com');
      // expect(mobileAccountLogInWrapper.state('enableConfirmPasswordField')).toBe(false);
    });

    when("I click on the show cnfirm password", () => {
      let buttonComponent = mobileAccountLogInWrapper.findWhere(
        (node) => node.prop("data-test-id") === "txtInputConfirmPassword"
      );
      // buttonComponent.simulate("Click");
      buttonComponent.simulate("change", { target: { value: 'test@example.com' } });
    });

    then("I see password after click", () => {
      expect(mobileAccountLogInWrapper.state('confirmPassword')).toBe('test@example.com');
      instance.handleSubmitRole()
      instance.hideModal()
      instance.handleClickShowPassword()
      instance.handleSelectRole("student")
      instance.handleClickShowConfirmPassword()
      // expect(mobileAccountLogInWrapper.state('enableConfirmPasswordField')).toBe(false);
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

    when("I check loading condition", () => {
      mobileAccountLogInWrapper.setState({ loading: true });
    });

    then("I render button on condition", () => {
      expect(mobileAccountLogInWrapper.find('button').text()).not.toBe('Save');
    });

    when("I check signup route condition", () => {
    });

    then("I render signup component after check condition", () => {
      instance.setState({updatePassword: 'fvhfieo'})
      const loginErrorMsg = mobileAccountLogInWrapper.findWhere((node)=>(node.prop("data-testid") ==='loginErrorMsg'))
      expect(loginErrorMsg.exists()).toBeTruthy();
      loginErrorMsg.simulate("click");
      loginErrorMsg.prop("onClick")()
      instance.setState({loginSuccess: "bvuie"})

      const crossTick = mobileAccountLogInWrapper.findWhere((node)=>(node.prop("data-testid")));
      expect(crossTick.exists()).toBeTruthy();
      crossTick.simulate("click");
      crossTick.prop("onClick")()

      instance.goToConfirmationAfterPasswordChange({password:"cveve", confirmPassword:"veve"})
      instance.goToConfirmationAfterPasswordChange({password:"", confirmPassword:""})
    });

    then("I can leave the screen with out errors", () => {
      instance.componentWillUnmount();
      expect(mobileAccountLogInWrapper).toBeTruthy();
    });
  });
});


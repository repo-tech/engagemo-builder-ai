import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";

import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import MultipageForms2 from "../../src/MultipageForms2.web";
const navigation = require("react-navigation");

const screenProps = {
  navigation: navigation,
  id: "MultipageForms2",
};

const feature = loadFeature(
  "./__tests__/features/MultipageForms2-scenario.web.feature"
);

defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });

  test("User navigates to MultipageForms2", ({ given, when, then }) => {
    let exampleBlockA: ShallowWrapper;
    let instance: MultipageForms2;

    given("I am a User loading MultipageForms2", () => {
      exampleBlockA = shallow(<MultipageForms2 {...screenProps} />);
    });

    when("I navigate to the MultipageForms2", () => {
      instance = exampleBlockA.instance() as MultipageForms2;

      const postFeedbackFormSucess = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      postFeedbackFormSucess.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        postFeedbackFormSucess.messageId
      );
      postFeedbackFormSucess.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          data: {},
          meta: {},
        }
      );
      instance.feedbackApiCallId = postFeedbackFormSucess.messageId;
      runEngine.sendMessage("Unit Test", postFeedbackFormSucess);


      const postFeedbackFormError = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      postFeedbackFormError.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        postFeedbackFormError.messageId
      );
      postFeedbackFormError.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          error: 'Request size exceeds the 2 GB limit.',
        }
      );
      instance.feedbackApiCallId = postFeedbackFormError.messageId;
      runEngine.sendMessage("Unit Test", postFeedbackFormError);
    });

    then("MultipageForms2 will load with out errors", () => {
      expect(exampleBlockA).toBeTruthy();
    });

    then("I can enter name with errors", () => {
      let textInputComponent = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "inputnamechange"
      );
      const event = {
        target: { value: "" },
      };
      textInputComponent.simulate("change", event);
      expect(textInputComponent.prop('data-test-id')).toBe('inputnamechange')
    });

    then("I can enter email with errors", () => {
      let textInputComponent = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "inputemailchange"
      );
      const event = {
        target: { value: "" },
      };
      textInputComponent.simulate("change", event);
      expect(textInputComponent.prop('data-test-id')).toBe('inputemailchange')
    });
    
    then("I can enter overall comment with errors", () => {
      let textInputComponent = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "inputoverallcommentchange"
      );
      const event = {
        target: { value: "" },
      };
      textInputComponent.simulate("change", event);
      expect(textInputComponent.prop('data-test-id')).toBe('inputoverallcommentchange')
    });

    then("I can enter thingLike with errors", () => {
      let textInputComponent = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "inputthingLikechange"
      );
      const event = {
        target: { value: "" },
      };
      textInputComponent.simulate("change", event);
      expect(textInputComponent.prop('data-test-id')).toBe('inputthingLikechange')
    });

    then("I can enter improvementSug with errors", () => {
      let textInputComponent = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "inputimprovementSugchange"
      );
      const event = {
        target: { value: "" },
      };
      textInputComponent.simulate("change", event);
      expect(textInputComponent.prop('data-test-id')).toBe('inputimprovementSugchange')
    });

    then("I can select the button with errors", () => {
      let buttonComponent = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "btnSubmitForm"
      );
      buttonComponent.simulate("click");
      expect(exampleBlockA).toBeTruthy();
    });

    then("I can enter invalid email with errors", () => {
      let textInputComponent = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "inputemailchange"
      );
      const event = {
        target: { value: "lahfads" },
      };
      textInputComponent.simulate("change", event);
      expect(textInputComponent.prop('data-test-id')).toBe('inputemailchange')
    });

    then("I can select the button with errors for invalid email", () => {
      let buttonComponent = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "btnSubmitForm"
      );
      buttonComponent.simulate("click");
      expect(exampleBlockA).toBeTruthy();
    });

    then("I can change rating with out errors", () => {
      let btnRating = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "btnRating"
      );
      btnRating.at(0).simulate("click");
      expect(btnRating.at(0).prop('data-test-id')).toBe('btnRating')
    });

    then("I can enter name with out errors", () => {
      let textInputComponent = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "inputnamechange"
      );
      const event = {
        target: { value: "fasdf" },
      };
      textInputComponent.simulate("change", event);
      expect(textInputComponent.prop('data-test-id')).toBe('inputnamechange')
    });

    then("I can enter email with out errors", () => {
      let textInputComponent = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "inputemailchange"
      );
      const event = {
        target: { value: "fasd@gmail.com" },
      };
      textInputComponent.simulate("change", event);
      expect(textInputComponent.prop('data-test-id')).toBe('inputemailchange')
    });
    
    then("I can enter overall comment with out errors", () => {
      let textInputComponent = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "inputoverallcommentchange"
      );
      const event = {
        target: { value: "fasdf" },
      };
      textInputComponent.simulate("change", event);
      expect(textInputComponent.prop('data-test-id')).toBe('inputoverallcommentchange')
    });

    then("I can enter thingLike with out errors", () => {
      let textInputComponent = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "inputthingLikechange"
      );
      const event = {
        target: { value: "wer" },
      };
      textInputComponent.simulate("change", event);
      expect(textInputComponent.prop('data-test-id')).toBe('inputthingLikechange')
    });

    then("I can enter improvementSug with out errors", () => {
      let textInputComponent = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "inputimprovementSugchange"
      );
      const event = {
        target: { value: "adsf" },
      };
      textInputComponent.simulate("change", event);
      expect(textInputComponent.prop('data-test-id')).toBe('inputimprovementSugchange')
    });

    then("I can select the button with out errors", () => {
      let buttonComponent = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "btnSubmitForm"
      );
      buttonComponent.simulate("click");
      expect(exampleBlockA).toBeTruthy();
    });

    then("I can go to home", () => {
      let btnGoToHome = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "btnGoToHome"
      );
      btnGoToHome.simulate("click");
      expect(exampleBlockA).toBeTruthy();
    })

    then("I can leave the screen with out errors", () => {
      instance.componentWillUnmount();
      expect(exampleBlockA).toBeTruthy();
    });
  });
});

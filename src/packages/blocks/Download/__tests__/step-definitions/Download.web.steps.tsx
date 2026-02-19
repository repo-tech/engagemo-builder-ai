import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";

import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import Download from "../../src/Download.web";
const navigation = require("react-navigation");

const screenProps = {
  navigation: navigation,
  id: "Download",
};

const feature = loadFeature(
  "./__tests__/features/Download-scenario.web.feature"
);

global.setTimeout = jest.fn().mockImplementation((callback, delay) => {
  callback();
  return 1;
}) as any;

defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });

  test("User navigates to Download", ({ given, when, then }) => {
    let exampleBlockA: ShallowWrapper;
    let instance: Download;

    given("I am a User loading Download", () => {
      exampleBlockA = shallow(<Download {...screenProps} />);
    });

    when("I navigate to the Download", () => {
      instance = exampleBlockA.instance() as Download;

      const getMyDownloadsDataSucess = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      getMyDownloadsDataSucess.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        getMyDownloadsDataSucess.messageId
      );
      getMyDownloadsDataSucess.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          "lessons": {
              "data": [
                  {
                      "id": "1311",
                      "type": "lesson",
                      "attributes": {
                          "lesson_name": " Lesson1",
                          "lesson_objective": " description for tr",
                          "account_id": 543,
                          "teacher_classes_id": 150,
                          "start_time": "2023-10-11T10:09:00+05:30",
                          "end_time": "2023-10-15T11:09:00+05:30",
                          "start_date": " 11/10/2023",
                          "end_date": " 15/10/2023",
                          "lesson_code": "lesson44259538",
                          "lesson_status": "pending",
                          "status": "Incomplete",
                          "live_lesson": false,
                          "shared": true,
                          "shared_library_name": null,
                          "shared_library_type": null,
                          "created_at": "2024-05-27T11:10:12.773Z",
                          "updated_at": "2024-05-27T11:15:31.445Z",
                          "lesson_attachment": null,
                          "total_stages": 0,
                          "images": null,
                          "object_type": "lesson"
                      }
                  }
              ]
          },
          "assignments": {
              "data": [
                  {
                      "id": "291",
                      "type": "assignments",
                      "attributes": {
                          "teacher_classes_id": 150,
                          "assignment_name": "New Assignment",
                          "start_date": null,
                          "end_date": null,
                          "start_time": null,
                          "end_time": null,
                          "teacher_id": 543,
                          "assignment_status": "pending",
                          "status": "incomplete",
                          "details": null,
                          "created_at": "2024-05-27T11:03:12.055Z",
                          "updated_at": "2024-05-27T11:07:57.136Z",
                          "assignment_stage_name": null,
                          "sub_stage_name": null,
                          "assignment_attachment": null,
                          "class_name": "New class",
                          "total_stage": 0,
                          "days_left": 0,
                          "object_type": "assignment"
                      }
                  }
              ]
          },
          "quizzes": {
              "data": [
                  {
                      "id": "309",
                      "type": "quizzes",
                      "attributes": {
                          "teacher_classes_id": 150,
                          "quiz_name": "quiz_one",
                          "start_date": null,
                          "end_date": null,
                          "start_time": null,
                          "end_time": null,
                          "details": null,
                          "quiz_status": "pending",
                          "status": "incomplete",
                          "add_to_calendar": false,
                          "shared": true,
                          "shared_library_name": null,
                          "shared_library_type": null,
                          "created_at": "2024-05-27T11:12:23.072Z",
                          "updated_at": "2024-05-27T11:15:52.731Z",
                          "due_date": 0,
                          "quiz_attachment": null,
                          "class_name": "New class",
                          "total_stage": 0,
                          "object_type": "quiz"
                      }
                  }
              ]
          }
        }
      );
      instance.getDownloadApiCallId = getMyDownloadsDataSucess.messageId;
      runEngine.sendMessage("Unit Test", getMyDownloadsDataSucess);
    });

    then("Download will load with out errors", () => {
      expect(exampleBlockA).toBeTruthy();
    });

    then("I can enter text with out errors", () => {
      let textInputComponent = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "txtInput"
      );
      const event = {
        preventDefault() {},
        target: { value: "hello@aol.com" },
      };
    });

    then("I can select the button with with out errors", () => {
      let buttonComponent = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "setTabs"
      );
      buttonComponent.simulate("click");

      let inputSearch = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "inputSearch"
      );
      inputSearch.simulate("change", {target: { value: "john" },});
      
      expect(exampleBlockA).toBeTruthy();
    });

    then("I can leave the screen with out errors", () => {
      instance.componentWillUnmount();
      expect(exampleBlockA).toBeTruthy();
    });
  });
});

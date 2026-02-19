import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";

import React from "react";
import TaskList from "../../src/TaskList";

import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";
export const configJSON = require("../../config.json");
import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";

const screenPropsForTaskList = {
  navigation: {
    navigate: jest.fn(),
  },
  id: "TaskList",
  tabValue: 1,
  activeState: true,
  taskListPageNo: 1,
  taskListPageLimit: 1,
  setTaskPageNo: jest.fn(),
  setTaskPageLimit: jest.fn(),
};

const feature = loadFeature("./__tests__/features/TaskList-scenario.feature");

defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });

  test("User navigates to TaskList", ({ given, when, then }) => {
    let taskListWrapper: ShallowWrapper;
    let instance: TaskList;

    given("I am a User loading TaskList", () => {
      taskListWrapper = shallow(<TaskList {...screenPropsForTaskList} />);
    });

    when("I navigate to the TaskList", () => {
      instance = taskListWrapper.instance() as TaskList;
      const msgToken = new Message(getName(MessageEnum.RestAPIResponceMessage));
      msgToken.addData(getName(MessageEnum.SessionResponseToken), "TOKEN");
      runEngine.sendMessage("Unit Test", msgToken);
    });

    then("TaskList will load without errors", () => {
      expect(taskListWrapper).toBeTruthy();
    });
  });
});

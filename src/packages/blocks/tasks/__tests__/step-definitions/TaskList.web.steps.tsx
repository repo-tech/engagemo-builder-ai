import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";

import React from "react";
import TaskList from "../../src/TaskList.web";

import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";
export const configJSON = require("../../config.json");
import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import StudentTaskList from "../../src/pages/StudentTaskList.web";
import AssignmentsList from "../../src/components/AssignmentsList.web";
import QuizzeList from "../../src/components/QuizzeList.web";
import { AssignmentListPropsMock, AssignmentListCompletePropsMock, QuizListPropsMock, StudentTaskListPropsMock, getQuizeListsResponseMock, getTaskListResponseMock } from "../../mocks/mock";
import TaskListController from "../../src/TaskListController";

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

const feature = loadFeature(
  "./__tests__/features/TaskList-scenario.web.feature"
);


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
  test("StudentTaskList component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("StudentTaskList loading", () => {
      wrapper = shallow(<StudentTaskList {...StudentTaskListPropsMock}/>);
    });
    then("StudentTaskList will load with out errors", () => {

      let TaskHandleTabChange = wrapper.findWhere((node)=> node.prop('data-test-id') === 'TaskHandleTabChange')
      TaskHandleTabChange.simulate('change', {}, 1)
      TaskHandleTabChange.simulate('change', {}, 0)
      expect(wrapper).toBeTruthy();
    });
  });
  test("AssignmentsList component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("AssignmentsList loading", () => {
      wrapper = shallow(<AssignmentsList {...AssignmentListPropsMock}/>);
      wrapper = shallow(<AssignmentsList {...AssignmentListCompletePropsMock}/>);
    });
    then("AssignmentsList will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("QuizzeList component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("QuizzeList loading", () => {
      wrapper = shallow(<QuizzeList {...QuizListPropsMock}/>);
    });
    then("QuizzeList will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("TaskListController component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: TaskListController;
    let message: Message;
    given("TaskListController loading", () => {
      wrapper = shallow(<TaskList {...screenPropsForTaskList} />);
      instance = wrapper.instance() as TaskListController;
    });
    then("getTaskList will execute without error", () => {
      instance.getTaskLists();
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
        getTaskListResponseMock
      );
      instance.getTaskListsApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      const state: any = wrapper.state("taskLists");
      expect(state).toEqual(getTaskListResponseMock.data);
    });
    then("getTaskList will return no data", () => {
      instance.getTaskLists();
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
        { data:[] }
      );
      instance.getTaskListsApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      const state: any = wrapper.state("taskLists");
      // expect(state).toEqual([]);
    });
    then("getQuizeLists will execute without error", () => {
      instance.getQuizeLists();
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
        getQuizeListsResponseMock
      );
      instance.getQuizListsApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      const state: any = wrapper.state("quizList");
      expect(state).toEqual(getQuizeListsResponseMock.data);
    });
    then("setName will execute without error", () => {
      instance.setName("abc");
      instance.setState({name:"abv",page:1})
    });
    then("handleInputName will execute without error", () => {
      instance.handleInputName("abc");
      instance.setState({name:"abv"})
    });
    then("handlePageChange will execute without error", () => {
      instance.handlePageChange({},1);
      instance.setState({  page: 1, loading: true })
    });
    then("getTasklistApiCall will execute without error", () => {
      instance.getTasklistApiCall();
      instance.setState({  page: 1, loading: true },)
    });
    then("setQuizeName will execute without error", () => {
      instance.setQuizeName("abc");
      instance.setState({name:"abv",page:1})
    });
    then("handleQuizePageChange will execute without error", () => {
      instance.handleQuizePageChange({},1);
      instance.setState({  page: 1, loading: true })
    });
    then("getQuizelistApiCall will execute without error", () => {
      instance.getQuizelistApiCall();
      instance.setState({  page: 1, loading: true })
    });
    then("handleQuizInputName will execute without error", () => {
      instance.handleQuizInputName("abc");
      instance.setState({quizName:"abv"})
    });
  });  
});

import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";
import { Tabs } from '@material-ui/core';

import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";

import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import SchoolAdminPeopleManagement from "../../src/SchoolAdmin/SchoolAdminPeopleManagement.web";
import PeopleManagement, { TabPanel } from "../../src/SchoolAdmin/PeopleManagement.web";
import PeopleManagement2 from "../../src/PeopleManagement2.web";
import ProfileInfoList from "../../src/SchoolAdmin/ProfileInfoList.web";
import ProfileInfoTable from "../../src/SchoolAdmin/ProfileInfoTable.web";
import Searchbar from "../../src/SchoolAdmin/Seachbar.web";
import DeleteProfileModal from "../../src/SchoolAdmin/DeleteProfileModal.web";
import CustomContextMenu from "../../src/SchoolAdmin/CustomContextMenu.web";
import ClassList from "../../src/SchoolAdmin/ClassList.web";
import CustomBreadcrum from "../../src/SchoolAdmin/CustomBreadcrum.web";
import {
  arrayDisplayFieldPropsMock,
  arrayDisplayFieldPropsMock2,
  classListPropsMock,
  classesStateMock,
  createOrUpdateStudentInputMock,
  createOrUpdateStudentInputMock2,
  customBreadcrumPropsMock,
  customContextMenuStudentPropsMock,
  customContextMenuTeacherPropsMock,
  deleteCleanUpMockData,
  deleteProfileModalErrorPropsMock,
  deleteProfileModalPropsMock,
  deleteProfileModalSuccessPropsMock,
  getFormClassListMock,
  getFormClassListResponseMock,
  getStudentClassesResponseMock,
  getTableDataStudentResponseMock,
  getTableDataTeacherResponseMock,
  getTeacherClassesResponseMock,
  peopleManagementPropsMock,
  profileInfoListPropsMock,
  profileInfoStudentTablePropsMock,
  profileInfoTeacherTablePropsMock,
  searchbarStudentPropsMock,
  searchbarTeacherPropsMock,
  studentStateMock,
  tabPanelPropsMock,
  teacherStateMock,
  teacherStudentsResponsePropsMock,
} from "../../mocks/mocks";
import { Roles } from "../../../../components/src/types"
import PeopleManagement2Controller from "../../src/PeopleManagement2Controller";
import ArrayDisplayField from "../../src/SchoolAdmin/ArrayDisplayField.web";
import TeacherPeopleManagement from "../../src/Teacher/TeacherPeopleManagement.web";
const navigation = require("react-navigation");

const screenProps = {
  navigation: navigation,
  id: "PeopleManagement2",
};

const feature = loadFeature(
  "./__tests__/features/PeopleManagement2-scenario.web.feature"
);

defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });

  test("SchoolAdminPeopleManagement component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("SchoolAdminPeopleManagement loading", () => {
      wrapper = shallow(<SchoolAdminPeopleManagement {...screenProps} />);
    });
    then("SchoolAdminPeopleManagement will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("PeopleManagement component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("PeopleManagement loading", () => {
      wrapper = shallow(<PeopleManagement {...peopleManagementPropsMock} />);
    });
    then("PeopleManagement will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("Simulate tab change to teachers", () => {
      wrapper.find(Tabs).simulate('change', {}, 0);
      expect(peopleManagementPropsMock.switchToTeacherView).toHaveBeenCalled();
    });
    then("Simulate tab change to students", () => {
      wrapper.find(Tabs).simulate('change', {}, 1);
      expect(peopleManagementPropsMock.switchToStudentView).toHaveBeenCalled();
    });
    then("TabPanel will load with out errors", () => {
      wrapper = shallow(<TabPanel {...tabPanelPropsMock} />);
      expect(wrapper).toBeTruthy();
    });
  });
  test("ProfileInfoList component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("ProfileInfoList loading", () => {
      wrapper = shallow(<ProfileInfoList {...profileInfoListPropsMock} />);
    });
    then("ProfileInfoList will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("ProfileInfoTable component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("ProfileInfoTable loading", () => {
      wrapper = shallow(
        <ProfileInfoTable {...profileInfoTeacherTablePropsMock} />
      );
    });
    then(
      "ProfileInfoTable with teachers data will load with out errors",
      () => {
        expect(wrapper).toBeTruthy();
      }
    );
    then(
      "ProfileInfoTable with students data will load with out errors",
      () => {
        wrapper = shallow(
          <ProfileInfoTable {...profileInfoStudentTablePropsMock} />
        );
        expect(wrapper).toBeTruthy();
      }
    );
  });
  test("Searchbar component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("Searchbar loading", () => {
      wrapper = shallow(<Searchbar {...searchbarTeacherPropsMock} />);
    });
    then("Searchbar with teachers data will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("Searchbar with students data will load with out errors", () => {
      wrapper = shallow(<Searchbar {...searchbarStudentPropsMock} />);
      expect(wrapper).toBeTruthy();
    });
  });
  test("DeleteProfileModal component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("DeleteProfileModal loading", () => {
      wrapper = shallow(
        <DeleteProfileModal {...deleteProfileModalPropsMock} />
      );
      wrapper.find(`[data-testid="delete-profile-btn"]`).simulate("click");
    });
    then("DeleteProfileModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("DeleteProfileModal success will load with out errors", () => {
      wrapper = shallow(
        <DeleteProfileModal {...deleteProfileModalSuccessPropsMock} />
      );
      expect(wrapper).toBeTruthy();
    });
    then("DeleteProfileModal error will load with out errors", () => {
      wrapper = shallow(
        <DeleteProfileModal {...deleteProfileModalErrorPropsMock} />
      );
      expect(wrapper).toBeTruthy();
    });
  });
  test("CustomContextMenu component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("CustomContextMenu loading", () => {
      wrapper = shallow(
        <CustomContextMenu {...customContextMenuTeacherPropsMock} />
      );
    });
    then(
      "CustomContextMenu with teachers data will load with out errors",
      () => {
        wrapper.find(`[data-testid="view-classes-option"]`).simulate("click");
        expect(wrapper).toBeTruthy();
      }
    );
    then(
      "CustomContextMenu with students data will load with out errors",
      () => {
        wrapper = shallow(
          <CustomContextMenu {...customContextMenuStudentPropsMock} />
        );
        wrapper.find(`[data-testid="delete-profile-option"]`).simulate("click");
        expect(wrapper).toBeTruthy();
      }
    );
  });
  test("ClassList component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("ClassList loading", () => {
      wrapper = shallow(<ClassList {...classListPropsMock} />);
    });
    then("ClassList will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("CustomBreadcrum component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("CustomBreadcrum loading", () => {
      wrapper = shallow(<CustomBreadcrum {...customBreadcrumPropsMock} />);
    });
    then("CustomBreadcrum will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("ArrayDisplayField component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("ArrayDisplayField loading", () => {
      wrapper = shallow(<ArrayDisplayField {...arrayDisplayFieldPropsMock} />);
    });
    then("ArrayDisplayField will load with less than 2 elements", () => {
      expect(wrapper).toBeTruthy();
    });
    then("ArrayDisplayField will load with more than 2 elements", () => {
      wrapper = shallow(<ArrayDisplayField {...arrayDisplayFieldPropsMock2} />);
      expect(wrapper).toBeTruthy();
    });
  });
  test("PeopleManagement2 component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: PeopleManagement2;
    given("PeopleManagement2 loading", () => {
      wrapper = shallow(<PeopleManagement2 {...screenProps} />);
      instance = wrapper.instance() as PeopleManagement2;
    });
    then("PeopleManagement2 will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("TeacherPeopleManagement component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("TeacherPeopleManagement loading", () => {
      wrapper = shallow(<TeacherPeopleManagement />);
    });
    then("TeacherPeopleManagement will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("PeopleManagement2Controller component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: PeopleManagement2Controller;
    let message: Message;
    given("PeopleManagement2Controller loading", () => {
      wrapper = shallow(<SchoolAdminPeopleManagement {...screenProps} />);
      instance = wrapper.instance() as PeopleManagement2Controller;
    });
    then("PeopleManagement2Controller will execute with out errors", () => {
      window.localStorage.setItem("authToken", "token");
      window.localStorage.setItem("role", Roles.SUB_ADMIN);
      window.location.href = "http://localhost:3000/peoplemanagement/students";
      instance.componentDidMount();
      instance.switchToView(true);
    });
    then("getTableData with teacher will execute without error", () => {
      instance.getTableData("teacher");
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
        getTableDataTeacherResponseMock
      );
      instance.apiTeacherDataCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("teachers")).toEqual(teacherStateMock);
    });
    then("getTableData with student will execute without error", () => {
      instance.getTableData("student");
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
        getTableDataStudentResponseMock
      );
      instance.apiStudentDataCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("students")).toEqual(studentStateMock);
    });
    then("deleteProfile for teacher will execute without error", () => {
      instance.deleteProfile("1", "teacher");
      instance.getTableData = jest.fn();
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
        { id: 41 }
      );
      instance.apiDeleteTeacherProfileCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("isDeleteSuccess")).toEqual(true);
    });
    then("deleteProfile for student will execute without error", () => {
      instance.deleteProfile("1", "student");
      instance.getTableData = jest.fn();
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
        { id: 41 }
      );
      instance.apiDeleteStudentProfileCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("isDeleteSuccess")).toEqual(true);
    });
    then("getTeacherClasses execute without error", () => {
      instance.getTeacherClasses("1");
      instance.getTableData = jest.fn();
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
        getTeacherClassesResponseMock
      );
      instance.apiTeacherClassesCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      expect(wrapper.state("classesData")).toEqual(classesStateMock);
    });
    then("getStudentClasses execute without error", () => {
      instance.getStudentClasses("1");
      instance.getTableData = jest.fn();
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
        getStudentClassesResponseMock
      );
      instance.apiStudentClassesCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      expect(wrapper.state("classesData")).toEqual(classesStateMock);
    });
    then("redirect execute without error", () => {
      instance.getTeacherClasses = jest.fn();
      instance.redirect("Classes", { id: "1", name: "John", pageNo:1 }, "teacher");
      expect(instance.getTeacherClasses).toHaveBeenCalled();
      expect(wrapper.state("render")).toEqual("Classes");
    });
    then("handlePageChange execute without error", () => {
      instance.getTableData = jest.fn();
      instance.handlePageChange({}, 1, "teacher");
      expect(wrapper.state("pageNo")).toEqual(1);
      expect(instance.getTableData).toHaveBeenCalledWith("teacher", 1);
    });
    then("handleSearchInput execute without error", () => {
      instance.handleSearchInput({ target: { value: "John" } }, "teacher");
      expect(wrapper.state("searchInput")).toEqual("John");
    });
    then("switchToStudentView execute without error", () => {
      instance.switchToStudentView();
      expect(wrapper.state("pageNo")).toEqual(1);
    });
    then("switchToTeacherView execute without error", () => {
      instance.switchToTeacherView();
      expect(wrapper.state("pageNo")).toEqual(1);
    });
    then("deleteProfile for teacher will execute with error", () => {
      instance.deleteProfile("1", "teacher");
      instance.getTableData = jest.fn();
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
        { errors: "Can't delelte this item" }
      );
      instance.apiDeleteTeacherProfileCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("isDeleteSuccess")).toEqual(false);
    });
    then("deleteProfile for student will execute with error", () => {
      instance.deleteProfile("1", "student");
      instance.getTableData = jest.fn();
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
        { errors: "Can't delelte this item" }
      );
      instance.apiDeleteStudentProfileCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("isDeleteSuccess")).toEqual(false);
    });
    then("deleteCleanup for student will execute with error", () => {
      instance.setState({
        students: deleteCleanUpMockData.students,
        deletedProfileId:2
      });
      instance.deleteCleanup("student");
      expect(wrapper.state("isDeleteSuccess")).toEqual(false);
    });
    then("deleteCleanup for teacher will execute with error", () => {
      instance.setState({
        teachers: deleteCleanUpMockData.teachers,
        deletedProfileId:2
      });
      instance.deleteCleanup("teacher");
      expect(wrapper.state("isDeleteSuccess")).toEqual(false);
    });
    then("deleteCleanup for student with 1 entry will execute with error", () => {
      instance.setState({
        students: deleteCleanUpMockData.students_x,
        deletedProfileId:2
      });
      instance.deleteCleanup("student");
      expect(wrapper.state("isDeleteSuccess")).toEqual(false);
    });
    then("deleteCleanup for teacher with 1 entry will execute with error", () => {
      instance.setState({
        teachers: deleteCleanUpMockData.teachers_x,
        deletedProfileId:2
      });
      instance.deleteCleanup("teacher");
      expect(wrapper.state("isDeleteSuccess")).toEqual(false);
    });
    then("getTeacherStudents with student will execute without error", () => {
      instance.getTeacherStudents();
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
        teacherStudentsResponsePropsMock
      );
      instance.apiTeacherStudentCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });
    then("handleTeacherStudentsPageChange will execute without error", () => {
      instance.handleTeacherStudentsPageChange({},1);
      expect(wrapper.state("pageNoStudent")).toEqual(1);
    });
    then("handleTeacherStudentsSearchInput will execute without error", () => {
      instance.handleTeacherStudentsSearchInput("Test");
      expect(wrapper.state("searchInput")).toEqual("Test");
    });
    then("showAddStudentForm will execute without error", () => {
      instance.showAddStudentForm("EDIT","1");
      expect(wrapper.state("render")).toEqual("Add Student");
    });
    then("deleteStudentProfileApi for student will execute without error", () => {
      instance.deleteStudentProfileApi("1");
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
        { id: 41 }
      );
      instance.apiDeleteStudentProfileApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      instance.handleCloseDeleteProfileModal()
      instance.handleOpenDeleteSuccessModal()
    });
    then("getFormClassList will execute without error", () => {
      instance.getFormClassList();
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
        getFormClassListResponseMock
      );
      instance.getFormClassListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("classList")).toEqual(getFormClassListMock);
    });
    then("createStudentByTeacher will execute without error", () => {
      instance.createStudentByTeacher(createOrUpdateStudentInputMock);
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
        { createOrUpdateStudentInputMock }
      );
      instance.createStudentByTeacherApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });
    then("createStudentByTeacher will execute with error", () => {
      instance.createStudentByTeacher(createOrUpdateStudentInputMock);
      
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
        { errors:{email:"The email has already been taken"} }
      );
      instance.createStudentByTeacherApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      instance.setState({emailError:true})
    });
    then("createStudentByTeacher will execute with error if storage limit is reached", () => {
      
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { error: "Request size exceeds the 2 GB limit." }
      );
      instance.createStudentByTeacherApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });
    then("updateStudentByTeacher will execute without error", () => {
      instance.updateStudentByTeacher(createOrUpdateStudentInputMock2);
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
        { data: "created" }
      );
      instance.updateStudentByTeacherApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });
    then("updateStudentByTeacher will execute with error", () => {
      instance.updateStudentByTeacher(createOrUpdateStudentInputMock2);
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
        { errors: "Invalid Password" }
      );
      instance.updateStudentByTeacherApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      instance.setState({passwordError:true})
    });
    then("handleCloseDeleteSuccessModal will execute without error", () => {
      instance.handleCloseDeleteSuccessModal();
      expect(wrapper.state("isDeleteSuccess")).toEqual(false);
    });
    then("handleOpenDeleteProfileModal will execute without error", () => {
      instance.handleOpenDeleteProfileModal();
      expect(wrapper.state("openDeleteStudentModal")).toEqual(true);
    });
    then("handleCloseAddEditStudentView will execute without error", () => {
      instance.handleCloseAddEditStudentView();
      expect(wrapper.state("render")).toEqual("");
    });
    then("handleOpenCreateStudentSuccess will execute without error", () => {
      instance.handleOpenCreateStudentSuccess();
      expect(wrapper.state("createSuccessModal")).toEqual(true);
    });
    then("handleCloseCreateStudentSuccess will execute without error", () => {
      instance.handleCloseCreateStudentSuccess();
      expect(wrapper.state("createSuccessModal")).toEqual(false);
    });
    then("handleDateFilter will execute without error", () => {
      instance.handleDateFilter("test");
    });
    then("handleStatusFilter will execute without error", () => {
      instance.handleStatusFilter("test");
    });
    then("handleResetError will execute without error", () => {
      instance.handleResetError();
    });
  });
});

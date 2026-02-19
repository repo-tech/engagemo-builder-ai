import { defineFeature, loadFeature } from "jest-cucumber";
import { mount, shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";
import { useMediaQuery, Typography } from '@material-ui/core';


import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React, { useState } from "react";
import ContentManagement from "../../src/ContentManagement.web";
import TeacherContentManagement, { renderSwitch } from "../../src/Teacher/TeacherContentManagement.web";
import StudentList from "../../src/Teacher/Pages/StudentList.web";
import MyClasses from "../../src/Teacher/Pages/MyClasses.web";
import ClassDetails from "../../src/Teacher/Pages/ClassDetails.web";
import AddEditStudent from "../../src/Teacher/Pages/AddEditStudent.web";
import ViewDetailsModal from "../../src/Teacher/components/ViewDetailsModal.web";
import StudentsTable from "../../src/Teacher/components/StudentsTable.web";
import StudentContextMenu from "../../src/Teacher/components/StudentContextMenu.web";
import ReminderSuccess from "../../src/Teacher/components/ReminderSuccess.web";
import ReminderModal from "../../src/Teacher/components/ReminderModal.web";
import ReminderConfirmation from "../../src/Teacher/components/ReminderConfirmation.web";
import DeleteSuccess from "../../src/Teacher/components/DeleteSuccess.web";
import DeleteProfileModal from "../../src/Teacher/components/DeleteProfileModal.web";
import DeleteConfirmation from "../../src/Teacher/components/DeleteConfirmation.web";
import CreateStudentSuccessModal from "../../src/Teacher/components/CreateStudentSuccessModal.web";
import CreateClassModal from "../../src/Teacher/components/CreateClassModal.web";
import {
  addEditStudentPropsMock,
  classDetailsPropsMock,
  createClassInputMock,
  createClassModalPropsMock,
  createOrUpdateStudentInputMock,
  createStudentSuccessModalPropsMock,
  deleteConfirmationPropsMock,
  deleteProfileModalPropsMock,
  getClassListMock,
  getClassListResponseMock,
  getFormClassListMock,
  getFormClassListResponseMock,
  getStudentListByClassMock,
  getStudentListByClassResponseMock,
  locationData,
  locationDataStudents,
  mockResponseStudentClassData,
  myClassesPropsMock,
  reminderConfirmationPropsMock,
  reminderModalPropsMock,
  reminderSuccessModalPropsMock,
  studentContextMenuPropsMock,
  studentListPropsMock,
  studentsTablePropsMock,
  teacherContentManagementPropsMock1,
  teacherContentManagementPropsMock2,
  teacherContentManagementPropsMock3,
  teacherContentManagementPropsMock4,
  teacherContentManagementPropsMock5,
  viewDetailsModalPropsModal,
  viewStudentMock,
  viewStudentResponseMock,
  classLibraryPropsMock,
  lessonListPropsMock,
  lessonTablePropsMock,
  teacherContentManagementPropsMock6,
  getLessonListListByClassResponseMock,
  addEditStudentPropsMock2,
  teacherContentManagementPropsMock8,
  teacherContentManagementPropsMock7,
  locationDataReport,
  locationDataSummmaryReport,
  teacherContentManagementPropsMock9,
  teacherContentManagementPropsMock10,
  teacherContentManagementPropsMock11,
  teacherContentManagementPropsMock12,
  locationDataAssignments,
  getAssignmentListResponseMock,
} from "../../mocks/mocks";
import ContentManagementController from "../../src/ContentManagementController";
import { MY_CLASSES_VIEWS, REPORT_OPTIONS, Roles } from "../../../../components/src/types";
import ClassLibrary, { handleClick } from "../../src/Teacher/Pages/ClassLibrary.web";
import LessonList from "../../src/Teacher/Pages/LessonList.web";
import LessonTable from "../../src/Teacher/components/LessonTable.web";
import GenericStaticCard from "../../../../components/src/GenericStaticCard.web";
import SummeryReportList from "../../src/Teacher/Pages/SummeryReportList.web";
import ReportList from "../../src/Teacher/Pages/ReportList.web";
import DetailReportList from "../../src/Teacher/Pages/DetailReportList.web";
const navigation = require("react-navigation");
import { BrowserRouter } from "react-router-dom";
import { act } from 'react-dom/test-utils';
import DataTable from "../../src/Student/DataTable.web";
import StudentLessonList from "../../src/Student/Pages/StudentLessonList.web";
import { expect, jest, beforeEach, beforeAll } from "@jest/globals"
const screenProps = {
  navigation: {
    navigate: jest.fn(),
  },
  id: "ContentManagement",
};

// Utility function for mock API calls
const MockApiCall = async (
  instance: any,
  response: any,
  error: any,
  apiCallID: any
) => {
  const addNew = new Message(getName(MessageEnum.RestAPIResponceMessage));
  addNew.addData(
    getName(MessageEnum.RestAPIResponceDataMessage),
    addNew.messageId
  );
  addNew.addData(
    getName(MessageEnum.RestAPIResponceSuccessMessage),
    JSON.parse(JSON.stringify(response))
  );
  addNew.addData(
    getName(MessageEnum.RestAPIResponceErrorMessage),
    JSON.parse(JSON.stringify(error))
  );
  instance[apiCallID] = addNew.messageId;
  runEngine.sendMessage("Unit Test", addNew);
};

const feature = loadFeature(
  "./__tests__/features/ContentManagement-scenario.web.feature"
);

defineFeature(feature, (test) => {
  beforeAll(() => {
    window.localStorage.setItem("authToken", "token");
    window.localStorage.setItem("role", Roles.TEACHER);
  })
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });

  test("ContentManagement component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("ContentManagement loading", () => {
      wrapper = shallow(<ContentManagement {...screenProps} />);
    });
    then("ContentManagement will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });

  test("TeacherContentManagement component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("TeacherContentManagement loading", () => {
      wrapper = shallow(
        <TeacherContentManagement {...teacherContentManagementPropsMock1} />
      );
      wrapper = shallow(
        <TeacherContentManagement {...teacherContentManagementPropsMock2} />
      );
      wrapper = shallow(
        <TeacherContentManagement {...teacherContentManagementPropsMock3} />
      );
      wrapper = shallow(
        <TeacherContentManagement {...teacherContentManagementPropsMock4} />
      );
      wrapper = shallow(
        <TeacherContentManagement {...teacherContentManagementPropsMock5} />
      );
      wrapper = shallow(
        <TeacherContentManagement {...teacherContentManagementPropsMock5} />
      );
      wrapper = shallow(
        <TeacherContentManagement {...teacherContentManagementPropsMock7} />
      );
      wrapper = shallow(
        <TeacherContentManagement {...teacherContentManagementPropsMock8} />
      );
      wrapper = shallow(
        <TeacherContentManagement {...teacherContentManagementPropsMock9} />
      );
      wrapper = shallow(
        <TeacherContentManagement {...teacherContentManagementPropsMock10} />
      );
      wrapper = shallow(
        <TeacherContentManagement {...teacherContentManagementPropsMock11} />
      );
      wrapper = shallow(
        <TeacherContentManagement {...teacherContentManagementPropsMock12} />
      );
      wrapper.setProps({ isLoading: true });
    });
    then("TeacherContentManagement will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("StudentList component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("StudentList loading", () => {
      wrapper = shallow(<StudentList {...studentListPropsMock} />);
    });
    then("StudentList will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("MyClasses component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("MyClasses loading", () => {
      wrapper = shallow(<MyClasses {...myClassesPropsMock} />);
    });
    then("MyClasses will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("ClassDetails component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("ClassDetails loading", () => {
      wrapper = shallow(<ClassDetails {...classDetailsPropsMock} />);
    });
    then("ClassDetails will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then('should call openReportModalFunc when Reports option is clicked', () => {
      const submitBtn: any = wrapper.find('[data-test-id="cardReports"]')
      const handleClick: any = submitBtn.prop("handleClick")
      handleClick({})
    });
    then('should call handleClick when Reports option is not clicked', () => {
      const submitBtn: any = wrapper.find('[data-test-id="cardStudents"]')
      const handleClick: any = submitBtn.prop("handleClick")
      handleClick({})
    });
  });
  test("AddEditStudent component", ({ given, when, then }) => {
    let wrapper: any;

    given("AddEditStudent loading", () => {
      wrapper = shallow(<AddEditStudent {...addEditStudentPropsMock} />);
    });
    then("AddEditStudent will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("AddEditStudent functions will execute with out errors", () => {
      const fullNameInput: any = wrapper.find(`[data-test-id="fullname"]`)
      const onChange: any = fullNameInput.prop("onChange")
      onChange({ target: { name: "fullName", value: "" } });
      onChange({ target: { name: "fullName", value: "John Doe" } });
      onChange({ target: { name: "password", value: "aaaa" } });

      const confirmPasswordInput: any = wrapper.find(`[data-test-id="password-confirmation"]`)
      const onChangeConfirmPassword: any = confirmPasswordInput.prop("onChange")
      onChangeConfirmPassword({ target: { name: "confirmPassword", value: "aaaa" } })
      onChangeConfirmPassword({ target: { name: "confirmPassword", value: "" } })

      const classInput: any = wrapper.find(`[data-test-id="class-input"]`)
      const onChangeClass: any = classInput.prop("onChange")
      onChangeClass("", [{ id: "1", name: "Maths" }])
      onChangeClass("", [])

      const successModal: any = wrapper.find(`[data-test-id="success-modal"]`)
      const handleCloseModal: any = successModal.prop("handleCloseModal")
      handleCloseModal()

      const submitBtn: any = wrapper.find(`[data-test-id="save-add-btn"]`)
      const handleClick: any = submitBtn.prop("handleClick")
      handleClick({})



      expect(wrapper).toBeTruthy();
    });
    then("AddEditStudent submit password change will execute with out errors", () => {
      const fullNameInput: any = wrapper.find(`[data-test-id="fullname"]`)
      const onChange: any = fullNameInput.prop("onChange")
      onChange({ target: { name: "currentPassword", value: "aaaa" } });
      onChange({ target: { name: "fieldPassword", value: "aaaa" } });
      onChange({ target: { name: "confirmPassword", value: "aaaa" } });
      const submitBtn: any = wrapper.find(`[data-test-id="save-add-btn"]`)
      const handleClick: any = submitBtn.prop("handleClick")
      handleClick({})
      expect(wrapper).toBeTruthy();
    });
    then("AddEditStudent cancel button will execute with out errors", () => {
      const cancelBtn: any = wrapper.find(`[data-test-id="cancel-btn"]`)
      const handleClick: any = cancelBtn.prop("handleClick")
      handleClick();

      expect(wrapper).toBeTruthy();
    });
    then("AddEditStudent show password button will execute with out errors", () => {
      wrapper = mount(<AddEditStudent {...addEditStudentPropsMock} />);
      const showPasswordBtn: any = wrapper.find(`[data-test-id="show-password"]`).at(0)
      const handleClickShowPassword: any = showPasswordBtn.prop("onClick")
      handleClickShowPassword();

      expect(wrapper).toBeTruthy();
    });
    then("AddEditStudent show current password button will execute with out errors", () => {
      wrapper = mount(<AddEditStudent {...addEditStudentPropsMock} />);
      const showCurrentPassword: any = wrapper.find(`[data-test-id="show-current-password"]`).at(0)
      const handleClickShowCurrentPassword: any = showCurrentPassword.prop("onClick")
      handleClickShowCurrentPassword();

      expect(wrapper).toBeTruthy();
    });
    then("AddEditStudent show confirm password button will execute with out errors", () => {
      wrapper = mount(<AddEditStudent {...addEditStudentPropsMock} />);
      const showConfirmPassword: any = wrapper.find(`[data-test-id="show-confirm-password"]`).at(0)
      const handleClickShowConfirmPassword: any = showConfirmPassword.prop("onClick")
      handleClickShowConfirmPassword();

      expect(wrapper).toBeTruthy();
    });
    then("AddEditStudent handleInputChange will execute with out errors", () => {
      wrapper = mount(<AddEditStudent {...addEditStudentPropsMock} />);

      const password: any = wrapper.find(`[data-test-id="fieldPassword"]`).at(0)
      const onChangePassword: any = password.prop("onChange")
      onChangePassword({ target: { name: "fieldPassword", value: "Testing@12345" } })

      const passwordConfirmation: any = wrapper.find(`[data-test-id="password-confirmation"]`).at(0)
      const onChangePasswordConfirmation: any = passwordConfirmation.prop("onChange")
      onChangePasswordConfirmation({ target: { name: "confirmPassword", value: "Testing@12345" } })


      const birthDate: any = wrapper.find(`[data-test-id="birthDate"]`).at(0)
      const handleDateChange: any = birthDate.prop("onChange")
      handleDateChange(new Date())

      const chip: any = wrapper.find(`[data-test-id="class-input-chip"]`).at(0)
      const handleDeleteOption: any = chip.prop("onDelete")
      handleDeleteOption({ id: "1", name: "physics" })

      expect(wrapper).toBeTruthy();
    });
    then("AddEditStudent handle password change", () => {
      jest.resetModules();
      wrapper = shallow(<AddEditStudent {...addEditStudentPropsMock2} />);

      const fieldPassword: any = wrapper.find(`[data-test-id="fieldPassword"]`)
      const handlePasswordChange: any = fieldPassword.prop("onChange")
      handlePasswordChange({ target: { name: "fieldPassword", value: "abc" } });

      // const submitBtn: any = wrapper.find(`[data-test-id="save-add-btn"]`)
      // const handleClick: any = submitBtn.prop("handleClick")
      // handleClick({})
      expect(wrapper).toBeTruthy();
    });
  });
  test("ViewDetailsModal component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("ViewDetailsModal loading", () => {
      wrapper = shallow(<ViewDetailsModal {...viewDetailsModalPropsModal} />);
    });
    then("ViewDetailsModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("StudentsTable component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("StudentsTable loading", () => {
      wrapper = shallow(<StudentsTable {...studentsTablePropsMock} />);
    });
    then("StudentsTable will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("StudentsTable functions are executed with out errors", () => {
      wrapper.find(`[data-test-id="action-icon"]`).at(0).simulate("click", { preventDefault: jest.fn() })

      const contentMenu: any = wrapper.find(`[data-test-id="context-menu"]`)

      const handleCloseContextMenu: any = contentMenu.prop("handleCloseContextMenu")
      handleCloseContextMenu({ preventDefault: jest.fn() });

      const handleCloseViewDetailsModal: any = contentMenu.prop("handleCloseViewDetailsModal")
      handleCloseViewDetailsModal();

      const handleOpenViewDetailsModal: any = contentMenu.prop("handleOpenViewDetailsModal")
      handleOpenViewDetailsModal("1");

      const handleOpenDeleteProfileModal: any = contentMenu.prop("handleOpenDeleteProfileModal")
      handleOpenDeleteProfileModal();

      const handleCloseDeleteProfileModal: any = contentMenu.prop("handleCloseDeleteProfileModal")
      handleCloseDeleteProfileModal({}, "1");

      const handleCloseReminderModal: any = contentMenu.prop("handleCloseReminderModal")
      handleCloseReminderModal();

      const handleOpenReminderModal: any = contentMenu.prop("handleOpenReminderModal")
      handleOpenReminderModal();

      const togglePasswordVisibility: any = contentMenu.prop("togglePasswordVisibility")
      togglePasswordVisibility("1");

      const actionIcon: any = wrapper.find(`[data-test-id="action-icon"]`).at(0)
      const handleOpenContextMenu: any = actionIcon.prop("onClick")
      handleOpenContextMenu({ preventDefault: jest.fn() }, "1", "John", "", ["Physics", "Maths"]);

      expect(wrapper).toBeTruthy();
    });
  });
  test("StudentContextMenu component", ({ given, when, then }) => {
    let wrapper: any;

    given("StudentContextMenu loading", () => {
      wrapper = shallow(
        <StudentContextMenu {...studentContextMenuPropsMock} />
      );
    });
    then("StudentContextMenu will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("StudentContextMenu menu items with ref being null are clicked", () => {
      wrapper = mount(
        <StudentContextMenu {...studentContextMenuPropsMock} />
      );
      const view: any = wrapper.find(`[data-test-id="view-details-menu-item"]`).at(0)
      const edit: any = wrapper.find(`[data-test-id="edit-profile-menu-item"]`).at(0)
      const deleteMenu: any = wrapper.find(`[data-test-id="delete-profile-menu-item"]`).at(0)
      const showPassword: any = wrapper.find(`[data-test-id="show-password-menu-item"]`).at(0)
      const sendReminder: any = wrapper.find(`[data-test-id="send-reminder-menu-item"]`).at(0)

      jest.mock('react', () => {
        const originalReact: any = jest.requireActual('react');
        return {
          ...originalReact,
          useRef: jest.fn(() => ({ current: { src: 'abc' } })),
        };
      });

      view.simulate("mouseEnter")
      view.simulate("mouseLeave")

      edit.simulate("mouseEnter")
      edit.simulate("mouseLeave")

      deleteMenu.simulate("mouseEnter")
      deleteMenu.simulate("mouseLeave")

      showPassword.simulate("mouseEnter")
      showPassword.simulate("mouseLeave")

      sendReminder.simulate("mouseEnter")
      sendReminder.simulate("mouseLeave")


      expect(wrapper).toBeTruthy();
    });
    then("StudentContextMenu menu items are clicked", () => {
      const view: any = wrapper.find(`[data-test-id="view-details-menu-item"]`).at(0)
      const edit: any = wrapper.find(`[data-test-id="edit-profile-menu-item"]`).at(0)
      const deleteMenu: any = wrapper.find(`[data-test-id="delete-profile-menu-item"]`).at(0)
      const showPassword: any = wrapper.find(`[data-test-id="show-password-menu-item"]`).at(0)
      const sendReminder: any = wrapper.find(`[data-test-id="send-reminder-menu-item"]`).at(0)
      view.simulate("click")
      edit.simulate("click")
      deleteMenu.simulate("click")
      showPassword.simulate("click")
      sendReminder.simulate("click")

      expect(wrapper).toBeTruthy();
    });

  });
  test("ReminderSuccess component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("ReminderSuccess loading", () => {
      wrapper = shallow(<ReminderSuccess {...reminderSuccessModalPropsMock} />);
    });
    then("ReminderSuccess will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("ReminderModal component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("ReminderModal loading", () => {
      wrapper = shallow(<ReminderModal {...reminderModalPropsMock} />);
    });
    then("ReminderModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("ReminderConfirmation component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("ReminderConfirmation loading", () => {
      wrapper = shallow(
        <ReminderConfirmation {...reminderConfirmationPropsMock} />
      );
    });
    then("ReminderConfirmation will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("DeleteSuccess component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("DeleteSuccess loading", () => {
      wrapper = shallow(<DeleteSuccess />);
    });
    then("DeleteSuccess will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("DeleteProfileModal component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("DeleteProfileModal loading", () => {
      wrapper = shallow(
        <DeleteProfileModal {...deleteProfileModalPropsMock} />
      );
    });
    then("DeleteProfileModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("DeleteConfirmation component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("DeleteConfirmation loading", () => {
      wrapper = shallow(
        <DeleteConfirmation {...deleteConfirmationPropsMock} />
      );
    });
    then("DeleteConfirmation will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("CreateStudentSuccessModal component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("CreateStudentSuccessModal loading", () => {
      wrapper = shallow(
        <CreateStudentSuccessModal {...createStudentSuccessModalPropsMock} />
      );
    });
    then("CreateStudentSuccessModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("CreateClassModal component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("CreateClassModal loading", () => {
      wrapper = shallow(<CreateClassModal {...createClassModalPropsMock} />);
    });
    then("CreateClassModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("CreateClassModal functions will load with out errors", () => {
      const classNameInput: any = wrapper.find(`[data-test-id="class-name"]`)
      const onChange: any = classNameInput.prop("onChange")
      onChange({ target: { name: "className", value: "Maths" } });
      onChange({ target: { name: "className", value: "" } });
      const selectImageBtn: any = wrapper.find(`[data-test-id="file-select"]`)
      const handleSelectImage: any = selectImageBtn.prop("onClick")
      handleSelectImage()

      const submitBtn: any = wrapper.find(`[data-test-id="submit-btn"]`)
      const handleSubmit: any = submitBtn.prop("handleClick")
      handleSubmit()
      expect(wrapper).toBeTruthy();
    });
  });
  test("ContentManagementController component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: ContentManagementController;
    let message: Message;
    given("ContentManagementController loading", () => {
      wrapper = shallow(<ContentManagement {...screenProps} />);
      instance = wrapper.instance() as ContentManagementController;
    });
    then("getClassList will execute without error", () => {
      instance.getClassList();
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
        getClassListResponseMock
      );
      instance.getClassListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      const classState: any = wrapper.state("myClassesState");
      // expect(classState.classList).toEqual(getClassListMock);
    });
    then("getClassList will return no data", () => {
      instance.getClassList();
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
        { data: [] }
      );
      instance.getClassListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      const classState: any = wrapper.state("myClassesState");
      expect(classState.classList).toEqual([]);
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
      const classState: any = wrapper.state("myClassesState");
      expect(classState.formClassList).toEqual(getFormClassListMock);
    });
    then("getStudentListByClass will execute without error", () => {
      instance.getStudentListByClass();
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
        getStudentListByClassResponseMock
      );
      instance.getStudentListByClassApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      const classState: any = wrapper.state("myClassesState");
      expect(classState.studentList[0]).toEqual(getStudentListByClassMock[0]);
    });
    then("getStudentListByClass will execute with error", () => {
      instance.getStudentListByClass();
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
        { message: "not found" }
      );
      instance.getStudentListByClassApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("pageLimitStudent")).toEqual(0);
    });
    then("createStudent will execute without error", () => {
      instance.createStudent(createOrUpdateStudentInputMock);
      instance.getStudentListByClass = jest.fn();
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
      instance.createStudentApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(instance.getStudentListByClass).toHaveBeenCalled();
    });
    then("createStudent will execute with error", () => {
      instance.setCreateUpdateStudentModal = jest.fn();
      instance.createStudent(createOrUpdateStudentInputMock);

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
        { errors: { email: "The email has already been taken" } }
      );
      instance.createStudentApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      let requestErrorMsg = new Message(getName(MessageEnum.RestAPIResponceMessage));
      requestErrorMsg.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        requestErrorMsg.messageId
      );
      requestErrorMsg.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
        { error: "Request size exceeds the 2 GB limit."}
      );
      instance.createStudentApiCallId = requestErrorMsg.messageId;
      runEngine.sendMessage("quiz deliver", requestErrorMsg);

      expect(instance.setCreateUpdateStudentModal).toHaveBeenCalled();
    });
    then("createClass will execute without error", () => {
      instance.createClass(createClassInputMock);
      instance.getClassList = jest.fn();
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
      instance.apiCreateClassCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(instance.getClassList).toHaveBeenCalled();
    });
    then("createClass will execute with error", () => {
      instance.createClass(createClassInputMock);
      instance.getClassList = jest.fn();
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
        { errors: [{ error: "Not Found" }] }
      );
      instance.apiCreateClassCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);



      const createClasRequest = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      createClasRequest.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        createClasRequest.messageId
      );
      createClasRequest.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          error: 'Request size exceeds the 2 GB limit.',
        }
      );
      instance.apiCreateClassCallId = createClasRequest.messageId;
      runEngine.sendMessage("Unit Test", createClasRequest);


      expect(wrapper).toBeTruthy();
    });
    then("updateStudent will execute without error", () => {
      instance.updateStudent(createOrUpdateStudentInputMock);
      instance.getStudentListByClass = jest.fn();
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
      instance.updateStudentApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(instance.getStudentListByClass).toHaveBeenCalled();
    });
    then("viewStudent will execute without error", () => {
      instance.viewStudent("1");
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
        viewStudentResponseMock
      );
      instance.getStudentApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      const classState: any = wrapper.state("myClassesState");
      expect(classState.selectedStudent).toEqual(viewStudentMock);
    });
    then("deleteStudent will execute without error", () => {
      instance.deleteStudent("1");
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
        { id: "1" }
      );
      instance.deleteStudentApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("isDeleteSuccess")).toEqual(true);
    });
    then("sendReminder will execute without error", () => {
      instance.sendReminder("1");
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
        { data: "1" }
      );
      instance.sendReminderApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("isReminderSuccess")).toEqual(true);
    });
    then("reminderCleanup will execute without error", () => {
      instance.reminderCleanup();
      expect(wrapper.state("isReminderSuccess")).toEqual(false);
    });
    then("deleteCleanup will execute without error", () => {
      instance.setState({ isDeleteSuccess: true });
      instance.deleteCleanup("1");
      expect(wrapper.state("isDeleteSuccess")).toEqual(false);
    });
    then("showClassDetailView will execute without error", () => {
      instance.showClassDetailView({}, locationData);
      const classState: any = wrapper.state("myClassesState");
      expect(classState.selectedClass).toEqual(locationData.id);
    });
    then("showStudentListView with students will execute without error", () => {
      instance.setState((prevState) => ({
        myClassesState: {
          ...prevState.myClassesState,
          selectedView: MY_CLASSES_VIEWS.STUDENT_LIST,
        },
      }));
      instance.showStudentListView(locationDataStudents);
      const classState: any = wrapper.state("myClassesState");
      expect(classState.selectedView).toEqual(MY_CLASSES_VIEWS.STUDENT_LIST);
    });
    then("showStudentListView will execute without error", () => {
      instance.setState((prevState) => ({
        myClassesState: {
          ...prevState.myClassesState,
          selectedView: MY_CLASSES_VIEWS.STUDENT_LIST,
        },
      }));
      instance.showStudentListView(locationData);
      const classState: any = wrapper.state("myClassesState");
      expect(classState.selectedView).toEqual(MY_CLASSES_VIEWS.STUDENT_LIST);
    });
    then("showAddStudentView with edit config will execute without error", () => {
        instance.showAddStudentView("EDIT", "1");
        const classState: any = wrapper.state("myClassesState");
        expect(classState.selectedView).toEqual("ADD_STUDENT");
      }
    );
    then("showAddStudentView with add config will execute without error", () => {
        instance.showAddStudentView("ADD", "1");
        const classState: any = wrapper.state("myClassesState");
        expect(classState.studentDetails).toEqual({});
      }
    );
    then("updateBreadcrumb will execute without error", () => {
      instance.locations = [];
      instance.updateBreadcrumb(locationData);
      expect(instance.locations.length).toEqual(1);
    });
    then("redirect to class details will execute without error", () => {
      instance.locations = [
        { breadcrumbDisplayName: 'Location 1', renderView: 'SOME_OTHER_VIEW' },
        { breadcrumbDisplayName: 'Location 2', renderView: 'ANOTHER_VIEW' },
        { breadcrumbDisplayName: 'Location 3', renderView: 'CLASS_DETAILS' },
      ];

      instance.setState((prevState) => ({
        myClassesState: {
          ...prevState.myClassesState,
          selectedView: "",
        },
      }));
      instance.redirect(MY_CLASSES_VIEWS.CLASS_DETAILS);
      expect(instance.state.myClassesState.selectedView).toEqual(MY_CLASSES_VIEWS.CLASS_DETAILS);
      expect(instance.state.destination).toEqual('Location 2');
      expect(instance.locations.length).toEqual(1);
      instance.locations.push({ breadcrumbDisplayName: 'Location 3', renderView: 'class details' });
      instance.redirect(MY_CLASSES_VIEWS.CLASS_DETAILS);
      expect(instance.locations.length).toEqual(1);
    });
    then("redirect to my classes will execute without error", () => {
      instance.setState((prevState) => ({
        myClassesState: {
          ...prevState.myClassesState,
          selectedView: "",
        },
      }));
      instance.redirect(MY_CLASSES_VIEWS.MY_CLASSES);
      const classState: any = wrapper.state("myClassesState");
      expect(classState.selectedView).toEqual(MY_CLASSES_VIEWS.MY_CLASSES);
    });
    then("redirect to class library will execute without error", () => {
      instance.locations = [
        { breadcrumbDisplayName: 'First Location' },
        { breadcrumbDisplayName: 'Second Location' },
      ];
      instance.setState((prevState) => ({
        myClassesState: {
          ...prevState.myClassesState,
          selectedView: "",
        },
      }));
      instance.redirect(MY_CLASSES_VIEWS.CLASS_LIBRARY);
      const classState: any = wrapper.state("myClassesState");
      expect(classState.selectedView).toEqual(MY_CLASSES_VIEWS.CLASS_LIBRARY);
      expect(instance.state.destination).toEqual('Second Location');
      expect(instance.locations.length).toEqual(1);
    });
    then("redirect to assignments will execute without error", () => {
      instance.locations = [
        { breadcrumbDisplayName: 'First Location' },
        { breadcrumbDisplayName: 'Second Location' },
      ];
      instance.setState((prevState) => ({
        myClassesState: {
          ...prevState.myClassesState,
          selectedView: MY_CLASSES_VIEWS.ASSIGNMENTS,
        },
      }));
      instance.showStudentListView(locationDataAssignments);

      instance.redirect(MY_CLASSES_VIEWS.ASSIGNMENTS);
      const classState: any = wrapper.state("myClassesState");
      expect(classState.selectedView).toEqual(MY_CLASSES_VIEWS.ASSIGNMENTS);
      expect(instance.state.destination).toEqual('Second Location');
    });
    then("handleSearchClassName execute without error", () => {
      instance.handleSearchClassName("string", {})
      instance.redirect(MY_CLASSES_VIEWS.MY_CLASSES);
      const classState: any = wrapper.state("myClassesState");
      expect(classState.searchInputClassName).toEqual("string");
    });
    then("handlePageChangeClassList execute without error", () => {
      instance.handlePageChangeClassList({}, 2)
      expect(wrapper.state("pageNo")).toEqual(2);
    });
    then("getStudentClasslistData will execute without error with emplty data", () => {
      instance.getStudentClasslistData();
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
        mockResponseStudentClassData
      );

      instance.studentClassListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      const classState: any = wrapper.state("myClassesState");
      expect(classState.classList).toEqual([]);
    });
    then("getStudentClasslistData will execute without error", () => {
      instance.getStudentClasslistData();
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
        mockResponseStudentClassData
      );
      instance.studentClassListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      const classState: any = wrapper.state("studentClassList");
      expect(classState).toEqual(mockResponseStudentClassData.data);
    });
    then("getStudentClasslistData will return no data", () => {
      instance.getStudentClasslistData();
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
        { message: "No data found" }
      );
      instance.getClassListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      const classState: any = wrapper.state("myClassesState");
      expect(classState.classList).toEqual([]);
    });
    then("handleSearchLessonName execute without error", () => {
      instance.handleSearchLessonName("string", {})
      instance.redirect(MY_CLASSES_VIEWS.MY_CLASSES);
      const classState: any = wrapper.state("myClassesState");
      expect(classState.searchInputClassName).toEqual("string");
    });
    then("handlePageChangeStudent execute without error", () => {
      instance.handlePageChangeStudent({}, 2)
      expect(wrapper.state("pageNoStudent")).toEqual(2);
    });
    then("componentDidMount getParam should give myclasses", () => {
      instance.props.navigation.getParam = jest.fn(() => 'myclasses')
      instance.componentDidMount()
      expect(instance.props.navigation.getParam).toHaveBeenCalled();

    });
    then("componentDidMount getParam should not give myclasses", () => {
      instance.props.navigation.getParam = jest.fn(() => 'mydata')
      instance.componentDidMount()
      expect(instance.props.navigation.getParam).toHaveBeenCalled();
    });
    then("handleSearchStudent execute without error", () => {
      instance.handleSearchStudent("text", {})
      expect(wrapper.state("searchInputStudentName")).toEqual("text");
    })
    then("redirect to lesson liveStreaming", () => {
      instance.props.navigation.navigate = jest.fn(() => 'LiveStreaming')
      instance.redirectToLiveLessonStreamView({}, { id: "1" })
    });
    then("redirect to report will execute without error", () => {
      instance.locations = [
        { breadcrumbDisplayName: 'First Location' },
        { breadcrumbDisplayName: 'Second Location' },
      ];
      instance.setState((prevState) => ({
        myClassesState: {
          ...prevState.myClassesState,
          selectedView: "",
        },
      }));
      instance.redirect(MY_CLASSES_VIEWS.REPORT);
      const classState: any = wrapper.state("myClassesState");
      expect(classState.selectedView).toEqual(MY_CLASSES_VIEWS.REPORT);
      expect(instance.state.destination).toEqual('Second Location');
      expect(instance.locations.length).toEqual(1);
    });
    then("redirect to summary report will execute without error", () => {
      instance.locations = [
        { breadcrumbDisplayName: 'First Location' },
        { breadcrumbDisplayName: 'Second Location' },
      ];
      instance.setState((prevState) => ({
        myClassesState: {
          ...prevState.myClassesState,
          selectedView: "",
        },
      }));
      instance.redirect(REPORT_OPTIONS.SUMMARTY_REPORT);
      const classState: any = wrapper.state("myClassesState");
      expect(instance.state.destination).toEqual('Second Location');
    });
    then("redirect to detail report will execute without error", () => {
      instance.locations = [
        { breadcrumbDisplayName: 'First Location' },
        { breadcrumbDisplayName: 'Second Location' },
      ];
      instance.setState((prevState) => ({
        myClassesState: {
          ...prevState.myClassesState,
          selectedView: "",
        },
      }));
      instance.redirect(REPORT_OPTIONS.DETAILED_REPORT);
      const classState: any = wrapper.state("myClassesState");
      expect(instance.state.destination).toEqual('Second Location');
    });
    then("showStudentListView with report will execute without error", () => {
      instance.setState((prevState) => ({
        myClassesState: {
          ...prevState.myClassesState,
          selectedView: MY_CLASSES_VIEWS.REPORT,
        },
      }));
      instance.showStudentListView(locationDataReport);
      const classState: any = wrapper.state("myClassesState");
      expect(classState.selectedView).toEqual(MY_CLASSES_VIEWS.REPORT);
    });
    then("getAssignmentListByClass will execute without error", () => {
      window.localStorage.setItem("authToken", "token");
      MockApiCall(instance, getAssignmentListResponseMock, {}, "getAssignmentListByClassApiCallId");
    });
    then("getAssignmentListByClass will execute with error", () => {
      window.localStorage.setItem("authToken", "token");
      MockApiCall(instance, { errors: "Assignments not found" }, {}, "getAssignmentListByClassApiCallId");
    });
    then("getAssignmentListByClass will execute with message", () => {
      window.localStorage.setItem("authToken", "token");
      MockApiCall(instance, { message: "not found" }, {}, "getAssignmentListByClassApiCallId");
    });
    then("handleSearchAssignmentName execute without error", () => {
      instance.handleSearchAssignmentName("string", {});
    });
    then("handlePageAssignmentList execute without error", () => {
      instance.handlePageAssignmentList({}, 1);
    });
    then("redirect to Student Library - Class - Lessons", () => {
      instance.handleParamsNavigation("StudentLibraryPractice", { id:"126", type:"Lessons" })
    });
    then("redirect to Student Library - Class - Assignments", () => {
      instance.handleParamsNavigation("StudentLibraryPractice", { id:"126", type:"Assignments" })
    });
    then("redirect to Teacher Library - Class - Assignments", () => {
      instance.handleParamsNavigation("TeacherLibraryPractice", { id:"126", type:"Assignments" })
    });
  });
  test("ClassLibrary component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let wrapper2: ShallowWrapper;
    let wrapper3: ShallowWrapper
    let wrapper4: ShallowWrapper;
    let instance: ContentManagementController
    let instance2: ContentManagement
    const requestMessage = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );

    let response = requestMessage.getData(
      getName(MessageEnum.RestAPIResponceSuccessMessage)
    );
    let error = requestMessage.getData(
      getName(MessageEnum.RestAPIResponceErrorMessage)
    );

    const screenPropsTeacher2 = (myState: ContentManagementController) => ({
      myClassesState: myState.state.myClassesState,
      handlePageChangeClassList: myState.handlePageChangeClassList,
      handleSearchClassName: myState.handleSearchClassName,
      showClassDetailView: myState.showClassDetailView,
      createClass: myState.createClass,
      destination: myState.state.destination,
      locations: myState.locations,
      showStudentListView: myState.showStudentListView,
      showAddStudentView: myState.showAddStudentView,
      showLessonListView: myState.showLessonListView,
      redirect: myState.redirect,
      createStudent: myState.createStudent,
      updateStudent: myState.updateStudent,
      viewStudent: myState.viewStudent,
      deleteStudent: myState.deleteStudent,
      isDeleteSuccess: myState.state.isDeleteSuccess,
      deleteCleanup: myState.deleteCleanup,
      sendReminder: myState.sendReminder,
      pageNo: myState.state.pageNo,
      reminderCleanup: myState.reminderCleanup,
      isReminderSuccess: myState.state.isReminderSuccess,
      isLoading: myState.state.isLoading,
      pageLimit: myState.state.pageLimit,
      pageNoStudent: myState.state.pageNoStudent,
      pageLimitStudent: myState.state.pageLimitStudent,
      pageNoLesson: myState.state.pageNoLesson,
      pageLimitLesson: myState.state.pageLimitLesson,
      handleSearchLessonName: myState.handleSearchLessonName,
      pageNoAssignment: myState.state.pageNoAssignment,
      pageLimitAssignment: myState.state.pageLimitAssignment,
      handlePageAssignmentList: myState.handlePageAssignmentList,
      handleSearchAssignmentName: myState.handleSearchAssignmentName,
      pageNoQuiz: myState.state.pageNoQuiz,
      pageLimitQuiz: myState.state.pageLimitQuiz,
      handlePageQuizList: myState.handlePageQuizList,
      handleSearchQuizName: myState.handleSearchQuizName,
    })
    given("ClassLibrary loading", () => {
      wrapper = shallow(<ClassLibrary {...classLibraryPropsMock} />);
      wrapper2 = shallow(<ContentManagement navigation={''} id="" />)
      wrapper3 = shallow(<GenericStaticCard handleClick={() => handleClick("Lessons", "test", teacherContentManagementPropsMock6.showLessonListView.bind(this, { destination: "Lessons" }))} />)
      wrapper4 = shallow(
        <TeacherContentManagement {...teacherContentManagementPropsMock6} />
      );

      expect(wrapper.exists()).toBeTruthy();
      expect(wrapper2.exists()).toBeTruthy();
      expect(wrapper4.exists()).toBeTruthy();
      expect(wrapper3.exists()).toBeTruthy();
      expect(wrapper4.exists()).toBeTruthy();
    });
    when("ClassLibrary will load with out errors", () => {
      instance = wrapper.instance() as ContentManagementController
      instance2 = wrapper2.instance() as ContentManagement

      expect(wrapper.exists()).toBeTruthy();
      expect(wrapper2.exists()).toBeTruthy();
      expect(wrapper3.exists()).toBeTruthy();
      expect(wrapper4.exists()).toBeTruthy();
    });

    then("ClassLibrary API Call will load with out errors", () => {
      instance2.setState({ role: 'Teacher' })
      instance2.renderViewBasedOnRole("Teacher")
      expect(teacherContentManagementPropsMock6.myClassesState.selectedView).toEqual("Class Library");
      renderSwitch("Lessons", screenPropsTeacher2(instance2))

      handleClick("Lessons", "test", teacherContentManagementPropsMock6.showLessonListView.bind(this, { destination: 'Lessons' }))

      handleClick("Assignments", "test", teacherContentManagementPropsMock6.showLessonListView.bind(this, { destination: 'Assignments' }))
      const handleClickId = wrapper3.findWhere((node) => (node.prop("data-testid") === 'handleClick'))
      expect(handleClickId.exists()).toBeTruthy();
      handleClickId.simulate("click");

      instance2.showLessonListView({ destination: 'Lessons' });
      instance2.getLessonListByClass()

      instance2.showLessonListView({ destination: 'Assignments' });

      if (instance2.getLessonListByClassApiCallId) {
        instance2.getLessonListByClassApiCallId = requestMessage.messageId;
        instance2.handleGetLessonListByClassResponse(instance2.getLessonListByClassApiCallId, { message: 'test', data: getLessonListListByClassResponseMock.data, errors: 'Lessons not found' }, error)

        instance2.handleGetLessonListByClassResponse(instance2.getLessonListByClassApiCallId, { data: getLessonListListByClassResponseMock.data, meta: getLessonListListByClassResponseMock.meta }, error)

        instance2.handleGetLessonListByClassResponse(instance2.getLessonListByClassApiCallId, { errors: 'Lessons not found' }, error)
      }
      requestMessage.addData(
        getName(MessageEnum.RestAPIRequestMethodMessage),
        "GET"
      );
      runEngine.sendMessage(requestMessage.id, requestMessage);

    });
    then("handlePageChangeLessonList execute without error", () => {
      instance2.handlePageLessonList({}, 2)
      expect(wrapper2.state("pageNoLesson")).toEqual(2);
    });
  });
  test("LessonList component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: ContentManagementController

    given("LessonList loading", () => {
      wrapper = shallow(<LessonList {...lessonListPropsMock} />);
      expect(wrapper.exists()).toBeTruthy();
    });
    when("LessionList Made Instance", () => {
      instance = wrapper.instance() as ContentManagementController
      expect(wrapper.exists()).toBeTruthy();
    })
    then("LessonList will load with out errors", () => {

    });
  });
  test("LessonTable component", ({ given, then }) => {
    let wrapper: ShallowWrapper;

    given("LessonTable loading", () => {
      wrapper = shallow(<LessonTable {...lessonTablePropsMock} />);
    });
    then("LessonTable will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("copy code will load with out errors", () => {
      const writeText = jest.fn()

      Object.assign(navigator, {
        clipboard: {
          writeText,
        },
      });
      wrapper.find(`[data-test-id="copy-code"]`).at(0).simulate("click")
      expect(navigator.clipboard.writeText).toBeTruthy();
    });
    then("redirectToLiveLesson will load with out errors", () => {
      const handle = wrapper.find(`[data-test-id="handleClick"]`).at(0)
      handle.simulate('click');
    });
  });
  test("SummeryReportList component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("SummeryReportList loading", () => {
      wrapper = shallow(<SummeryReportList {...classDetailsPropsMock} />);
    });
    then("SummeryReportList will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("ReportList component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("ReportList loading", () => {
      wrapper = shallow(<ReportList {...classDetailsPropsMock} />);
    });
    then("ReportList will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("ContentManagement Controller component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let instance: ContentManagementController;
    let message: Message;
    given("ContentManagement Controller loading", () => {
      wrapper = shallow(<ContentManagement {...screenProps} />);
      instance = wrapper.instance() as ContentManagementController;
    });
    then("openReportModal function is called", () => {
      instance.openReportModal();
      instance.setState({ openReportModal: true });
    });
    then("closeReportModal function is called", () => {
      instance.closeReportModal();
      instance.setState({ openReportModal: false });
    });
    then("showReportView will execute without error", () => {
      instance.setState((prevState) => ({
        myClassesState: {
          ...prevState.myClassesState,
          selectedView: MY_CLASSES_VIEWS.REPORT,
        },
      }));
      instance.showReportView({}, locationDataReport);
      const classState: any = wrapper.state("myClassesState");
      expect(classState.selectedView).toEqual(MY_CLASSES_VIEWS.REPORT);
    });
    then("showSummaryReportListView will execute without error", () => {
      instance.showSummaryReportListView({}, JSON.stringify(locationDataSummmaryReport));
    });
  });
  test("DetailReportList component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("DetailReportList loading", () => {
      wrapper = shallow(<DetailReportList {...classDetailsPropsMock} />);
    });
    then("DetailReportList will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });

  test("User navigates to deliver lesson", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;

    given("I am a User attempting to lession deliver", () => {
      wrapper = mount(
        <BrowserRouter>
          <ContentManagement  {...screenProps} />
        </BrowserRouter>
      );
    });
    when("I have seen lesson deliver screen", () => {
      instance = wrapper.find("ContentManagement").instance();
    })
    then("Check lesson fetched", async () => {
      const classListApi = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      classListApi.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        classListApi.messageId
      );

      classListApi.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          errors: "No classes found"
        }
      );
      instance.getClassListApiCallId = classListApi.messageId;
      await act(() => {
        runEngine.sendMessage("Unit Test", classListApi);
        wrapper.update()
      })

      classListApi.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        getClassListResponseMock
      );
      instance.getClassListApiCallId = classListApi.messageId;
      await act(() => {
        runEngine.sendMessage("Unit Test", classListApi);
        wrapper.update()
      })
      wrapper.update()

    })
    then("Check deliver lesson", async () => {

      const classBox = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "class-1"
      ).at(0);
      classBox.simulate("click");
      wrapper.update()

      const classLibraryBox = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "cardClass Library"
      ).at(0);
      classLibraryBox.simulate("click");
      wrapper.update()

      const LessonsCard = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "libcard-Lessons"
      ).at(0);
      LessonsCard.simulate("click");
      wrapper.update()

      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { data: getLessonListListByClassResponseMock.data, meta: getLessonListListByClassResponseMock.meta }
      );
      instance.getLessonListByClassApiCallId = receivedReqApiMessage.messageId;
      await act(async () => {
        runEngine.sendMessage("Unit Test", receivedReqApiMessage);
        wrapper.update()
      })
      wrapper.update();
      const deliverlesson = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "handleClick"
      ).at(0);
      deliverlesson.simulate("click");
      let deliverLesson = new Message(getName(MessageEnum.RestAPIResponceMessage));
      deliverLesson.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        deliverLesson.messageId
      );
      deliverLesson.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          "data": {
            "id": "737",
            "type": "lesson",
            "attributes": {
              "lesson_name": "test drag lesson",
              "lesson_objective": "",
              "account_id": 475,
              "teacher_classes_id": 115,
              "start_time": null,
              "end_time": null,
              "start_date": "",
              "end_date": "",
              "lesson_code": "lesson793563",
              "lesson_status": "pending",
              "status": "Incomplete",
              "add_text": {},
              "live_lesson": true,
              "created_at": "2024-04-16T10:31:55.469Z",
              "updated_at": "2024-04-17T09:23:41.564Z",
              "lesson_attachment": null,
              "total_stages": 1,
              "lesson_markup_tools": {
                "data": [
                  {
                    "id": "2646",
                    "type": "lesson_markup_tool",
                    "attributes": {
                      "lesson_stage_id": 2655,
                      "lessons_id": 737,
                      "stage_number": "1A",
                      "title": "test sub",
                      "question": null,
                      "videos_url": [],
                      "description": "",
                      "countdown_timer": null,
                      "lesson_stage_name": "open_ended_question",
                      "pairs": [],
                      "questions": [],
                      "background_image": null,
                      "images": null,
                      "videos": null,
                      "created_at": "2024-04-16T10:32:27.436Z",
                      "updated_at": "2024-04-16T10:32:37.103Z"
                    }
                  }
                ]
              },
              "images": null
            }
          }
        });
      instance.deliverLessonApiId = deliverLesson.messageId;
      runEngine.sendMessage("lesson delive", deliverLesson);
      wrapper.update();
    });

  })
  test("User navigates to deliver quiz", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;

    given("I am a User attempting to quiz deliver", () => {
      wrapper = mount(
        <BrowserRouter>
          <ContentManagement  {...screenProps} />
        </BrowserRouter>
      );
    });
    when("I have seen quiz deliver screen", () => {
      instance = wrapper.find("ContentManagement").instance();
    })
    then("Check lesson fetched", async () => {
      const classListApi = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      classListApi.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        classListApi.messageId
      );

      classListApi.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          errors: "No classes found"
        }
      );
      instance.getClassListApiCallId = classListApi.messageId;
      await act(() => {
        runEngine.sendMessage("Unit Test", classListApi);
        wrapper.update()
      })

      classListApi.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        getClassListResponseMock
      );
      instance.getClassListApiCallId = classListApi.messageId;
      await act(() => {
        runEngine.sendMessage("Unit Test", classListApi);
        wrapper.update()
      })
      wrapper.update()

    })
    then("Check deliver quiz", async () => {

      const classBox = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "class-1"
      ).at(0);
      classBox.simulate("click");
      wrapper.update()

      const classLibraryBox = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "cardClass Library"
      ).at(0);
      classLibraryBox.simulate("click");
      wrapper.update()

      const LessonsCard = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "libcard-Quizzes"
      ).at(0);
      LessonsCard.simulate("click");
      wrapper.update()

      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          message: "Error occurred"
        }
      );
      instance.getQuizListByClassApiCallId = receivedReqApiMessage.messageId;
      await act(async () => {
        runEngine.sendMessage("Unit Test", receivedReqApiMessage);
        wrapper.update()
      })
      wrapper.update();

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          errors: "Quizes list not found"
        }
      );
      instance.getQuizListByClassApiCallId = receivedReqApiMessage.messageId;
      await act(async () => {
        runEngine.sendMessage("Unit Test", receivedReqApiMessage);
        wrapper.update()
      })
      wrapper.update();

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          "data": [
            {
              "id": "435",
              "type": "quizzes",
              "attributes": {
                "teacher_classes_id": 120,
                "quiz_name": "Test quiz",
                "start_date": "",
                "end_date": "",
                "start_time": null,
                "end_time": null,
                "quiz_code": null,
                "live_quiz": false,
                "details": "",
                "quiz_status": "pending",
                "status": "incomplete",
                "add_to_calendar": false,
                "shared": false,
                "shared_library_name": null,
                "shared_library_type": null,
                "downloaded": false,
                "created_at": "2024-05-30T21:04:02.289Z",
                "updated_at": "2024-05-30T21:04:02.289Z",
                "due_date": 0,
                "quiz_attachment": null,
                "class_name": "test",
                "total_stage": 0,
                "size": 0,
                "object_type": "quiz"
              }
            },
            {
              "id": "429",
              "type": "quizzes",
              "attributes": {
                "teacher_classes_id": 120,
                "quiz_name": "tests",
                "start_date": "",
                "end_date": "",
                "start_time": null,
                "end_time": null,
                "quiz_code": null,
                "live_quiz": false,
                "details": "a",
                "quiz_status": "pending",
                "status": "incomplete",
                "add_to_calendar": false,
                "shared": false,
                "shared_library_name": null,
                "shared_library_type": null,
                "downloaded": false,
                "created_at": "2024-05-30T07:31:02.591Z",
                "updated_at": "2024-05-30T07:31:02.591Z",
                "due_date": 0,
                "quiz_attachment": null,
                "class_name": "test",
                "total_stage": 0,
                "size": 0,
                "object_type": "quiz"
              }
            },
            {
              "id": "241",
              "type": "quizzes",
              "attributes": {
                "teacher_classes_id": 120,
                "quiz_name": "test quiz",
                "start_date": "",
                "end_date": "",
                "start_time": null,
                "end_time": null,
                "quiz_code": null,
                "live_quiz": false,
                "details": "",
                "quiz_status": "pending",
                "status": "incomplete",
                "add_to_calendar": false,
                "shared": false,
                "shared_library_name": null,
                "shared_library_type": null,
                "downloaded": false,
                "created_at": "2024-05-25T06:49:04.984Z",
                "updated_at": "2024-05-25T06:49:04.984Z",
                "due_date": 0,
                "quiz_attachment": null,
                "class_name": "test",
                "total_stage": 0,
                "size": 0,
                "object_type": "quiz"
              }
            }
          ],
          "meta": {
            "current_page": 1,
            "total_page": 1,
            "next_page": null,
            "privacy_page": null,
            "per_page_count": "10"
          }
        }
      );
      instance.getQuizListByClassApiCallId = receivedReqApiMessage.messageId;
      await act(async () => {
        runEngine.sendMessage("Unit Test", receivedReqApiMessage);
        wrapper.update()
      })
      wrapper.update();
      const writeText = jest.fn()
      Object.assign(navigator, {
        clipboard: {
          writeText,
        },
      });
      const copeCode = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "copy-code"
      ).at(0);
      copeCode.simulate("click");
      wrapper.update();

      const deliverQuiz = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "handleClickQuiz"
      ).at(0);
      deliverQuiz.simulate("click");
      let deliverQuizApi = new Message(getName(MessageEnum.RestAPIResponceMessage));
      deliverQuizApi.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        deliverQuizApi.messageId
      );
      deliverQuizApi.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
        { "data": { "id": "451", "type": "quizzes", "attributes": { "teacher_classes_id": 159, "quiz_name": "Quiz NEw", "start_date": "31/05/2024", "end_date": "31/05/2024", "start_time": null, "end_time": null, "quiz_code": "quiz94181729", "live_quiz": true, "details": "", "quiz_status": "pending", "status": "incomplete", "add_to_calendar": false, "shared": false, "shared_library_name": null, "shared_library_type": null, "downloaded": false, "created_at": "2024-05-31T16:52:09.328Z", "updated_at": "2024-05-31T16:53:27.257Z", "due_date": 0, "quiz_attachment": null, "class_name": "New Class", "total_stage": 1, "size": 0.0, "object_type": "quiz" } } });
      instance.deliverQuizApiId = deliverQuizApi.messageId;
      runEngine.sendMessage("quiz deliver", deliverQuizApi);

      let requestErrorMsg = new Message(getName(MessageEnum.RestAPIResponceMessage));
      requestErrorMsg.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        requestErrorMsg.messageId
      );
      requestErrorMsg.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
        { error: "Request size exceeds the 2 GB limit."}
      );
      instance.deliverQuizApiId = requestErrorMsg.messageId;
      runEngine.sendMessage("quiz deliver", requestErrorMsg);

      wrapper.update();
    });


  })

  test("User navigates to create Class", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;

    given("I am a User attempting to create class", () => {
      wrapper = mount(
        <BrowserRouter>
          <ContentManagement  {...screenProps} />
        </BrowserRouter>
      );
    });
    when("I have seen create class screen", () => {
      instance = wrapper.find("ContentManagement").instance();
    })
    then("Check class fetched", async () => {
      const classListApi = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      classListApi.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        classListApi.messageId
      );

      classListApi.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        getClassListResponseMock
      );
      instance.getClassListApiCallId = classListApi.messageId;
      await act(() => {
        runEngine.sendMessage("Unit Test", classListApi);
        wrapper.update()
      })
      wrapper.update()

    })
    then("Check creating class", async () => {

      const classBox = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "createClassBtn-Create Class"
      ).at(0);
      classBox.simulate("click");
      wrapper.update()

      let submitClass = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "submit-btn"
      ).at(0);
      submitClass.simulate("click");
      wrapper.update()

      const className = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "class-name"
      ).at(0);
      await act(() => {
        className.props().onChange({ target: { value: 'Test Class', name: 'className' } });
      });

      wrapper.update()

      const start_date = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "startDatePicker"
      ).at(0);
      await act(() => {
        start_date.props().onChange(new Date(2024, 6, 15));
      });
      wrapper.update()

      let end_date = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "endDatePicker"
      ).at(0);
      await act(() => {
        end_date.props().onChange(new Date(2024, 6, 3));
      });
      wrapper.update()


      submitClass = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "submit-btn"
      ).at(0);
      submitClass.simulate("click");
      wrapper.update();

      end_date = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "endDatePicker"
      ).at(0);
      await act(() => {
        end_date.props().onChange(new Date(2024, 6, 20));
      });
      wrapper.update()
      submitClass = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "submit-btn"
      ).at(0);
      submitClass.simulate("click");
      wrapper.update()
    });


  })
  test("User navigates to my Class", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;

    given("I am a User attempting to my class", () => {
      wrapper = mount(
        <BrowserRouter>
          <ContentManagement  {...screenProps} />
        </BrowserRouter>
      );
    });
    when("I have seen my class screen", () => {
      instance = wrapper.find("ContentManagement").instance();
    })
    then("Check class fetched", async () => {
      const classListApi = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      classListApi.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        classListApi.messageId
      );

      classListApi.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        getClassListResponseMock
      );
      instance.getClassListApiCallId = classListApi.messageId;
      await act(() => {
        runEngine.sendMessage("Unit Test", classListApi);
        wrapper.update()
      })
      wrapper.update()
      instance.handleNavigation("hello")

    })



    then("Check class delete", async () => {
      const moreIcon = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "more-1"
      ).at(0);
      moreIcon.simulate("click")
      wrapper.update()
      const deleteMenu = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "delete-menu"
      ).at(0);
      deleteMenu.simulate("click")
      wrapper.update()

      const deleteModalBtn = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "deleteModalBtn"
      ).at(0);
      deleteModalBtn.simulate("click")
      wrapper.update()
      const deleteClass = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      deleteClass.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        deleteClass.messageId
      );

      deleteClass.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { "errors": "One or more errors occurred" }
      );
      instance.deleteClassApiCallId = deleteClass.messageId;
      await act(() => {
        runEngine.sendMessage("Unit Test", deleteClass);
        wrapper.update()
      })
      wrapper.update()
      const closeSaveModal = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "closeSaveModal"
      ).at(0);
      closeSaveModal.simulate("click")
      wrapper.update()


      deleteClass.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        "sucess"
      );
      instance.deleteClassApiCallId = deleteClass.messageId;
      await act(() => {
        runEngine.sendMessage("Unit Test", deleteClass);
        wrapper.update()
      })
      wrapper.update()

    })

  })

  test("User as a student navigates to my Class", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: any;
    let message: Message;

    given("I am a User attempting to load my class", () => {

      wrapper = shallow(<ContentManagement {...screenProps} />);

    });
    when("I change the page number", () => {
      instance = wrapper.instance() as ContentManagement;
      instance.setState({ role: "Student" })

      let studentManage = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "studentContentManagement"
      );

      const mockEvent = {};
      const mockPage = 1;
      studentManage.props().handlePageStudentLessonList(mockEvent, mockPage);

    })
    then("Page number will be changed", async () => {
      expect(wrapper.state("pageNoStudentLesson")).toEqual(1);
    })

    when("Student lesson list is loaded", async () => {


      let getStudentData = new Message(getName(MessageEnum.RestAPIResponceMessage));
      getStudentData.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        getStudentData.messageId
      );
      getStudentData.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          "data": [
            {
              "id": "435",
              "type": "quizzes",
              "attributes": {
                "teacher_classes_id": 120,
                "quiz_name": "Test quiz",
                "start_date": "",
                "end_date": "",
                "start_time": null,
                "end_time": null,
                "quiz_code": null,
                "live_quiz": false,
                "details": "",
                "quiz_status": "pending",
                "status": "incomplete",
                "add_to_calendar": false,
                "shared": false,
                "shared_library_name": null,
                "shared_library_type": null,
                "downloaded": false,
                "created_at": "2024-05-30T21:04:02.289Z",
                "updated_at": "2024-05-30T21:04:02.289Z",
                "due_date": 0,
                "quiz_attachment": null,
                "class_name": "test",
                "total_stage": 0,
                "size": 0,
                "object_type": "quiz"
              }
            },
            {
              "id": "429",
              "type": "quizzes",
              "attributes": {
                "teacher_classes_id": 120,
                "quiz_name": "tests",
                "start_date": "",
                "end_date": "",
                "start_time": null,
                "end_time": null,
                "quiz_code": null,
                "live_quiz": false,
                "details": "a",
                "quiz_status": "pending",
                "status": "incomplete",
                "add_to_calendar": false,
                "shared": false,
                "shared_library_name": null,
                "shared_library_type": null,
                "downloaded": false,
                "created_at": "2024-05-30T07:31:02.591Z",
                "updated_at": "2024-05-30T07:31:02.591Z",
                "due_date": 0,
                "quiz_attachment": null,
                "class_name": "test",
                "total_stage": 0,
                "size": 0,
                "object_type": "quiz"
              }
            },
            {
              "id": "241",
              "type": "quizzes",
              "attributes": {
                "teacher_classes_id": 120,
                "quiz_name": "test quiz",
                "start_date": "",
                "end_date": "",
                "start_time": null,
                "end_time": null,
                "quiz_code": null,
                "live_quiz": false,
                "details": "",
                "quiz_status": "pending",
                "status": "incomplete",
                "add_to_calendar": false,
                "shared": false,
                "shared_library_name": null,
                "shared_library_type": null,
                "downloaded": false,
                "created_at": "2024-05-25T06:49:04.984Z",
                "updated_at": "2024-05-25T06:49:04.984Z",
                "due_date": 0,
                "quiz_attachment": null,
                "class_name": "test",
                "total_stage": 0,
                "size": 0,
                "object_type": "quiz"
              }
            }
          ],
          "meta": {
            "current_page": 1,
            "total_page": 1,
            "next_page": null,
            "privacy_page": null,
            "per_page_count": "10"
          }
        });
      instance.getStudentLessonListByClassApiCallId = getStudentData.messageId;
      await act(async () => {
        runEngine.sendMessage("Unit Test", getStudentData);
        wrapper.update()
      })
    })

    then("User can see data in student lesson data", async () => {
      expect(instance.state.myClassesState).toEqual(
        { "assignmentList": [], "classList": [], "formClassList": [], "lessonList": [], "quizList": [], "searchInputClassName": "", "searchInputLessonName": "", "searchInputQuizName": "", "searchInputAssignmentName": "", "searchInputStudentLessonName": "", "selectedClass": "", "selectedStudent": { "classes": [], "creationDate": "", "email": "", "fullName": "", "id": "", "password": "", "profileStatus": "" }, "selectedView": "My Classes", "studentDetails": {}, "studentLessonData": [{ "code": undefined, "id": "435", "live": undefined, "name": undefined, "stages": undefined, "status": undefined }, { "code": undefined, "id": "429", "live": undefined, "name": undefined, "stages": undefined, "status": undefined }, { "code": undefined, "id": "241", "live": undefined, "name": undefined, "stages": undefined, "status": undefined }], "studentList": [{ "classes": [], "creationDate": "", "email": "", "fullName": "", "id": "", "password": "", "profileStatus": "" }], "teacherId": "" }
      );
    });


    when("Student lesson list is loaded with empty data message", async () => {
      const getStudentLessonListByClassMock = jest.spyOn(instance, "getStudentLessonListByClass");

      const event = { target: { value: "test search" } };
      act(() => {
        instance.handleSearchStudentClassName(event);
      });

      jest.advanceTimersByTime(1000);

      wrapper.update();

      let getStudentData = new Message(getName(MessageEnum.RestAPIResponceMessage));
      getStudentData.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        getStudentData.messageId
      );
      getStudentData.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
        { message: "not found" })


      instance.getStudentLessonListByClassApiCallId = getStudentData.messageId;
      await act(async () => {
        runEngine.sendMessage("Unit Test", getStudentData);
        wrapper.update()
      })
    })

    then("User will see no data", async () => {
      expect(instance.state.myClassesState.studentLessonData.length).toEqual(0)
    });

    when("Student lesson list doesn't load and gives error", async () => {


      const event = { target: { value: "test search" } };
      act(() => {
        instance.handleSearchStudentLessonName(event);
      });

      jest.advanceTimersByTime(1000);

      wrapper.update();



      let getStudentData = new Message(getName(MessageEnum.RestAPIResponceMessage));
      getStudentData.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        getStudentData.messageId
      );
      getStudentData.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
        { errors: "Lessons not found" })


      instance.getStudentLessonListByClassApiCallId = getStudentData.messageId;
      await act(async () => {
        runEngine.sendMessage("Unit Test", getStudentData);
        wrapper.update()
      })
    })

    then("User will see no data", async () => {
      expect(instance.state.myClassesState.studentLessonData.length).toEqual(0)
    });

  })

  test("User as a student see list of lesson", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: any;
    let message: Message;

    given("I am a User attempting to load my class lessons", () => {

      wrapper = shallow(<ContentManagement {...screenProps} />);

    });
    when("I click to load lessons", () => {
      instance = wrapper.instance() as ContentManagement;
      instance.setState({ role: "Student" })

      let studentManage = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "studentContentManagement"
      );

      const mockData = {
        destination: MY_CLASSES_VIEWS.JOIN_LIVE_SESSION,
        data: {
          "id": "1234",
          "lesson_name": "Something"
        }
      };

      studentManage.props().showStudentLessonListView(mockData);

    })
    then("I will see all my lessons", async () => {
      expect(instance.state.myClassesState.studentList).toBeDefined();
    })



  })

  test('User navigates to dataTable', ({ given, when, then }) => {
    let wrapper: any;
    let setNotesDataMock: any;

    const TestComponent = ({ practiceData }: any) => {
      const [notesData, setNotesData] = useState<number[]>([]);
      setNotesDataMock = jest.fn(setNotesData);



      return <DataTable practiceData={practiceData} />;
    };
    given('I am a User loading dataTable', () => {
      const mockNotesList = [{ lessonId: 1 }, { lessonId: 2 }, { lessonId: 3 }];

      wrapper = mount(<TestComponent practiceData={[]} />);

      wrapper.setProps({ practiceData: mockNotesList });

    });

    when("I click on Join Now button", () => {

      const joinBtn = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "joinNowBtn"
      ).at(0);

      joinBtn.props().handleClick("Axs1234as")
      wrapper.update()

    })
    then("I will see a modal for joining", async () => {
      const liveClassModal = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "liveClassModal"
      ).at(0);

      expect(liveClassModal.prop('open')).toBe(true);

    })



  });

  test('User navigates to StudentLessonList', ({ given, when, then }) => {
    let wrapper: any;
    const studentLessonData = [
      {
        id: '1',
        name: 'Mathematics 101',
        code: 'MTH101',
        stages: 5,
        live: true,
      },
      {
        id: '2',
        name: 'Physics 101',
        code: 'PHY101',
        stages: 3,
        live: false,
      },
      {
        id: '3',
        name: 'Chemistry 101',
        code: 'CHE101',
        stages: 4,
        live: true,
      },
      {
        id: '4',
        name: 'Biology 101',
        code: 'BIO101',
        stages: 2,
        live: false,
      },
    ];

    const TestComponent2 = ({ studentLessonData, loading }: any) => {

      return <StudentLessonList studentLessonData={studentLessonData} locations={['Home', 'Classes']}
        destination={'Current Class'} loading={loading}
      />;
    };

    given('I am a User loading StudentLessonList', () => {

      ((useMediaQuery as unknown) as any).mockReturnValue(true);

      wrapper = mount(<TestComponent2 studentLessonData={[]} loading={true} />);

      wrapper.setProps({ studentLessonData: studentLessonData });

    });


    when("loading is done", () => {
      wrapper.setProps({ loading: false })
      wrapper.update()

    })
    then("I will see the content", async () => {

      const tableHeaders = wrapper.find('th');
      expect(tableHeaders).toHaveLength(8);
    })


    when("Student Lesson Data is not present", () => {
      wrapper.setProps({ studentLessonData: [] });
      wrapper.setProps({ loading: false });
      wrapper.update();

    })
    then("I will se No records found", async () => {
      const noRecordsMessage = wrapper.find(Typography).filterWhere((node: any) =>
        node.text() === 'No records found'
      );
      expect(noRecordsMessage.exists()).toBe(true);

    })





  });

  test("Internal date selection", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("I am user navigating to ContentManagement", () => {
      wrapper = shallow(<ContentManagement {...screenProps} />);
    });
    then("I will be able to see the internal date", () => {
      const handleClickId = wrapper.findWhere((node) => (node.prop("data-test-id") === 'teacherContent'))
      handleClickId.props().setInternalDate("14/5/2004")
      handleClickId.props().openReportModalFunc()
    });
  });


});

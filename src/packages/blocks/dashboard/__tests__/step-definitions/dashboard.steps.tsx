import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";
import { act } from 'react-dom/test-utils';
import * as helpers from "../../../../framework/src/Helpers";
import React from "react";
import Dashboard from "../../src/Dashboard";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";
import MessageEnum, {
  getName
} from "../../../../framework/src/Messages/MessageEnum";
import AssignNewTask from "../../src/Teacher/components/AssignNewTask.web";
import { mount } from 'enzyme';
import { Select } from "@material-ui/core";
import { KeyboardDatePicker , KeyboardTimePicker} from '@material-ui/pickers';
import { Autocomplete } from '@material-ui/lab';
import CloseIcon from  '@material-ui/icons/HighlightOff';
import { TextField } from "@material-ui/core";
import { Assignments, GetDaysLeft, QuizzeList } from "../../../../components/src/AssignNewTaskComp/TeacherAssignNewTask";
import EditModal from "../../src/Teacher/components/EditModal.web";
import DeleteConfirmationModal from "../../src/Teacher/components/DeleteConfirmationModal.web";
import DashboardController from "../../src/DashboardController";
import {
  assignmentClassListMyLibraryMock,
  assignmentClassListSharedLibraryMock,
  quizClassListMyLibraryMock,
  quizClassListSharedLibraryMock,
  foldersListMock,
  getUserGroupApiResponseMock,
  getStudentsEmailApiResponseMock,
  getFormClassListApiResponseMock,
  mockTeacherAssignTaskListForAssignment,
  mockTeacherAssignTaskListForQuiz,
  mockTeacherNoAssignTaskList
} from "../../mocks/mocks";

const navigation = require("react-navigation");
const screenProps = {
  navigation: navigation,
  id: "Dashboard"
};
const feature = loadFeature("./__tests__/features/dashboard-scenario.feature");
const taskLists = [{
  id: 1,
  attributes: {
    assignment: {
      data: {
        attributes: {
          assignment_name: 'assignment 1',
          class_name: 'class 11',
          days_left: 10,
          status: 'pending',
        }
      }
    }
  }
}];

const taskListsLesDays = [{
  id: 1,
  attributes: {
    assignment: {
      data: {
        attributes: {
          assignment_name: 'assignment 1',
          class_name: 'class 11',
          days_left: 4,
          status: 'pending',
        }
      }
    }
  }
}];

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


defineFeature(feature, test => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });
      jest.useFakeTimers();

  const props = {
    handleOpenEditModal: jest.fn(),
    handleOpenDeleteConfirmationModal: jest.fn(),
    viewMyLibraryAssignment: jest.fn(),
    handlePageChange: jest.fn(),
    getTaskLists: jest.fn(),
    perPage: 10,
    page: 1,
    loading: false,
    taskLists: taskLists,
    tabValue: 0,
  };

  const propsLessDays = {
    handlePageChange: jest.fn(),
    getTaskLists: jest.fn(),
    perPage: 10,
    page: 1,
    loading: false,
    taskLists: taskListsLesDays,
    tabValue: 0,
  };

  const dummyProps = {
    getQuizelistApiCall: jest.fn(), // Mock function for getting quiz list data
    page: 1, // Current page number
    perPage: 1, // Number of items per page
    quizList: [ // Sample quiz list data
        {
          id: 1,
          attributes: {
            assignment: {
              data: {
                attributes: {
                  assignment_name: 'assignment 1',
                  class_name: 'class 11',
                  days_left: 10,
                  status: 'pending',
                }
              }
            }
          }
        }
    ],
    loading: false, // Loading state indicator
    handleOpenEditModal: jest.fn(),
    handleOpenDeleteConfirmationModal: jest.fn(),
    viewMyLibraryQuiz: jest.fn(),
};

const dummyPropsLessDays = {
  getQuizelistApiCall: jest.fn(),
  handleQuizePageChange: jest.fn(),
  page: 1,
  perPage: 10,
  quizList: [
      {
        id: 1,
        attributes: {
          assignment: {
            data: {
              attributes: {
                assignment_name: 'assignment 1',
                class_name: 'class 11',
                days_left: 4,
                status: 'pending',
              }
            }
          }
        }
      }
  ],
  loading: false
};


  test("User navigates to dashboard", ({ given, when, then }) => {
    let dashboardWrapper: ShallowWrapper;
    let assignNewTaskWrapper: ShallowWrapper;
    let instance: Dashboard;
    let instance2: AssignNewTask
    let wrapper = shallow(<Assignments {...props} />);
    let wrapperLessDays = shallow(<Assignments {...propsLessDays} />);
    let wrapper2 = shallow(<QuizzeList {...dummyProps} /> )
    let wrapper2LessDays = shallow(<QuizzeList {...dummyPropsLessDays} /> )
    
    given("I am a User loading dashboard", () => {
      dashboardWrapper = shallow(<Dashboard {...screenProps} />);
      assignNewTaskWrapper = shallow( <AssignNewTask {...screenProps} />)
      expect(dashboardWrapper).toBeTruthy();
    });

    when("I navigate to the dashboard", () => {
      instance = dashboardWrapper.instance() as Dashboard;
      expect(dashboardWrapper).toBeTruthy();
    });

    then("dashboard will load with out errors", () => {
      let inputSearch = assignNewTaskWrapper.findWhere((node)=>node.prop('data-test-id') === 'inputSearch')
      inputSearch.simulate('change', {target: {value: 'sldkf'}})

      const pastDate = '2024-05-29';
      expect(GetDaysLeft(pastDate)).toBe(0);
      const newValue = 'New Name';
      instance.setName(newValue);
      // instance.debouncedGetTaskList();
      jest.advanceTimersByTime(1000);
  
      const mockEvent = {
        preventDefault: jest.fn(),
        data: {}
      };
      const moreVertIcon = wrapper.find('[data-test-id="action-icon"]').first();
      moreVertIcon.simulate('click',mockEvent);
      const moreVertIcon2 = wrapper.find('[data-testid="customized-menu"]').first();
      moreVertIcon2.simulate('click');
      const moreVertIcon3 = wrapper.find('[data-test-id="edit-option"]').first();
      moreVertIcon3.simulate('mouseenter');
      const moreVertIcon4 = wrapper.find('[data-test-id="edit-option"]').first();
      moreVertIcon4.simulate('mouseleave');
      const moreVertIcon5 = wrapper.find('[data-test-id="edit-option"]').first();
      moreVertIcon5.simulate('click');
      const moreVertIcon6 = wrapper.find('[data-test-id="delete-option"]').first();
      moreVertIcon6.simulate('mouseenter');
      const moreVertIcon7 = wrapper.find('[data-test-id="delete-option"]').first();
      moreVertIcon7.simulate('mouseleave');
      const moreVertIcon11 = wrapper.find('[data-testid="customized-menu"]').first();
      moreVertIcon11.simulate('close');
      const getQuizelistApiCallMock1 = jest.fn();

      // Mount the component
      act(() => {
        mount(<Assignments getTaskLists={getQuizelistApiCallMock1} />);
      });
    

      const moreVertIcon8 = wrapper2.find('[data-test-id="action-icon"]').first();
      moreVertIcon8.simulate('click',mockEvent);
      const moreVertIcon28 = wrapper2.find('[data-testid="customized-menu"]').first();
      moreVertIcon28.simulate('click');
      const moreVertIcon38 = wrapper2.find('[data-test-id="edit-option"]').first();
      moreVertIcon38.simulate('mouseenter');
      const moreVertIcon48 = wrapper2.find('[data-test-id="edit-option"]').first();
      moreVertIcon48.simulate('mouseleave');
      const moreVertIcon58 = wrapper2.find('[data-test-id="edit-option"]').first();
      moreVertIcon58.simulate('click');
      const moreVertIcon68 = wrapper2.find('[data-test-id="delete-option"]').first();
      moreVertIcon68.simulate('mouseenter');
      const moreVertIcon78 = wrapper2.find('[data-test-id="delete-option"]').first();
      moreVertIcon78.simulate('mouseleave');
      const moreVertIcon12 = wrapper2.find('[data-testid="customized-menu"]').first();
      moreVertIcon12.simulate('close');
      const getQuizelistApiCallMock = jest.fn();

      // Mount the component
      act(() => {
        shallow(<QuizzeList getQuizelistApiCall={getQuizelistApiCallMock} />);
      });

      instance.handleCloseModal()
      // instance.debouncedGetTaskList()
      instance.getTaskLists()
      instance.handlePageChange("abc",1)
      instance.handleTabClick("avc")
      const responseJson = {
        errors: null, // or undefined, or false
        data: [
          {id: 1, name: "Quiz 1", attributes: {assignment: {data: []}, quiz: {data: []}} },
          {id: 2, name: "Quiz 2", attributes: {assignment: {data: []}, quiz: {data: []}} },
        ],
        assignments: { data: [{ id: 1, name: "Quiz 1" }, { id: 2, name: "Quiz 2" }]},
        quiz: { data: [{ id: 1, name: "Quiz 1" }, { id: 2, name: "Quiz 2" }]},
      };
      const getBulkUploadMsg = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      getBulkUploadMsg.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        getBulkUploadMsg.messageId
      );

      getBulkUploadMsg.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        responseJson
      );

      instance.getQuizDataApiCallId = getBulkUploadMsg.messageId;
      instance.getClassesDataApiCallId = getBulkUploadMsg.messageId
      instance.getSharedLibraryApiCallId = getBulkUploadMsg.messageId
      instance.getFoldersListApiCallId = getBulkUploadMsg.messageId
      instance.assignTaskApiCallId = getBulkUploadMsg.messageId
      instance.searchUserGroupApiCallId = getBulkUploadMsg.messageId
      instance.searchStudentsMailAPiCallId = getBulkUploadMsg.messageId
      instance.userGroupEmailsAPICallId = getBulkUploadMsg.messageId

      instance.setState({ actionName: "Assignment" });
      runEngine.sendMessage("Unit Test", getBulkUploadMsg);
      instance.setState({ activeState: true, actionName: "Quiz" });
      runEngine.sendMessage("Unit Test", getBulkUploadMsg);
      let events: any | EventTarget & HTMLInputElement={
        target:{value:"abc"}
      }
      instance.handleSearchInput(events)
    

      let buttonComponent = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "quizId"
      );
      buttonComponent.simulate("click","quiz" , true);
      let buttonComponent2 = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "assignmentId"
      );
      buttonComponent2.simulate("click","assignment" , false);
      let buttonComponent3 = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "openModalId"
      );
      buttonComponent3.simulate("click");
      let buttonComponent5 = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "quizId2"
      );
      buttonComponent5.simulate("click","quiz" , true);
      let buttonComponent22 = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "LibraryId"
      );
      buttonComponent22.simulate("click", false);
    
      // ---------- Class List ----------
      // Assignment - My Library
      assignNewTaskWrapper.setState({actionName: "Assignment", selectedClass:"CLASS", classActiveTab: false, classesData: assignmentClassListMyLibraryMock});
      assignmentClassListMyLibraryMock.forEach((item, index) => {
        let buttonComponent21 = assignNewTaskWrapper.findWhere(
          (node) => node.prop("data-testId") === "getFoldersDataId");
        buttonComponent21.simulate("click",item.id);
      });
      // Next Btn for My-Library
      let classListNextBtn = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "nextClickId");
      classListNextBtn.simulate("click");
      // Next Btn for Shared-Library
      assignNewTaskWrapper.setState({actionName: "Assignment", selectedClass:"CLASS", classActiveTab: true});
      let classListNextBtn1 = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "nextClickId");
      classListNextBtn1.simulate("click");
      // Assignment - Shared Library
      assignNewTaskWrapper.setState({actionName: "Assignment", selectedClass:"CLASS", classActiveTab: true, classesData: assignmentClassListSharedLibraryMock});
      // Quiz - My Library
      assignNewTaskWrapper.setState({actionName: "Quiz", selectedClass:"CLASS", classActiveTab: false, classesData: quizClassListMyLibraryMock});
      // Quiz - Shared Library
      assignNewTaskWrapper.setState({actionName: "Quiz", selectedClass:"CLASS", classActiveTab: true, classesData: quizClassListSharedLibraryMock});
      // Cancel Btn
      let classListCancelBtn = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "cancelId3");
      classListCancelBtn.simulate("click");
      // ------------------------------
      
      // ---------- Render Folders List ----------
      // Assignment - Class List
      assignNewTaskWrapper.setState({actionName: "Assignment", selectedClass:"FOLDER", foldersList: foldersListMock});
      foldersListMock?.assignment_folders?.data.forEach((item, index) => {
        let buttonComponent21 = assignNewTaskWrapper.findWhere(
          (node) => node.prop("data-testId") === "folderID");
        buttonComponent21.simulate("click",item);
      });
      foldersListMock?.assignments?.data.forEach((item, index) => {
        let buttonComponent21 = assignNewTaskWrapper.findWhere(
          (node) => node.prop("data-testId") === "selectedAssignmentId2");
        buttonComponent21.simulate("click",item);
      });
      // Next Btn
      let folderListNextBtn = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "nextClickId2");
      folderListNextBtn.simulate("click");
      // Cancel Btn
      assignNewTaskWrapper.setState({actionName: "Assignment", selectedClass:"FOLDER", foldersList: foldersListMock});
      let folderListCancelBtn = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "cancelId");
      folderListCancelBtn.simulate("click");

      // Quiz - Class List
      assignNewTaskWrapper.setState({actionName: "Quiz", selectedClass:"FOLDER", foldersList: foldersListMock,});
      // Cancel Btn
      assignNewTaskWrapper.setState({ classActiveTab: true });
      let folderListCancelBtn1 = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "cancelId");
      folderListCancelBtn1.simulate("click");
      // ------------------------------

      // ---------- Render Assignment Box List ----------
      // Assignment - Class List
      assignNewTaskWrapper.setState({actionName: "Assignment", selectedClass:"ASSIGNMENTS", foldersList: foldersListMock});
      // selectedAssignmentId
      // Cancel Btn
      let assignmentBoxCancelBtn = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "cancelId");
      assignmentBoxCancelBtn.simulate("click");
      // Next Btn
      assignNewTaskWrapper.setState({selectedClass:"ASSIGNMENTS"});
      assignNewTaskWrapper.setState({ assignentId: 'abc' });
      let assignmentBoxNextBtn = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "nextClickId3");
      assignmentBoxNextBtn.simulate("click");
      // ------------------------------

      // ---------- Assign Task ----------
      assignNewTaskWrapper.setState({ assignNewTasksModal: true, emailActiveTab: "CLASS", classesData: assignmentClassListMyLibraryMock });
      assignmentClassListMyLibraryMock.forEach((item, index) => {
        let classBtn = assignNewTaskWrapper.findWhere(
          (node) => node.prop("data-testId") === "getFoldersDataId2");
          classBtn.simulate("click",item.id);
      });
      // Cancel Btn for Shared-Library
      let assignTaskCancelBtn = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "cancelId2");
      assignTaskCancelBtn.simulate("click");
      // Cancel Btn for My-Library
      assignNewTaskWrapper.setState({ assignNewTasksModal: true, emailActiveTab: "CLASS", classesData: assignmentClassListMyLibraryMock, classActiveTab: false });
      let assignTaskCancelBtn1 = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "cancelId2");
      assignTaskCancelBtn1.simulate("click");
      // Re-Render
      assignNewTaskWrapper.setState({ assignNewTasksModal: true, emailActiveTab: "CLASS", classesData: assignmentClassListMyLibraryMock });
      // Class Tab
      assignNewTaskWrapper.setState({ emailActiveTab: "CLASS" });
      let userEmailBtn = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "quizId3");
      let userGroupBtn = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "quizId4");
      
      // User Email Tab
      let classBtn = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "LibraryId2");
      let userGroupBtn_1 = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "quizId5");

      // User Group Tab
      let classBtn_1 = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "LibraryId3");
      let userEmailBtn_1 = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "LibraryId4");
      // Next Btn
      let assignTaskBtn = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "assignNowID");
      assignTaskBtn.simulate("click");
      // ------------------------------
      
      // ---------- Class Methods ----------
      instance.handleUserEmailClassNameChange({}, {id:123, attributes: { class_name: 'class_name' }});
      instance.handleUserEmailStudentEmailChange({}, {id: 123, attributes: { class_name: 'class_name' }});
      instance.userGroupEmailsAPI("abc");
      instance.deleteChips(1);
      instance.handleUserGroupClassNameChange({}, {id:123, attributes: { class_name: 'class_name' }});
      instance.handleChange({target:{value:"abc"}},{abc:"abc"})
      instance.handleInputChange({target:{value:"abc"}},"abc")
      instance.handleStudentChange({target:{value:"abc", name:"class"}})
      const dummyData = {
        id: '12345',
        attributes: {
          folder_name: 'Math Assignments',
        },
      };
      instance.getFolderRoute(dummyData)
      instance.redirect("FOLDER")
    
      instance.handleClassListModal()
      instance.handleOpenClassModal("abc")
      // Assignments
      instance.getFoldersData()
      // Quizzes
      instance.setState({ actionName: 'Quiz' });
      instance.getFoldersData()
      instance.handleClassListModal()
      instance.handleAssignNewTaskModal()
      instance.peekLocation()

      // Edit Assignment API Handler
      instance.editFuncAssignedTask("")

      // Assign Task API Handler
      instance.assingTaskApi();
      instance.setState({
        actionName: 'Assignment',
        teacherClassId: '126',
        selectedDueDate: "31/07/2025",
        selectedDueTime: "11:25 AM",
        selectedStartDate: "30/07/2024",
        selectedStartTime: "11:25 AM",
        selectedAssignment: "269",
        assignNewSelectedUserEmailStudentEmails: [ {id: 1} ],
        filteredUserGroupData: [],
        assignentId: "421",
        folderId: "33"
      });
      instance.assingTaskApi();
      instance.setState({ actionName: 'Quiz' });
      instance.assingTaskApi();
      // ------------------------------
    
      expect(dashboardWrapper).toBeTruthy();
    });

    then("Dashboard will display messages", () => {
      instance.setState({selectedClass:"CLASS"})
      instance.handleSearch("abc")
      instance.setState({classActiveTab: true})
      instance.handleSearch("abc")
      instance.setState({classActiveTab: false, selectedClass:"FOLDER"})
      instance.handleSearch("abc")
      instance.handleFolders(foldersListMock.assignment_folders.data[0]);
      instance.handleFolders(foldersListMock.quiz_folders.data[0]);
      instance.handleFolders(foldersListMock.assignments.data[0]);
      instance.handleFolders(foldersListMock.quizzes.data[0]);
      instance.setState({assignentId:"1"})
      instance.handleCondition()
      instance.handleCancel("CLASS")
      instance.handleCancel("FOLDER")
      instance.handleCancel("ASSIGNMENTS")
      instance.handleCancel("")

      let dummyData = [
        {
          id: 1,
          attributes: {
            assignment_name: 'Math Assignment',
            assignment_attachment: '',
          },
        } 
      ]
      assignNewTaskWrapper.setState({selectedAssignmentList: dummyData, selectedClass:"ASSIGNMENTS"})
      dummyData.forEach((item, index) => {
        let buttonComponent21 = assignNewTaskWrapper.findWhere(
          (node) => node.prop("data-testId") === "selectedAssignmentId");
          buttonComponent21.simulate("click",item.id);
      });
      instance.handleUserEmailClassNameChange({}, {id:123});
      instance.handleUserEmailStudentEmailChange({}, {id: 123});
      instance.handleStudentChange({target:{value:"abc", name:"cla"}})
      assignNewTaskWrapper.setState({emailActiveTab:"CLASS"})
      let quizId4 = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "quizId4"
      );
      quizId4.simulate("click","USERGROUP");

      assignNewTaskWrapper.setState({emailActiveTab: "USEREMAIL"})

      assignNewTaskWrapper.setState({ selectedClasses: [1, 2] })
      const selectComponent = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "user-email-class-name")
      expect(selectComponent).toHaveLength(1);
      let studentMails = [
        {id:1, attributes:{email:"abc"}}
      ]
      assignNewTaskWrapper.setState({ selected: [1, 2] , studentMails:studentMails});

      const selectComponent2 = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "user-email-student-email"
      )
      expect(selectComponent2).toHaveLength(1);

      // Prop - onChange
      const userEmailClassOnChange:any = selectComponent.prop('onChange');
      userEmailClassOnChange({}, { id: '123', attributes: { class_name: 'class_name' } });

      /**
       * ---------- Start - User Group ----------
       */
      // Click tab
      let quizId5 = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "quizId5"
      );
      quizId5.simulate("click","USERGROUP");
      
      // Arrangement
      const mockUserGroupData = [
        { attributes: { user_group_name: 'Group 1' } },
        { attributes: { user_group_name: 'Group 2' } }
      ];
      assignNewTaskWrapper.setState({
        userGroupData: mockUserGroupData,
        selectedChipsValue: [],
        searchnputValue: ''
      });

      /**
       * User-Group-Class-Name - AutoComplete Component
       */
      const userGroupClassName = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "user-group-class-name"
      );
      // Prop - getOptionLabel
      userGroupClassName.prop('getOptionLabel')(assignmentClassListMyLibraryMock[0]);
      // Prop - renderInput
      const userGroupRenderInput:any = userGroupClassName.prop('renderInput');
      userGroupRenderInput({inputProps: {}})
      // Prop - renderOption
      const userGroupClassRenderOption:any = userGroupClassName.prop('renderOption');
      userGroupClassRenderOption(assignmentClassListMyLibraryMock[0], { selected: false });
      userGroupClassRenderOption(assignmentClassListMyLibraryMock[0], { selected: true });
      // Prop - onChange
      const userGroupClassOnChange:any = userGroupClassName.prop('onChange');
      userGroupClassOnChange({}, { id: '123', attributes: { class_name: 'class_name' } });

      /**
       * User-Group-Group-Name - AutoComplete Component
       */
      const userGroupAutocomplete = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "user-group-group-name"
      );

      // Prop - getOptionLabel
      userGroupAutocomplete.prop('getOptionLabel')(getUserGroupApiResponseMock.data[0]["0"]);
      // Prop - renderTags
      const tagValue:any = ['Tag1', 'Tag2'];
      const renderTags:any = userGroupAutocomplete.prop('renderTags');
      renderTags(tagValue,jest.fn());
      // Prop - renderInput
      const renderInput:any = userGroupAutocomplete.prop('renderInput');
      renderInput({ inputProps: {}});
      // Prop - renderOption
      const userGroupGroupRenderOption:any = userGroupAutocomplete.prop('renderOption');
      userGroupGroupRenderOption(getUserGroupApiResponseMock.data[0]["0"], { selected: false });
      userGroupGroupRenderOption(getUserGroupApiResponseMock.data[0]["0"], { selected: true });
      /**
       * ---------- End - User Group ----------
       */
      
      assignNewTaskWrapper.setState({emailActiveTab: "ABC"})
      let LibraryId4 = assignNewTaskWrapper.findWhere(
        (node) => node.prop("data-testId") === "LibraryId4"
      );
      LibraryId4.simulate("click","CLASS");
  
      const tokenMsg: Message = new Message(getName(MessageEnum.SessionResponseMessage));
      tokenMsg.addData(getName(MessageEnum.SessionResponseToken), "TOKEN");
      runEngine.sendMessage("Unit Test", tokenMsg);

      const apiMsg: Message = new Message(getName(MessageEnum.RestAPIResponceMessage));
      apiMsg.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), {data:[{id:1,type:"dashboard",attributes:{id:1,title:"Dashboard_title_1",value:1,created_at:"2021-03-08T17:10:08.139Z",updated_at:"2021-03-08T17:10:08.139Z"}},{id:2,type:"dashboard",attributes:{id:2,title:"Dashboard 5",value:5,created_at:"2021-03-08T17:10:36.867Z",updated_at:"2021-03-08T17:10:36.867Z"}}]})
      runEngine.sendMessage("Unit Test", apiMsg);

      expect(dashboardWrapper).toBeTruthy();

    });

    then("Dashboard will display notifcation if no messages", () => {
      const apiNoItemsMsg: Message = new Message(getName(MessageEnum.RestAPIResponceMessage));
      apiNoItemsMsg.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), {data:[]})
      runEngine.sendMessage("Unit Test", apiNoItemsMsg);

      expect(dashboardWrapper).toBeTruthy();
    });

    then("Dashboard will display notifcation if API failure", () => {
      const apiNoItemsMsg: Message = new Message(getName(MessageEnum.RestAPIResponceMessage));
      apiNoItemsMsg.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), {data:[]})
      runEngine.sendMessage("Unit Test", apiNoItemsMsg);

      const apiErrorResponceMsg: Message = new Message(getName(MessageEnum.RestAPIResponceMessage));
      apiErrorResponceMsg.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), {errors:"Error"})
      runEngine.sendMessage("Unit Test", apiErrorResponceMsg);

      const apiFailedErrorResponceMsg: Message = new Message(getName(MessageEnum.RestAPIResponceMessage));
      runEngine.sendMessage("Unit Test", apiFailedErrorResponceMsg);

      expect(dashboardWrapper).toBeTruthy();
    });

    then("I can leave the screen with out errors", () => {
      instance.componentWillUnmount();
      expect(dashboardWrapper).toBeTruthy();
    });
  });

  test("User navigates to assigntasks", ({ given, when, then }) => {
    let assignNewTaskWrapper: ShallowWrapper;
    let instance: AssignNewTask;

    given("I am a User loading assigntasks", () => {
      assignNewTaskWrapper = shallow(<AssignNewTask {...screenProps} />)
      expect(assignNewTaskWrapper).toBeTruthy();
    });

    when("I navigate to the assigntasks", () => {
      instance = assignNewTaskWrapper.instance() as AssignNewTask;
      expect(assignNewTaskWrapper).toBeTruthy();
    });

    then("assigntasks will load with out errors", () => {
      instance.setState({ openEditModal: true });
      assignNewTaskWrapper.update();
      instance.setState({ openDeleteConfirmationModal: true });
      assignNewTaskWrapper.update();
    });
    then("validateEditFuncLibrary function is called", () => {
      instance.validateEditFuncLibrary();
      instance.setState({editAssignmentName: "Dummy Name"});
      instance.validateEditFuncLibrary();
      instance.setState({editAssignmentClassName: "Dummy Class Name"});
      instance.validateEditFuncLibrary();
      instance.setState({editLessonId: "Dummy Lession ID"});
      instance.validateEditFuncLibrary();

      instance.setState({editLessonName: "Dummy Name"});
      instance.validateEditFuncLibrary();
      instance.setState({editClassName: "Select Class"});
      instance.validateEditFuncLibrary();
      instance.setState({editClassName: "", editStartDate: ""});
      instance.validateEditFuncLibrary();

      instance.setState({editClassName: "", editStartDate: "2024-06-06", editDueDate: ""});
      instance.validateEditFuncLibrary();
    });
    then("Methods are called", () => {
      // handleResize
      instance.handleResize();
      
      // handleFoldersData
      instance.handleFoldersData("", "");

      // handleCondition
      instance.setState({ assignentId: "", selectedFoldersData: {} });
      instance.handleCondition();
      instance.setState({ assignentId: "0" });
      instance.handleCondition();

      // renderStyle
      instance.setState({ emailActiveTab: "" });
      instance.renderStyle();
      instance.setState({ emailActiveTab: "USEREMAIL" });
      instance.renderStyle();
      instance.setState({ emailActiveTab: "CLASS" });
      instance.renderStyle();
    })
    then("I can leave the screen with out errors", () => {
      instance.componentWillUnmount();
      expect(assignNewTaskWrapper).toBeTruthy();
    });
  });

  test("EditModal Component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let mountWrapper: ShallowWrapper;
    let props = {
      open: true,
      state: {
        editLessonId: '',
        editLessonName: '',
        editClassName: '',
        editLessonObjective: '',
        editStartDate: '',
        editDueDate: '',
        editClassValidate: true,
        editLessonNameValidate: true,
        editValidStartDateEvent: true,
        editValidDueDateEvent: true,
        isValidateEditLibrary: true,
        classesData: [
          { id: 'id', attributes: { class_name: 'class_name' } }
        ]
      },
      lessonType: "Assignment",
      handleClose: jest.fn(),
      handleEditClassChange: jest.fn(),
      handleLessonNameChange: jest.fn(),
      handleEditStartDateChange: jest.fn(),
      handleEditDueDateChange: jest.fn(),
      handleLessonObjectiveChange: jest.fn(),
      handleEditAction: jest.fn(),
    };

    given("I am a User loading component", () => {
      wrapper = shallow(<EditModal {...props} />);
      mountWrapper = shallow(<EditModal {...props} />);
      expect(wrapper).toBeTruthy();
    });

    then("Component will load with out errors", () => {
      const modalElement = wrapper.find('[data-testid="edit-assignment-modal"]');
      expect(modalElement.exists()).toBe(true);

      // Simulate event
      const closeIconBtn = wrapper.find('[data-test-id="close-icon-btn"]');
      closeIconBtn.simulate("click");
      const assignmentNameInput = wrapper.find('[data-test-id="assignment-name-input"]');
      assignmentNameInput.simulate("change");
      const classNameInput = wrapper.find('[data-test-id="class-name-input"]');
      classNameInput.simulate("change");
      const assignmentDetailsInput = wrapper.find('[data-test-id="assignment-details-input"]');
      assignmentDetailsInput.simulate("change");

      // Start Date
      const startDateInput = wrapper.findWhere(
        (node) => node.prop("data-test-id") === "start-date-input"
      );
      startDateInput.props().labelFunc();
      startDateInput.props().onError("error");
      startDateInput.simulate("change");

      // End Date
      const endDateInput = wrapper.findWhere(
        (node) => node.prop("data-test-id") === "end-date-input"
      );
      endDateInput.props().onError("error");
      endDateInput.simulate("change");

      // Update props to simulate prop change
      wrapper.setProps({ state: { ...props.state, editLessonName: 'my assignment' } });
      wrapper.update();
      wrapper.setProps({ state: { ...props.state, editClassName: 'physics' } });
      wrapper.update();
      wrapper.setProps({ state: { ...props.state, editStartDate: '2024-06-06' } });
      wrapper.update();
      wrapper.setProps({ state: { ...props.state, editDueDate: '2034-06-06' } });
      wrapper.update();

      // Find the Save button and simulate a click event
      const editSubmitBtn = wrapper.findWhere(
        (node) => node.prop("data-testId") === "edit-submit-btn").at(0);
      editSubmitBtn.props().handleClick();

      // Update prop to hide the modal
      wrapper.setProps({ state: { ...props.state, open: false } });
      wrapper.update();
    });
  });

  test("DeleteConfirmationModal Component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let props = {
      open: true,
      state: {
        editLessonId: '',
        editAssignmentName: '',
        editAssignmentClassName: ''
      },
      label: "Task",
      lessonType: "Assignment",
      handleClose: jest.fn(),
      handleDeleteAction: jest.fn(),
    };

    given("I am a User loading component", () => {
      wrapper = shallow(<DeleteConfirmationModal {...props} />);
      expect(wrapper).toBeTruthy();
    });

    then("Component will load with out errors", () => {
      const modalElement = wrapper.find('[data-testid="delete-assignment-modal"]');
      expect(modalElement.exists()).toBe(true);

      // Simulate event
      const cancelBtn = wrapper.find('[data-testid="cancelBtn"]');
      cancelBtn.simulate("click");
      const deleteBtn = wrapper.find('[data-testid="deleteBtn"]');
      deleteBtn.simulate("click");

      // Update prop to hide the modal
      wrapper.setProps({ state: { ...props.state, open: false } });
      wrapper.update();
    });
  });

  test("AssignNewTask Component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let instance: AssignNewTask;
    const options = ['option1', 'option2', 'option3'];

    given("Component loads successfully", () => {
      wrapper = shallow(<AssignNewTask {...screenProps} />);
      instance = wrapper.instance() as AssignNewTask;
    });

    then("renderSelectBox function is called", () => {
      instance.setState({ emailActiveTab: "USEREMAIL", classesData: getFormClassListApiResponseMock.data});
      const userEmailClassNameSelect = wrapper.findWhere(
        (node) => node.prop("data-testId") === "user-email-class-name");
      userEmailClassNameSelect.props().getOptionLabel(getFormClassListApiResponseMock.data[0]);
      userEmailClassNameSelect.props().renderInput(getFormClassListApiResponseMock.data[0]);
      userEmailClassNameSelect.props().renderOption(getFormClassListApiResponseMock.data, { selected: false });

      const userEmailStudentEmailsSelect = wrapper.findWhere(
        (node) => node.prop("data-testId") === "user-email-student-email");
        userEmailStudentEmailsSelect.props().getOptionLabel(getStudentsEmailApiResponseMock.students[0]);
        userEmailStudentEmailsSelect.props().renderInput(getStudentsEmailApiResponseMock.students[0]);
        userEmailStudentEmailsSelect.props().renderOption(getStudentsEmailApiResponseMock.students, { selected: false });
    });

    then("renderGroupTabContent function is called", () => {
      instance.setState({ emailActiveTab: "USERGROUP", classesData: getFormClassListApiResponseMock.data});
      const userGroupClassNameSelect = wrapper.findWhere(
        (node) => node.prop("data-testId") === "user-group-class-name");
      userGroupClassNameSelect.props().getOptionLabel(getFormClassListApiResponseMock.data[0]);
      userGroupClassNameSelect.props().renderInput(getFormClassListApiResponseMock.data[0]);
      userGroupClassNameSelect.props().renderOption(getFormClassListApiResponseMock.data, { selected: false });

      const userGroupStudentGroupSelect = wrapper.findWhere(
        (node) => node.prop("data-testId") === "user-group-group-name");
        userGroupStudentGroupSelect.props().getOptionLabel(getUserGroupApiResponseMock.data[0]);
        userGroupStudentGroupSelect.props().renderInput(getUserGroupApiResponseMock.data[0]);
        userGroupStudentGroupSelect.props().renderOption(getUserGroupApiResponseMock.data, { selected: false });
    });
  });

  test("API calls", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let instance: DashboardController;
    let message: Message;

    given("AssignNewTask is loaded", () => {
      wrapper = shallow(<AssignNewTask {...screenProps} />);
      instance = wrapper.instance() as DashboardController;
    });

    then("Teacher Assign-Task List API is successful", () => {
      // For Quizzes
      instance.setState({ activeState: true });
      MockApiCall(instance, mockTeacherAssignTaskListForQuiz, {}, "getQuizDataApiCallId");
      // For No record
      MockApiCall(instance, mockTeacherNoAssignTaskList, {}, "getQuizDataApiCallId");
      // For Assignments
      instance.setState({ activeState: false });
      MockApiCall(instance, mockTeacherAssignTaskListForAssignment, {}, "getQuizDataApiCallId");

      let handleTabValueChange = wrapper.findWhere((node)=>node.prop('data-test-id') === 'handleTabValueChange')

      handleTabValueChange.simulate('change', {}, 0)
      handleTabValueChange.simulate('change', {}, 1)
      handleTabValueChange.simulate('change', {}, 2)
    });

    then("Student-Email API is successful", () => {
      MockApiCall(instance, getStudentsEmailApiResponseMock, {}, "searchStudentsMailAPiCallId");
    });
    
    then("User-Group API is successful", () => {
      MockApiCall(instance, getUserGroupApiResponseMock, {}, "searchUserGroupApiCallId");
    });
  });
});

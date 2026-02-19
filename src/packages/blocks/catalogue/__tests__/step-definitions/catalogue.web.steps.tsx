import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper, mount } from "enzyme";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";

import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import { Grid, useMediaQuery } from '@material-ui/core';

import * as helpers from "../../../../framework/src/Helpers";
import React from "react";
import { beforeEach, expect, jest, } from "@jest/globals";
import Catalogue from "../../src/Catalogue.web";
import TeacherListPage from "../../src/SchoolAdmin/components/TeacherList/TeacherListPage.web";
import {
  addFolderModalPropsMock,
  afterDeleteQuizState,
  assignmentData,
  classListPagePropsMock,
  classListPropsMock,
  classesStateMock,
  contextMenuForTeacheRolePropsMock,
  createLessonFolderResponseMock,
  customContextMenuPropsMock,
  customTableForTeacherRolePropsMock,
  customTablePropsMock,
  deleteEntryModalAssignmentsPropsMock,
  deleteEntryModalPropsMock,
  deleteEntryModalQuizPropsMock,
  deleteLessonFolderModalPropsMock,
  deleteLessonFolderModalPropsMock2,
  folderListPropsMock,
  folderListStateMock,
  getClassListResponseMock,
  getFolderListResponseMock,
  getLessonListByFolderResponsePropsMock,
  getLessonsFolderForTeacherRoleResponseMock,
  getPracticeTableDataAssignmentsResponseMock,
  getPracticeTableDataLessonsResponseMock,
  getPracticeTableDataQuizzesResponseMock,
  getTeacherClassesResponseMock,
  getTeacherListResponseMock,
  lessonData,
  lessonData2,
  moveConfirmationPopUpPropsMock,
  moveLessonToFolderResponseMock,
  moveOutApiResponsePropsMock,
  moveSuccessPopupPropsMock,
  quizData,
  quizInitialState,
  selectedClassPropsMock,
  selectedFolderLessonListPropsMock,
  selectedFolderViewPropsMock,
  selectedPracticeForTeacherPropsMock,
  selectedPracticePropsMock,
  shareLinkModalPropsMock,
  teacherListPagePropsMock,
  teachersStateMock,
  profileDataMockResponse,
  getStudentClassesResponseMock,
  dataTablePropsMock,
  StudentPracticePropsMock,
  StudentCustomContextMenuPropsMock,
  classListMock,
  lessonPreviewPagePropsMock4,
  lessonPreviewPagePropsMock3,
  lessonPreviewPagePropsMock2,
  lessonPreviewPagePropsMock1,
  lessonPreviewPagePropsMock5,
  lessonPreviewPagePropsMock6,
  lessonPreviewPagePropsMock7,
  lessonPreviewPagePropsMock8,
  previewTextStagePagesMock,
  openEndedPreviewPageMock,
  mockPollPreviewPage,
  mockMcqPreviewPage,
  mockWordCloudPreviewPage,
  mockMultimediaPreviewPage2,
  mockMultimediaPreviewPage1,
  mockMatchingQuesPropsmock,
  mockChartPreviewPropsmock,
  mockVennDiagramPreviewPropsmock,
  getStagesResponseMock,
  getSharedListingResponseMock,
  getLessonListingResponseMock,
  getQuizzesListingResponseMock,
  getAssignmentListingResponseMock,
  getQuizFolderForTeacherRoleResponseMock,
  getAssignmentFolderForTeacherRoleResponseMock,
  lessonData3,
  lessonData4,
  deleteLessonFolderModalPropsMock3,
  deleteLessonFolderModalPropsMock4,
  lessonsMock,
  stagePropsMock,
  mockMatchingQuesPropsmock2,
  getAssignmentListByFolderResponsePropsMock,
  lessonsMock2,
  lessonsMock3,
  getQuizListByFolderResponsePropsMock,
  contextMenuForTeacheRolePropsMock2,
  mockChartPreviewPropsmock2,
  moveSuccessPopupPropsMock2,
  newClassesState,
  studentClassRepsonse,
  studentClassRepsonseAttachment,
  mockData,
  mockData1,
  selectedFolderQuizListPropsMock,
  selectedFolderAssignmentListPropsMock,
  contextMenuForTeacheRoleAssignmentPropsMock
} from "../../mocks/mocks";
import CatalogueController from "../../src/CatalogueController";
import CustomContextMenu from "../../src/SchoolAdmin/components/SelectedPractice/CustomContextMenu.web";
import CustomTable from "../../src/SchoolAdmin/components/SelectedPractice/CustomTable.web";
import DeleteEntryModal from "../../src/SchoolAdmin/components/SelectedPractice/DeleteEntryModal.web";
import SelectedPractice from "../../src/SchoolAdmin/components/SelectedPractice/SelectedPractice.web";
import ShareLinkModal from "../../src/SchoolAdmin/components/SelectedPractice/ShareLinkModal.web";
import SelectedClass from "../../src/SchoolAdmin/components/SelectedClass/SelectedClass.web";
import ClassList from "../../src/SchoolAdmin/components/Classes/ClassList.web";
import SchoolAdminCatalogue from "../../src/SchoolAdmin/SchoolAdminCatalogue.web";
import TeacherCatalogue from "../../src/Teachers/TeacherCatalogue.web";
import ClassListPage,{TabPanel} from "../../src/Teachers/components/ClassList/ClassListPage.web";
import PracticeCustomTable from "../../src/Teachers/components/TeacherSelectedPractice/PracticeCustomTable.web";
import TeacherSelectedPractice from "../../src/Teachers/components/TeacherSelectedPractice/TeacherSelectedPractice.web";
import TeacherCustomContextMenu from "../../src/Teachers/components/TeacherSelectedPractice/TeacherCustomContextMenu.web";
import { Roles } from "../../../../components/src/types";
import AddFolderModal from "../../src/Teachers/components/TeacherSelectedPractice/AddFolderModal.web";
import FolderList from "../../src/Teachers/components/TeacherSelectedPractice/FolderList.web";
import MoveConfirmationPopup from "../../src/Teachers/components/TeacherSelectedPractice/MoveConfirmationPopUp.web";
import MoveSuccessPopup from "../../src/Teachers/components/TeacherSelectedPractice/MoveSuccessPopup.web";
import TeacherInfo from "../../../dashboard/src/Teacher/pages/TeacherInfo.web";
import DeleteConfirmationModal from "../../src/Teachers/components/TeacherSelectedPractice/DeleteConfirmationModal.web";
import SelectedFolderLessonList from "../../src/Teachers/components/TeacherSelectedPractice/SelectedFolderLessonList.web";
import SelectedFolderView from "../../src/Teachers/components/TeacherSelectedPractice/SelectedFolderView.web";
import DataTable from "../../src/Student/DataTable.web";
import StudentSelectedPractice from "../../src/Student/components/SelectedPractice/StudentSelectedPractice.web";
import StudentCatalogue from "../../src/Student/StudentCatalogue.web";
import StudentClassList, {TabsPanel} from "../../src/Student/components/Classes/StudentClassList.web";
import StudentCustomContextMenu from "../../src/Student/components/SelectedPractice/StudentCustomContextMenu.web";
import LessonPreviewPage from "../../src/Teachers/components/TeacherSelectedPractice/LessonPreviewPage.web";
import PreviewStagePage from "../../src/Teachers/components/TeacherSelectedPractice/PreviewScreens/PreviewStagesPage.web";
import OpenEndedPreview from "../../src/Teachers/components/TeacherSelectedPractice/PreviewScreens/OpenEndedPreview.web";
import PollPreviewScreen from "../../src/Teachers/components/TeacherSelectedPractice/PreviewScreens/PollPreviewScreen.web";
import McqPreviewPage from "../../src/Teachers/components/TeacherSelectedPractice/PreviewScreens/McqPreviewPage.web";
import WordCloudPreview from "../../src/Teachers/components/TeacherSelectedPractice/PreviewScreens/WordCloudPreview.web";
import MultimediaPreviewScreen from "../../src/Teachers/components/TeacherSelectedPractice/PreviewScreens/MultimediaPreviewScreen.web";
import MatchingQuesPreview from "../../src/Teachers/components/TeacherSelectedPractice/PreviewScreens/MatchingQuesPreview.web";
import ChartPreview from "../../src/Teachers/components/TeacherSelectedPractice/PreviewScreens/ChartPreview.web";
import VennDiagramPreview from "../../src/Teachers/components/TeacherSelectedPractice/PreviewScreens/VennDiagramPreview.web";
import SharedSelectedPractice from "../../src/Teachers/components/SharedSelectedPractice.web";
import PopUp from "../../src/Teachers/SaveAnnotationPopup.web";
import { setStorageData } from "../../../../framework/src/Utilities";
const navigation = require("react-navigation");

const screenProps = {
  navigation: navigation,
  id: "Catalogue",
};

const deleteLibraryResponse={
  "message": "Delete successfully"
}

const findByTestID = (wrapper: ShallowWrapper<any>, testID: string) =>
wrapper.findWhere((node) => node.prop("data-testid") === testID).first();


const localStorageMock = (function() {
  let store:any = {};
  return {
    getItem: function(key:any) {
      return store[key] || null;
    },
    setItem: function(key:any, value:any) {
      store[key] = value
    },
    removeItem: function(key:any) {
      delete store[key];
    },
    clear: function() {
      store = {};
    }
  };
})();
const locationMock = (function() {
  let store:any = {};
  return {
    pathname: function(key:any) {
      return store[key] || null;
    },
    
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
});
Object.defineProperty(window, 'location', {
  value: locationMock
});
const feature = loadFeature(
  "./__tests__/features/catalogueweb-scenario.feature"
);

const mockAPICallPrivacyPolicy = jest.fn().mockImplementation(
  (
    instance: any,
    apiCallId: any,
    mockData: any = {},
    messageType: any = MessageEnum.RestAPIResponceSuccessMessage
  ) => {
    const messageRestApiCall = new Message(
      getName(MessageEnum.RestAPIResponceMessage)
    );
    messageRestApiCall.addData(
      getName(MessageEnum.RestAPIResponceDataMessage),
      messageRestApiCall.messageId
    );
    messageRestApiCall.addData(getName(messageType), mockData);
    instance[apiCallId] = messageRestApiCall.messageId;
    const { receive: mockResponse } = instance;
    mockResponse("test", messageRestApiCall);
  }
)

defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.clearAllMocks();
    window.localStorage.clear();
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: jest.fn().mockImplementation(query => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      }))
    });
    jest.spyOn(document, 'addEventListener');
    jest.spyOn(document, 'removeEventListener');
    beforeEach(() => {
      const mockEndContainer = {
        nodeType: 3,
        textContent: 'end',
        previousSibling: {
          textContent: 'middle',
          previousSibling: {
            textContent: 'start',
            previousSibling: null,
          },
        },
        parentNode: { nodeType: 1 },
      };
      const mockRange = {
        setStart: jest.fn(),
        setEnd: jest.fn(),
        commonAncestorContainer: {
          nodeName: "BODY",
          ownerDocument: document,
        },
        getBoundingClientRect: jest.fn().mockReturnValue({
          top: 10, 
          left: 10, 
          right: 50, 
          bottom: 40, 
          width: 40, 
          height: 30
        }),
        getClientRects: jest.fn().mockReturnValue([{
          top: 10, 
          left: 10, 
          right: 50, 
          bottom: 40, 
          width: 40, 
          height: 30
        }]),
        toString: jest.fn().mockReturnValue("mocked selected text"),
        extractContents: jest.fn().mockImplementation(() => {
          const frag = document.createDocumentFragment();
          const span = document.createElement('span');
          span.textContent = 'test';
          frag.appendChild(span);
          return frag;
        }),
        insertNode : jest.fn(),
        startContainer: { nodeType: 3, parentNode: { nodeType: 1 }, textContent: 'start' },
        endContainer: mockEndContainer,
      };
      const mockSelection = {
        rangeCount: 1,
        isCollapsed: false,
        getRangeAt: jest.fn(() => mockRange),
        addRange: jest.fn(),
        removeAllRanges: jest.fn(),
        collapse: jest.fn(),
        toString: () => "mocked selected text",
        type: "Range", 
        anchorNode: null,
        collapseToEnd: jest.fn(),  
      collapseToStart: jest.fn(), 
      removeRange: jest.fn(),  
        anchorOffset: 0,
        focusNode: null,
        focusOffset: 0,
        containsNode: jest.fn(),
        extend: jest.fn(),
        selectAllChildren: jest.fn(),
        deleteFromDocument: jest.fn(),
        setPosition: jest.fn(),
        setBaseAndExtent: jest.fn(),
        empty: jest.fn()
      };
      Object.defineProperty(window, 'getSelection', {
        value: jest.fn().mockReturnValue(mockSelection),
        writable: true
      });
    });
    
    beforeEach(() => {
      document.body.innerHTML = `
        <div>
          <span style="background-color: yellow">Highlighted text</span>
          <span>No style text</span>
          <span style="background-color: blue">Another highlight</span>
        </div>
      `;
    });
  });
  
  
  test("Catalogue component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("Catalogue loading", () => {
      wrapper = shallow(<Catalogue {...screenProps} />);
    });
    then("Catalogue will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("TeacherListPage component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("TeacherListPage loading", () => {
      wrapper = shallow(<TeacherListPage {...teacherListPagePropsMock} />);
    });
    then("TeacherListPage will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("CustomContextMenu component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let wrapper2: ShallowWrapper;
    let instance: Catalogue
    let catalogueInstance: Catalogue
    let message: Message;
    
    given("CustomContextMenu loading", () => {
      ((useMediaQuery as unknown) as jest.Mock).mockReturnValue(false);
      wrapper = shallow(<CustomContextMenu {...customContextMenuPropsMock} role={"Sub-Admins"} />);
      wrapper2 = shallow(<Catalogue id="" navigation={undefined} />);
    });
    then("CustomContextMenu will load with out errors", () => {
      expect(wrapper.exists()).toBeTruthy();
      instance = wrapper2.instance() as Catalogue
      catalogueInstance = wrapper2.instance() as Catalogue
    });
    then("CustomContextMenu menu items with ref being null are clicked", () => {
      const view: any = wrapper.find(`[data-test-id="preview-option"]`).at(0);
      const download: any = wrapper.find(`[data-test-id="download-option"]`).at(0);
      const share: any = wrapper.find(`[data-test-id="share-option"]`).at(0);
      const deleteOption: any = wrapper.find(`[data-test-id="delete-option"]`).at(0);
      catalogueInstance.handleOpenEditModal()
      catalogueInstance.handleCloseEditModal();
      jest.mock('react', () => {
        const originalReact: any = jest.requireActual('react');
        return {
          ...originalReact,
          useRef: jest.fn(() => ({ current: { src: 'abc' } })),
        };
      });
      instance.setState({role: "Sub-Admins"})
      view.simulate("click")
      view.simulate("mouseenter")
      view.simulate("mouseleave")
      download.simulate("mouseenter")
      download.simulate("mouseleave")
      share.simulate("mouseenter")
      share.simulate("mouseleave")
      deleteOption.simulate("mouseenter")
      deleteOption.simulate("mouseleave")
      expect(wrapper).toBeTruthy();
    });

    then("Catalouge API Call",()=>{
      const classResp = {
        data:[
          {
            id:1,
            attributes:{
              end_date:"2024-06-01"
            }
          },
          {
            id:2,
            attributes:{
              end_date:"2024-06-01"
            }
          }
        ]
      }
      const lessonDataResp = {
        "data": {
            "id": "2362",
            "type": "lesson",
            "attributes": {
                "lesson_name": "test",
                "lesson_objective": "vgir",
                "account_id": 507,
                "teacher_classes_id": 218,
                "start_time": null,
                "end_time": null,
                "start_date": "17/07/2024",
                "end_date": "26/07/2024",
                "lesson_code": "lesson57285965",
                "lesson_status": "pending",
                "status": "Incomplete",
                "live_lesson": false,
                "shared": false,
                "shared_library_name": null,
                "shared_library_type": null,
                "downloaded": false,
                "created_at": "2024-07-01T17:07:11.235Z",
                "updated_at": "2024-07-01T17:17:54.058Z",
                "lesson_attachment": 'bvieih',
                "class_name": "C Class",
                "total_stages": 0,
                "images": null,
                "size": 0.0,
                "object_type": "lesson",
                "teacher_class": {
                    "data": {
                        "id": "218",
                        "type": "teacher_class",
                        "attributes": {
                            "class_name": "C Class",
                            "class_code": "851383505921",
                            "start_date": "2024-06-26",
                            "end_date": "2024-06-30",
                            "class_status": "Incomplete",
                            "created_at": "2024-06-26T09:42:01.393Z",
                            "updated_at": "2024-06-26T09:42:01.393Z",
                            "attachment": null,
                            "full_name": null,
                            "student_count": null,
                            "teacher_id": 507
                        }
                    }
                },
                "teacher_class_attributes": {
                    "id": 218,
                    "class_name": "C Class",
                    "account_id": 507,
                    "created_at": "2024-06-26T09:42:01.393Z",
                    "updated_at": "2024-06-26T09:42:01.393Z",
                    "class_id": null,
                    "class_code": "851383505921",
                    "class_status": "Incomplete",
                    "start_date": "2024-06-26",
                    "end_date": "2024-06-30"
                },
                "user_groups_attributes": [],
                "lesson_stages_attributes": [],
                "add_notes_attributes": [],
                "lesson_markup_tools_attributes": [],
                "calendar_events_attributes": [],
                "lesson_student_answers_attributes": [],
                "student_lesson_libraries_attributes": [],
                "account_downloads_attributes": []
            }
        }
      }

      const assignmentDataResp = {
        "data": {
            "id": "538",
            "type": "assignments",
            "attributes": {
                "teacher_classes_id": 218,
                "assignment_name": "fyyghkjll",
                "start_date": "02/07/2024",
                "end_date": "01/07/2024",
                "start_time": null,
                "end_time": null,
                "teacher_id": 507,
                "assignment_status": "pending",
                "status": "incomplete",
                "details": "tsrdfghjiop",
                "shared": false,
                "downloaded": false,
                "created_at": "2024-07-02T05:31:03.695Z",
                "updated_at": "2024-07-02T11:15:06.990Z",
                "assignment_stage_name": null,
                "sub_stage_name": null,
                "assignment_attachment": 'vieh',
                "class_name": "C Class",
                "total_stage": 0,
                "days_left": 0,
                "size": 0.0,
                "object_type": "assignment",
                "assignment_markup_tools": {
                    "data": []
                },
                "student_answers": [],
                "folders": [],
                "management_folders": [],
                "account_downloads": []
            }
        }
      }


      const quizDataResp = {
        "data": {
            "id": "747",
            "type": "quizzes",
            "attributes": {
                "teacher_classes_id": 218,
                "quiz_name": "Quiz DT1",
                "start_date": "02/07/2024",
                "end_date": "05/07/2024",
                "start_time": null,
                "end_time": null,
                "quiz_code": "quiz78460577",
                "live_quiz": false,
                "details": "lorem 1",
                "quiz_status": "pending",
                "status": "incomplete",
                "add_to_calendar": false,
                "shared": false,
                "shared_library_name": null,
                "shared_library_type": null,
                "downloaded": false,
                "created_at": "2024-07-02T08:56:40.505Z",
                "updated_at": "2024-07-02T16:44:48.508Z",
                "due_date": 1,
                "quiz_attachment": 'vhoe',
                "class_name": "C Class",
                "total_stage": 0,
                "size": 0.0,
                "object_type": "quiz",
                "quiz_markup_tools": {
                    "data": []
                }
            }
        }
      }

      
      catalogueInstance.setState({editLessonName: '',editClassName: "123",editStartDate:'12/05/2024', editDueDate:"12/06/2024"})
      catalogueInstance.validateEditFuncLibrary()
      catalogueInstance.setState({editLessonName: 'dtrtyug',editClassName: "Select Class",editStartDate:'12/05/2024', editDueDate:"12/06/2024"})
      catalogueInstance.validateEditFuncLibrary()
      catalogueInstance.setState({editLessonName: 'dtrtyug',editClassName: "123",editStartDate:'', editDueDate:"12/06/2024"})
      catalogueInstance.validateEditFuncLibrary()
      catalogueInstance.setState({editLessonName: 'dtrtyug',editClassName: "123",editStartDate:'12/05/2024', editDueDate:""})
      catalogueInstance.validateEditFuncLibrary()

      catalogueInstance.editFuncMyLibraryLesson('12');

      catalogueInstance.setState({editLessonName: 'dtrtyug',editClassName: "4567",editStartDate:'12/05/2024', editDueDate:"12/06/2024"})
      catalogueInstance.validateEditFuncLibrary()

      catalogueInstance.editFuncMyLibraryLesson('12');

      const responceMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      catalogueInstance.apiEditLibraryCallId = responceMessage.messageId;
      catalogueInstance.handleEditMyLibrary(catalogueInstance.apiEditLibraryCallId,lessonDataResp,'')
      responceMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        responceMessage.messageId
      )
  
      responceMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        lessonDataResp
      );

      runEngine.sendMessage(responceMessage.id, responceMessage);
      
      catalogueInstance.viewMyLibraryLesson('123');
      const responceLessonViewMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
        );
        catalogueInstance.apiShowLessonCallId = responceLessonViewMessage.messageId;
        catalogueInstance.handleUploadCheck({data:{attributes:{lesson_attachment:new File([],'')}}})
        catalogueInstance.handleShowLessonResponse(catalogueInstance.apiShowLessonCallId,lessonDataResp,'')
        responceLessonViewMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        responceLessonViewMessage.messageId
      )
      
      responceLessonViewMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        lessonDataResp
      );
      runEngine.sendMessage(responceLessonViewMessage.id, responceLessonViewMessage);



      catalogueInstance.viewMyLibraryAssignment('123');
      const responceAssignmentViewMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
        );
        catalogueInstance.apiShowAssignmentCallId = responceAssignmentViewMessage.messageId;
        catalogueInstance.handleShowAssignmentResponse(catalogueInstance.apiShowAssignmentCallId,assignmentDataResp,'')
        responceAssignmentViewMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        responceAssignmentViewMessage.messageId
      )
      
      responceAssignmentViewMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        assignmentDataResp
      );
      runEngine.sendMessage(responceAssignmentViewMessage.id, responceAssignmentViewMessage);


      catalogueInstance.getClassesData();
      const respMessageClass = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
        );
        catalogueInstance.getClassesDataApiCallId = respMessageClass.messageId;
        catalogueInstance.handleGetClasslistData(catalogueInstance.apiShowAssignmentCallId,[{}],'')
        respMessageClass.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        respMessageClass.messageId
      )
      
      respMessageClass.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        lessonDataResp
      );
      runEngine.sendMessage(respMessageClass.id, respMessageClass);



      catalogueInstance.handleLessonNameChange({target:{value:"cvje"}} as any)
      catalogueInstance.handleLessonObjectiveChange({target:{value:"cvje"}} as any)
      catalogueInstance.handleEditClassChange({target:{value:"cvje"}} as any)
      catalogueInstance.handleEditStartDateChange("12/06/2023")
      catalogueInstance.handleEditDueDateChange("12/06/2025")
      catalogueInstance.handleEditUploadIcon({path:"fyguil"})


      catalogueInstance.viewMyLibraryQuiz('123');
      catalogueInstance.handleUploadCheck({data:{attributes:{lesson_attachment:null}}})
      catalogueInstance.handleUploadCheck({data:{attributes:{lesson_attachment:new File([],'')}}})
      const responceQuizViewMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
        );
        catalogueInstance.apiShowQuizCallId = responceQuizViewMessage.messageId;
        catalogueInstance.handleShowQuizResponse(catalogueInstance.apiShowQuizCallId,quizDataResp,'')
        responceQuizViewMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        responceQuizViewMessage.messageId
      )
      
      responceQuizViewMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        quizDataResp
      );
      runEngine.sendMessage(responceQuizViewMessage.id, responceQuizViewMessage);

      catalogueInstance.editFuncMyLibraryQuiz('123');
      const responceQuizEditMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      catalogueInstance.apiUpdateQuizCallId = responceQuizEditMessage.messageId;
      catalogueInstance.handleEditMyLibraryQuiz(catalogueInstance.apiUpdateQuizCallId,quizDataResp,'')
      responceQuizEditMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        responceQuizEditMessage.messageId
      )
      
      responceQuizEditMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {data:{}}
      );
      runEngine.sendMessage(responceQuizEditMessage.id, responceQuizEditMessage);

      catalogueInstance.setState({editLessonName: '',editClassName: "123",editStartDate:'12/05/2024', editDueDate:"12/06/2024"})
      catalogueInstance.validateEditFuncLibrary()
      catalogueInstance.setState({editLessonName: 'dtrtyug',editClassName: "Select Class",editStartDate:'12/05/2024', editDueDate:"12/06/2024"})
      catalogueInstance.validateEditFuncLibrary()
      catalogueInstance.setState({editLessonName: 'dtrtyug',editClassName: "123",editStartDate:'', editDueDate:"12/06/2024"})
      catalogueInstance.validateEditFuncLibrary()
      catalogueInstance.setState({editLessonName: 'dtrtyug',editClassName: "123",editStartDate:'12/05/2024', editDueDate:""})
      catalogueInstance.validateEditFuncLibrary()

      catalogueInstance.editFuncMyLibraryAssignment('123');

      catalogueInstance.setState({editLessonName: 'dtrtyug',editClassName: "4567",editStartDate:'12/05/2024', editDueDate:"12/06/2024"})
      catalogueInstance.editFuncMyLibraryAssignment('123')

      catalogueInstance.editFuncMyLibraryAssignment('123');
      const responceAssignmentEditMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      catalogueInstance.apiUpdateAssignmentCallId = responceAssignmentEditMessage.messageId;
      catalogueInstance.handleEditMyLibraryQuiz(catalogueInstance.apiUpdateAssignmentCallId,assignmentDataResp,'')
      responceAssignmentEditMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        responceAssignmentEditMessage.messageId
      )
      
      responceAssignmentEditMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {data:{}}
      );
      runEngine.sendMessage(responceAssignmentEditMessage.id, responceAssignmentEditMessage);


      catalogueInstance.getClassesData();
      const respCommentData = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      respCommentData.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        respCommentData.messageId
      )
      respCommentData.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        classResp
      );
      catalogueInstance.getCommentDataCallId = respCommentData.messageId;
      catalogueInstance.handleCommentDataResponse(catalogueInstance.getCommentDataCallId, {
        data: [{
          id: '2346',
          attributes: {
            comment_description: "veve",
            horizontal: "22",
            vertical: "11",
            account: { data: { attributes: { full_name: "vevw" } } }
          },
          created_at: "12/08/2024",
          lesson_markup_tools_id: "12212"
        }]
      }, '')

      runEngine.sendMessage(respCommentData.id, respCommentData);

      const receivedErrReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
    
      receivedErrReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedErrReqApiMessage.messageId
      );
    
      receivedErrReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          error: 'Request size exceeds the 2 GB limit.'
        }
      );
      instance.apiUpdateAssignmentCallId = receivedErrReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedErrReqApiMessage);
      instance.receive("from", message);
    })

  });

  test("CustomContextMenu component is loaded on large screen", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("CustomContextMenu loading", () => {
      ((useMediaQuery as unknown) as jest.Mock).mockReturnValue(true);

      wrapper = shallow(<CustomContextMenu {...customContextMenuPropsMock} role={"Sub-Admins"} />);
    });
    then("Optimal modal should be shown", () => {

      
       wrapper.find('[data-test-id="preview-option"]').simulate('click');

      
      
    });
  });

  test("CustomTable component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("CustomTable loading", () => {
      wrapper = shallow(<CustomTable {...customTablePropsMock} />);
    });
    then("CustomTable will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("CustomTable functions are executed with out errors", () => {
      wrapper.find(`[data-test-id="action-icon"]`).at(0).simulate("click", { preventDefault: jest.fn() })

      const contentMenu: any = wrapper.find(`[data-test-id="context-menu"]`)

      const handleCloseContextMenu: any = contentMenu.prop("handleCloseContextMenu")
      handleCloseContextMenu({ preventDefault: jest.fn() });
      expect(wrapper).toBeTruthy();
    });
  });
  test("DeleteEntryModal component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("DeleteEntryModal loading", () => {
      wrapper = shallow(<DeleteEntryModal {...deleteEntryModalPropsMock} />);
    });
    then("DeleteEntryModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("DeleteEntryModal with assignment as title will load with out errors", () => {
      wrapper = shallow(<DeleteEntryModal {...deleteEntryModalAssignmentsPropsMock} />);
      expect(wrapper).toBeTruthy();
    });
    then("DeleteEntryModal with quiz as title will load with out errors", () => {
      wrapper = shallow(<DeleteEntryModal {...deleteEntryModalQuizPropsMock} />);
      expect(wrapper).toBeTruthy();
    });
  });
  test("SelectedPractice component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("SelectedPractice loading", () => {

      
      ((useMediaQuery as unknown) as jest.Mock).mockReturnValue(true);
      wrapper = shallow(<SelectedPractice {...selectedPracticePropsMock} />);
    });
    then("SelectedPractice will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });

  test("SelectedPractice component load on large screen", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("SelectedPractice loading", () => {
      ((useMediaQuery as unknown) as jest.Mock).mockReturnValue(false);
      wrapper = shallow(<SelectedPractice {...selectedPracticePropsMock} />);
    });
    then("SelectedPractice will load with container", () => {
      expect(wrapper.find(Grid).first().prop('container')).toBe(true);
    });
  });
  test("ShareLinkModal component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("ShareLinkModal loading", () => {
      wrapper = shallow(<ShareLinkModal {...shareLinkModalPropsMock} />);
    });
    then("ShareLinkModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("SelectedClass component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("SelectedClass loading", () => {
      wrapper = shallow(<SelectedClass {...selectedClassPropsMock} />);
    });
    then("SelectedClass will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("ClassList component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("ClassList loading", () => {
      wrapper = shallow(<ClassList {...classListPropsMock} />);
    });
    then("ClassList will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("DataTable component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("DataTable loading", () => {
      wrapper = shallow(<DataTable {...dataTablePropsMock} />);
    });
    then("DataTable will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("DataTable functions are executed with out errors", () => {
      wrapper.find(`[data-test-id="action-icon"]`).at(0).simulate("click", { preventDefault: jest.fn() })

      const contentMenu: any = wrapper.find(`[data-test-id="context-menu"]`)

      const handleCloseContextMenu: any = contentMenu.prop("handleCloseContextMenu")
      handleCloseContextMenu({ preventDefault: jest.fn() });
      wrapper.find(`[data-test-id="action-icon"]`).at(0).simulate("click", { preventDefault: jest.fn() })
      const handleCloseAddNotesModal:any = contentMenu.prop("handleCloseAddNotesModal")
      handleCloseAddNotesModal()
      const handleOpenAddNotesModal:any=contentMenu.prop("handleOpenAddNotesModal")
      handleOpenAddNotesModal({value:"Edit",id:"1", name:"Lesson 1"})
      expect(wrapper).toBeTruthy();
    });
  });
  test("CatalogueController component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: CatalogueController;
    let studentWrapper: CatalogueController
    let message: Message;

    interface ClassItem {
      id: string;
      name: string;
      attachment?: string; 
    }
    
    interface State {
      classes: ClassItem[];
    }
    given("CatalogueController loading", () => {
      wrapper = shallow(<Catalogue {...screenProps} />);
      instance = wrapper.instance() as CatalogueController;
      studentWrapper = wrapper.instance() as CatalogueController
    });
    then("getTeacherList API will load with out errors", () => {
      instance.getTeacherList();
      instance.myDownload(23, 'lesson');
      instance.myDownload(24, 'assignments');
      instance.myDownload(25, 'quizzes');
      window.localStorage.setItem("authToken", "token");
      window.localStorage.setItem("role", "Sub-Admins");
      expect(window.localStorage.getItem("role")).toBe(Roles.SUB_ADMIN)
      instance.componentDidMount()

      window.localStorage.setItem("role", "Student");
      expect(window.localStorage.getItem("role")).toBe(Roles.STUDENT)
      instance.componentDidMount()
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        getTeacherListResponseMock
      );
      instance.apiTeacherDataCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("pageLimit")).toEqual(1);
      expect(wrapper.state("teachersList")).toEqual(teachersStateMock);
    });
    then("getTeacherList API will load with errors", () => {
      instance.getTeacherList();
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
        { errors: "Not found" }
      );
      instance.apiTeacherDataCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("pageLimit")).toEqual(1);
    });
    then("getTeacherClasses API will load with out errors", () => {
      instance.getTeacherClasses("1");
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
      expect(wrapper.state("classes")).toEqual(classesStateMock);
    });
    then("getPracticeTableData Lessons API will load with out errors", () => {
      instance.getPracticeTableData("Lessons", 1);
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
        getPracticeTableDataLessonsResponseMock
      );
      instance.apiLessonsCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("practiceData")).toEqual(lessonData);
    });
    then("getPracticeTableData Lessons API will load with errors", () => {
      instance.getPracticeTableData("Lessons", 1);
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
        { errors: "Not found" }
      );
      instance.apiLessonsCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("pageLimitPractice")).toEqual(1);
    });
    then("mydownload API will load with errors", () => {
      instance.getPracticeTableData("Lessons", 1);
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
        { errors: "Not found" }
      );
      instance.mydownloadApiId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("pageLimitPractice")).toEqual(1);
    });
    then(
      "getPracticeTableData Assignments API will load with out errors",
      () => {
        instance.getPracticeTableData("Assignments");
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
          getPracticeTableDataAssignmentsResponseMock
        );
        instance.apiAssignmentsCallId = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Unit Test", receivedReqApiMessage);
        instance.receive("from", message);
        expect(wrapper.state("practiceData")).toEqual(assignmentData);
      }
    );
    then(
      "getPracticeTableData Assignments API will load with errors",
      () => {
        instance.getPracticeTableData("Assignments");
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
          { errors: "Not found" }
        );
        instance.apiAssignmentsCallId = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Unit Test", receivedReqApiMessage);
        instance.receive("from", message);
        expect(wrapper.state("pageLimitPractice")).toEqual(1);
      }
    );
    then("getPracticeTableData Quizzes API will load with out errors", () => {
      instance.getPracticeTableData("Quizzes");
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
        getPracticeTableDataQuizzesResponseMock
      );
      instance.apiQuizzesCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("pageLimitPractice")).toEqual(4);
    });

    then("deleteTableData Quizz API will load with out errors", () => {
      wrapper.setState(quizInitialState);
      instance.deleteTableData("1");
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
        { id: 1 }
      );
      instance.apiDeleteQuizCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("practiceData")).toEqual(afterDeleteQuizState);
    });
    then("getPracticeTableData Quizzes API will load with errors", () => {
      instance.getPracticeTableData("Quizzes");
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
        { errors: "not found" }
      );
      instance.apiQuizzesCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("pageLimitPractice")).toEqual(1);
    });
    then("pushLocation will push location in array", () => {
      instance.locations = [];
      instance.pushLocation("Location 1");
      expect(instance.locations[0]).toEqual("Location 1");
    });
    then("peekLocation will get the top element in array", () => {
      instance.peekLocation();
      expect(instance.peekLocation()).toEqual("Location 1");
    });
    then("popLocation will pop location from array", () => {
      instance.popLocation();
      expect(instance.locations).toEqual([]);
    });
    then("handlePageChange will execute without error", () => {
      instance.handlePageChange({}, 1);
      expect(wrapper.state("pageNo")).toEqual(1);
    });
    then("handleSearchInput will execute without error", () => {
      instance.handleSearchInput({ target: { value: "Test" } });
      expect(wrapper.state("searchInput")).toEqual("Test");
    });
    then("handleSearchInputTable will execute without error", () => {
      instance.handleSearchInputTable({ target: { value: "Test Table" } });
      expect(wrapper.state("tableSearchInput")).toEqual("Test Table");
    });
    then("handlePracticePageChange will execute without error", () => {
      instance.setState({role:Roles.SUB_ADMIN})
      instance.handlePracticePageChange({}, 1);
      expect(wrapper.state("pageNo")).toEqual(1);
      instance.setState({role:Roles.STUDENT})
      instance.handlePracticePageChange({}, 1);
    });
    then("selectedPractice will execute without error", () => {
      instance.setState({role:Roles.SUB_ADMIN})
      instance.selectedPractice("Lessons");
      expect(wrapper.state("render")).toEqual("Selected Practice");
      instance.setState({role:Roles.STUDENT})
      instance.selectedPractice("Lessons");
    });
    then("getClassListForTeacherRole API will load with out errors", () => {
      instance.getTeacherLibraryData(1);
      window.localStorage.setItem("role", "Sub-Admins");
      expect(window.localStorage.getItem("role")).toBe(Roles.SUB_ADMIN)
      instance.componentDidMount()

      window.localStorage.setItem("role", "Teacher");
      expect(window.localStorage.getItem("role")).toBe(Roles.TEACHER)
      instance.componentDidMount()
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
      instance.apiGetTeacherLibraryCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("pageNoTeacherClassesLimit")).toEqual(1);
      expect(wrapper.state("classes")).toEqual(newClassesState);
    });
    then("API call handleGetTeacherLibraryDataResponse is unsuccessfull", () => {
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { message: "data not found" }
      );

      instance.apiGetTeacherLibraryCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      expect(wrapper.state("pageNoTeacherClassesLimit")).toEqual(0);
    });
    then("selectedPracticeForTeacherRole will execute without error", () => {
      window.localStorage.setItem("teacherId", "1");
      instance.selectedPracticeForTeacher("Lessons");
      expect(wrapper.state("render")).toEqual("Selected Practice");
    });
    then("handleClassSearchInput will execute without error", () => {
      instance.handleClassSearchInput("Test");
      expect(wrapper.state("searchInput")).toEqual("Test");
    });
    then("handleSearchInputTableForTeacher will execute without error", () => {
      instance.handleSearchInputTableForTeacher("Test");
    });
    then("handleTeacherClassPageChange will execute without error", () => {
      instance.handleTeacherClassPageChange({},1);
      expect(wrapper.state("pageNoTeacherClasses")).toEqual(1);
    });
    then("handleTeacherClassPageChange will execute without error", () => {
      instance.handleLessonPageChange({},1);
      expect(wrapper.state("pageNoPractice")).toEqual(1);
    });
    then("selectedPracticeForTeacherRole will execute without error", () => {
      window.localStorage.setItem("teacherId", "1");
      instance.selectedPracticeForTeacherRole({},"Lessons");
      expect(wrapper.state("render")).toEqual("Selected Class");
    });
    then("createLessonFolder  API will load with out errors", () => {
      instance.createLessonFolder("Maths");
      window.localStorage.setItem("authToken", "token");

      const receivedEReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedEReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedEReqApiMessage.messageId
      );

      receivedEReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          error: 'Request size exceeds the 2 GB limit.'
        }
      );
      instance.apiCreateLessonFolderCallId = receivedEReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedEReqApiMessage);
      instance.receive("from", message);


      
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        createLessonFolderResponseMock
      );
      instance.apiCreateLessonFolderCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });
    then("moveLessonToFolder  API will load with out errors", () => {
      instance.setState({currentLocation:"Lessons"})
      instance.moveLessonToFolder("1","28");
      instance.setState({currentLocation:"Quizzes"})
      instance.moveLessonToFolder("1","28");
      instance.setState({currentLocation:"Assignments"})
      instance.moveLessonToFolder("1","28");
      instance.handleCloseLimitSnackbar();
      window.localStorage.setItem("authToken", "token");

      const receivedErrorReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedErrorReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedErrorReqApiMessage.messageId
      );

      receivedErrorReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          error: "Request size exceeds the 2 GB limit.",
        }
      );
      instance.apiMoveLessonCallId = receivedErrorReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedErrorReqApiMessage);
      instance.receive("from", message);


      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        moveLessonToFolderResponseMock
      );
      instance.apiMoveLessonCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });
    then("handleOpenAddFolderModal will execute without errors", ()=>{
      instance.handleOpenAddFolderModal("","Add","")
      instance.setState({openAddFolderModal:true})
    })
    then("handleChangeFolderInput will execute without errors", ()=>{
      instance.handleChangeFolderInput("Maths")
      // instance.setState({folderName:{}})
    })
    then("handleOpenMoveConfirmationPopUp will execute without errors", ()=>{
      instance.handleOpenMoveConfirmationPopUp()
      instance.setState({openMoveConfirmationPopup:true})
    })
    then("handleCloseSuccessPopup will execute without errors", ()=>{
      instance.handleCloseSuccessPopup()
      instance.setState({openMoveSuccessPopup:false})
      instance.handleCloseFolderList()
      instance.getLessonFolderListByClass("Lessons")
    })
    then("getFolderList API will load with out errors", () => {
      instance.setState({currentLocation:"Lessons"})
      instance.getFolderList();
      instance.setState({currentLocation:"Quizzes"})
      instance.getFolderList();
      instance.setState({currentLocation:"Assignments"})
      instance.getFolderList();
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
        getFolderListResponseMock
      );
      instance.apiFolderListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("folderList")).toEqual(folderListStateMock);
    });
    then("handleOpenFolderList will execute withour errors", ()=>{
      instance.handleOpenFolderList({preventDefault: jest.fn()})
      instance.setState({
        openFolderList:true
      })
    })
    then("handleCloseFolderList will execute withour errors", ()=>{
      instance.handleCloseFolderList()
      instance.setState({
        openFolderList:false
      })
    })
    then("handleSetFolderId will execute withour errors", ()=>{
      instance.handleSetFolderId("1")
      instance.setState({
        folderId:"1"
      })
    })
    then("getLessonFolderList API will load with out errors", () => {
      instance.getLessonFolderListByClass("Lessons",1);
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
        getLessonsFolderForTeacherRoleResponseMock
      );
      instance.getLessonFolderListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("practiceData")).toEqual(lessonData2);
    });
    then("handleFolderNameSearchInput will execute without error", () => {
      instance.handleFolderNameSearchInput({target:{value:"Test"}});
      expect(wrapper.state("folderSearchInput")).toEqual("Test");
    });
    then("deleteLessonFolder API will load with out errors", () => {
      instance.setState({currentLocation:"Lessons"})
      instance.deleteLessonFolder("1","lesson");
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
        { message: "Delete successfully" }
      );
      instance.apiDeleteLessonFolderCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("pageNoPractice")).toEqual(1);
      expect(wrapper.state("successBarData")).toEqual({
        message:"Deleted successfully!",
        type:"success"
      })
    });
    then("showLessonsForSelectedFolder will execute without error", ()=>{
        instance.showLessonsForSelectedFolder("folder name","1")
        expect(wrapper.state("currentLocation")).toEqual("folder name")
        expect(wrapper.state("render")).toEqual("Selected folder")
    });
    then("redirect to library will execute without error", () => {
        instance.setState({
          render:"Classes"
        });
      instance.redirectForTeacherRole("Library");
    });
    then("redirect to selected practice will execute without error", () => {
      instance.locations = [
        { breadcrumbDisplayName: 'Location 1', renderView: 'SOME_OTHER_VIEW' },
        { breadcrumbDisplayName: 'Location 2', renderView: 'ANOTHER_VIEW' },
        { breadcrumbDisplayName: 'Location 3', renderView: 'Lessons' },
      ];
      instance.redirectForTeacherRole("Selected Practice");
      expect(instance.state.render).toEqual("Selected Practice");
      expect(instance.state.currentLocation).toEqual('Location 2');
    });
    then("redirect to selected practice from folder view will execute without error", () => {
      instance.locations = [
        { breadcrumbDisplayName: 'Location 1', renderView: 'SOME_OTHER_VIEW' },
        { breadcrumbDisplayName: 'Location 2', renderView: 'ANOTHER_VIEW' },
        { breadcrumbDisplayName: 'Location 3', renderView: 'Lessons' },
        { breadcrumbDisplayName: 'Location 4', renderView: 'Selected folder' },
        { breadcrumbDisplayName: 'Location 5', renderView: 'folder view' },
      ];
      instance.redirectForTeacherRole("Selected Practice");
      expect(instance.state.render).toEqual("Selected Practice");
      expect(instance.state.currentLocation).toEqual('Location 4');
    });
  then("redirect to selected class will execute without error", () => {
    instance.locations = [
      { breadcrumbDisplayName: 'Location 1', renderView: 'SOME_OTHER_VIEW' },
      { breadcrumbDisplayName: 'Location 2', renderView: 'ANOTHER_VIEW' },
      { breadcrumbDisplayName: 'Location 3', renderView: 'Lessons' },
    ];
    instance.redirectForTeacherRole("Selected Class");
    expect(instance.state.render).toEqual("Selected Class");
    expect(instance.state.currentLocation).toEqual('Location 2');
});
then("redirect to selected class from folder will execute without error", () => {
  instance.locations = [
    { breadcrumbDisplayName: 'Location 1', renderView: 'SOME_OTHER_VIEW' },
    { breadcrumbDisplayName: 'Location 2', renderView: 'ANOTHER_VIEW' },
    { breadcrumbDisplayName: 'Location 3', renderView: 'Lessons' },
    { breadcrumbDisplayName: 'Location 4', renderView: 'Selected folder' },
    { breadcrumbDisplayName: 'Location 5', renderView: 'folder view' },
  ];
  instance.redirectForTeacherRole("Selected Class");
  expect(instance.state.render).toEqual("Selected Class");
  expect(instance.state.currentLocation).toEqual('Location 3');
});
then("redirect to shared library will execute without error", () => {
  instance.setState({
    render:"Classes"
  });
  instance.redirectForTeacherRole("Public Library");
});
then("redirect to selected folder from folder will execute without error", () => {
  instance.locations = [
    { breadcrumbDisplayName: 'Location 1', renderView: 'SOME_OTHER_VIEW' },
    { breadcrumbDisplayName: 'Location 2', renderView: 'ANOTHER_VIEW' },
    { breadcrumbDisplayName: 'Location 3', renderView: 'Lessons' },
    { breadcrumbDisplayName: 'Location 4', renderView: 'Selected folder' },
    { breadcrumbDisplayName: 'Location 5', renderView: 'folder view' },
  ];
  instance.redirectForTeacherRole("folder view");
  expect(instance.state.render).toEqual("Selected folder");
  // expect(instance.state.currentLocation).toEqual('Location 2');
});
then("getLessonListByFolder API will load with out errors", () => {
  instance.setState({practiceData:{
    type: "Lessons",
    data: [
      { id: "1", name: "Item 1", status: "Complete", stages:1,createdOn:"",updatedOn:"" },
      { id: "2", name: "Item 2", status: "Complete", stages:1,createdOn:"",updatedOn:"" },
    ],
  }})
  instance.getLessonListByFolder("Maths",1);
  instance.setState({practiceData:{
    type: "Assignments",
    data: [
      { id: "1", name: "Item 1", status: "Complete", stages:1,createdOn:"",updatedOn:"" },
      { id: "2", name: "Item 2", status: "Complete", stages:1,createdOn:"",updatedOn:"" },
    ],
  }})
  instance.getLessonListByFolder("Maths",1);
  instance.setState({practiceData:{
    type: "Quizzes",
    data: [
      { id: "1", name: "Item 1", status: "Complete", stages:1,createdOn:"",updatedOn:"" },
      { id: "2", name: "Item 2", status: "Complete", stages:1,createdOn:"",updatedOn:"" },
    ],
  }})
  instance.getLessonListByFolder("Maths",1);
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
    getLessonListByFolderResponsePropsMock
  );
  instance.getLessonListByFolderApiCallId = receivedReqApiMessage.messageId;
  runEngine.sendMessage("Unit Test", receivedReqApiMessage);
  instance.receive("from", message);
  expect(wrapper.state("lessons")).toEqual(lessonsMock);
});
then("moveOutLessonApi  API will load with out errors", () => {
  instance.moveOutLessonApi("1","lesson");
  window.localStorage.setItem("authToken", "token");

  const receivedErrReqApiMessage = new Message(
    getName(MessageEnum.RestAPIResponceMessage)
  );

  receivedErrReqApiMessage.addData(
    getName(MessageEnum.RestAPIResponceDataMessage),
    receivedErrReqApiMessage.messageId
  );

  receivedErrReqApiMessage.addData(
    getName(MessageEnum.RestAPIResponceSuccessMessage),
    {
      error: 'Request size exceeds the 2 GB limit.'
    }
  );
  instance.apiMoveOutLessonCallId = receivedErrReqApiMessage.messageId;
  runEngine.sendMessage("Unit Test", receivedErrReqApiMessage);
  instance.receive("from", message);


  const receivedReqApiMessage = new Message(
    getName(MessageEnum.RestAPIResponceMessage)
  );

  receivedReqApiMessage.addData(
    getName(MessageEnum.RestAPIResponceDataMessage),
    receivedReqApiMessage.messageId
  );

  receivedReqApiMessage.addData(
    getName(MessageEnum.RestAPIResponceSuccessMessage),
    moveOutApiResponsePropsMock
  );
  instance.apiMoveOutLessonCallId = receivedReqApiMessage.messageId;
  runEngine.sendMessage("Unit Test", receivedReqApiMessage);
  instance.receive("from", message);
});
then("handleCloseDeleteModal will execute withour errors", ()=>{
  instance.handleCloseDeleteModal()
  instance.setState({
    openDeleteConfirmationModal:false
  })
})
then("handleOpenDeleteModal will execute withour errors", ()=>{
  instance.handleOpenDeleteModal()
  instance.setState({
    openDeleteConfirmationModal:true
  })
})
then("handleShowFolderPageChange will execute without error", () => {
  instance.handleShowFolderPageChange({},1);
  expect(wrapper.state("pageNoShowFolder")).toEqual(1);
});
then("handleFolderLessonSearchInput will execute without error", () => {
  instance.handleFolderLessonSearchInput("Test");
  expect(wrapper.state("showFolderLessonSearch")).toEqual("Test");
});
then("getStudentClassList API will load with out errors", () => {
  instance.getStudentClassList();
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
    studentClassRepsonse
  );
  instance.apiStudentClassListCallId = receivedReqApiMessage.messageId;
  runEngine.sendMessage("Unit Test", receivedReqApiMessage);
  instance.receive("from", message);
});
when("getStudentClassList API will load with attachment", () => {
  instance.getStudentClassList();
  const receivedReqApiMessage = new Message(
    getName(MessageEnum.RestAPIResponceMessage)
  );

  receivedReqApiMessage.addData(
    getName(MessageEnum.RestAPIResponceDataMessage),
    receivedReqApiMessage.messageId
  );

  receivedReqApiMessage.addData(
    getName(MessageEnum.RestAPIResponceSuccessMessage),
    studentClassRepsonseAttachment
  );
  instance.apiStudentClassListCallId = receivedReqApiMessage.messageId;
  runEngine.sendMessage("Unit Test", receivedReqApiMessage);
  instance.receive("from", message);
});
then("I will get response of classes without attachment", () => {
  const classes = wrapper.state("classes") as unknown as ClassItem[];

  classes.forEach(classItem => {
    expect(classItem.attachment).toBeUndefined();
  });
});
then("selectedLessons will execute without error", () => {
  instance.selectedLessons("1",false,"lesson");
  expect(wrapper.state("currentLocation")).toEqual("Documents");
  expect(wrapper.state("render")).toEqual("Selected Lesson");
});
then("getStages API will load with out errors", () => {
  instance.setState({currentLocation:"Lessons"})
  instance.getStages("1","lesson");
  instance.setState({currentLocation:"Assignments"})
  instance.getStages("1","quiz");
  instance.setState({currentLocation:"Quizzes"})
  instance.getStages("1","assignment");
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
    getStagesResponseMock
  );
  instance.apiGetStagesForLesson = receivedReqApiMessage.messageId;
  runEngine.sendMessage("Unit Test", receivedReqApiMessage);
  instance.receive("from", message);
  expect(wrapper.state("stages")).toEqual(stagePropsMock)
  expect(wrapper.state("pageNoStage")).toEqual(0)
});
then("nextStage will execute without error", ()=>{
  instance.nextStage();
})
then("prevStage will execute without error", ()=>{
  instance.prevStage();
})
then("generateLink will execute without errors",()=>{
 instance.generateLink("1")
})
then("selectedSharedPractice will execute without error", ()=>{
  instance.selectedSharedPractice("Lessons")
})
then("getSharedPracticeListing API will load with out errors", () => {
  instance.getSharedPracticeListing("Lessons");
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
    getSharedListingResponseMock
  );
  instance.apiSharedLessonListingCallId = receivedReqApiMessage.messageId;
  runEngine.sendMessage("Unit Test", receivedReqApiMessage);
  instance.receive("from", message);
});
then("getSharedPracticeListing API for Quizzes will load with out errors", () => {
  instance.getSharedPracticeListing("Quizzes");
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
    getSharedListingResponseMock
  );
  instance.apiSharedQuizListingCallId = receivedReqApiMessage.messageId;
  runEngine.sendMessage("Unit Test", receivedReqApiMessage);
  instance.receive("from", message);
});
then("getSharedPracticeListing API for Assignment will load with out errors", () => {
  instance.getSharedPracticeListing("Assignments");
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
    getSharedListingResponseMock
  );
  instance.apiSharedAssignmentListingCallId = receivedReqApiMessage.messageId;
  runEngine.sendMessage("Unit Test", receivedReqApiMessage);
  instance.receive("from", message);
});
then("handleSharedSearchInputTableForTeacher will execute with out errors", () => {
  instance.handleSharedSearchInputTableForTeacher("Assignments");
  expect(wrapper.state("searchInput")).toEqual("Test");
});
then("handleSharedtablePageChange will execute without error", () => {
  instance.handleSharedtablePageChange({}, 1);
  expect(wrapper.state("pageNoPractice")).toEqual(1);
});
then("getPracticeTableDataForStudent Lessons API will load with out errors", () => {
  instance.getPracticeTableDataForStudent("Lessons", 1);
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
    getLessonListingResponseMock
  );
  instance.apiLessonsForStudentCallId = receivedReqApiMessage.messageId;
  runEngine.sendMessage("Unit Test", receivedReqApiMessage);
  instance.receive("from", message);
});

when("DeleteStudentLibrary will fetch in the catoulogue", () => {
  instance.setState({currentLocation:"Lessons"})
      instance.deleteStudentLibrary("1","lesson");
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
        { message: "Delete successfully" }
      );
      instance.apiDeleteLessonFolderCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("pageNoPractice")).toEqual(1);
      expect(wrapper.state("successBarData")).toEqual({
        message:"Deleted successfully!",
        type:"success"
      })
});
then("getPracticeTableDataForStudent Quizzes API will load without errors", () => {
  instance.getPracticeTableDataForStudent("Quizzes", 1);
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
    getQuizzesListingResponseMock
  );
  instance.apiQuizzesForStudentCallId = receivedReqApiMessage.messageId;
  runEngine.sendMessage("Unit Test", receivedReqApiMessage);
  instance.receive("from", message);
});
then("getPracticeTableDataForStudent Assignments API will load without errors", () => {
  instance.getPracticeTableDataForStudent("Assignments", 1);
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
    getAssignmentListingResponseMock
  );
  instance.apiAssignmentsForStudentCallId = receivedReqApiMessage.messageId;
  runEngine.sendMessage("Unit Test", receivedReqApiMessage);
  instance.receive("from", message);
});
then("handleHighlightText  will load with out errors", () => {
  const mockAnnotateItems = JSON.stringify([
    { id: 1, text: 'highlight1' },
    { id: 2, text: 'highlight2' }
  ]);
  window.localStorage.setItem("annotateItems", mockAnnotateItems);

  instance.handleHighlightText("lesson_markup_tool");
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
    mockAnnotateItems
  );
  instance.apiHighlightToTextCallId = receivedReqApiMessage.messageId;
  runEngine.sendMessage("Unit Test", receivedReqApiMessage);
  instance.receive("from", message);
  });
then("getQuizzesFolderList API will load with out errors", () => {
    instance.getLessonFolderListByClass("Quizzes",1);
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
      getQuizFolderForTeacherRoleResponseMock
    );
    instance.getQuizFolderListApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
    expect(wrapper.state("practiceData")).toEqual(lessonData3);
  });
  then("getAssignmentFolderList API will load with out errors", () => {
    instance.getLessonFolderListByClass("Assignments",1);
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
      getAssignmentFolderForTeacherRoleResponseMock
    );
    instance.getAssignmentFolderListApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
    expect(wrapper.state("practiceData")).toEqual(lessonData4);
  });
  then("deliverLessonApi API will load with out errors", () => {
    instance.deliverLessonApi(1);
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
                    "lessons_id": 1,
                    "stage_number": "1A",
                    "title": "test sub",
                    "question": null,
                    "videos_url": [],
                    "description": "",
                    "lesson_stage_name": "open_ended_question",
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
      }
    );
    instance.deliverLessonApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
    // expect(wrapper.state("practiceData")).toEqual(lessonData4);
  });
  then("downloadLesson API will load with out errors", () => {
    instance.downloadPractice("lesson","1");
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
      {
        "data": {
            "id": "968",
            "type": "lesson",
            "attributes": {
                "lesson_name": "Stage lesson",
                "lesson_objective": null,
                "account_id": 552,
                "teacher_classes_id": 1754,
                "start_time": null,
                "end_time": null,
                "start_date": null,
                "end_date": null,
                "lesson_code": "lesson68176156",
                "lesson_status": "pending",
                "status": "Incomplete",
                "add_text": {},
                "live_lesson": false,
                "created_at": "2024-05-08T10:07:16.089Z",
                "updated_at": "2024-05-08T10:09:32.879Z",
                "lesson_attachment": null,
                "total_stages": 0,
                "images": null
            }
        }
    }
    );
    instance.apiDownloadPracticeCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
  });
  then("mydownload API will load with out errors", () => {
    instance.downloadPractice("lesson","1");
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
      {
        "data": {
            "id": "968",
            "type": "lesson",
            "attributes": {
                "lesson_name": "Stage lesson",
                "lesson_objective": null,
                "account_id": 552,
                "teacher_classes_id": 1754,
                "start_time": null,
                "end_time": null,
                "start_date": null,
                "end_date": null,
                "lesson_code": "lesson68176156",
                "lesson_status": "pending",
                "status": "Incomplete",
                "add_text": {},
                "live_lesson": false,
                "created_at": "2024-05-08T10:07:16.089Z",
                "updated_at": "2024-05-08T10:09:32.879Z",
                "lesson_attachment": null,
                "total_stages": 0,
                "images": null
            }
        }
    }
    );
    instance.mydownloadApiId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
  });
  then("deleteLessonFolder for quiz API will load with out errors", () => {
    // instance.setState({currentLocation:"Lessons"})
    instance.deleteLessonFolder("1","quiz");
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
    instance.apiDeleteQuizForTeacherCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
    expect(wrapper.state("pageNoPractice")).toEqual(1);
  });
  then("deleteLessonFolder for assignment API will load with out errors", () => {
    // instance.setState({currentLocation:"Lessons"})
    instance.deleteLessonFolder("1","assignment");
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
    instance.apiDeleteAssignmentForTeacherCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
    expect(wrapper.state("pageNoPractice")).toEqual(1);
  });
  then("deleteLessonFolder for quiz folder API will load with out errors", () => {
    instance.setState({currentLocation:"Quizzes"})
    instance.deleteLessonFolder("1","folder");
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
      { message: "Folder deleted successfully" }
    );
    instance.apiDeleteAssignmentForTeacherCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
    expect(wrapper.state("pageNoPractice")).toEqual(1);
  });
  then("deleteLessonFolder for assignment folder API will load with out errors", () => {
    instance.setState({currentLocation:"Assignments"})
    instance.deleteLessonFolder("1","folder");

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
      { message: "Folder deleted successfully" }
    );
    instance.apiDeleteAssignmentFolderCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
    instance.setState({currentLocation:"Assignments"})

    expect(wrapper.state("pageNoPractice")).toEqual(1);
  });
  then("getAssignmentListByFolder API will load with out errors", () => {
    instance.setState({practiceData:{
      type: "Assignments",
      data: [
        { id: "1", name: "Item 1", status: "Complete", stages:1,createdOn:"",updatedOn:"" },
        { id: "2", name: "Item 2", status: "Complete", stages:1,createdOn:"",updatedOn:"" },
      ],
    }})
    instance.getLessonListByFolder("Maths",1);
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
      getAssignmentListByFolderResponsePropsMock
    );
    instance.apiShowAssignmentFolderCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
    expect(wrapper.state("lessons")).toEqual(lessonsMock2);
  });
  then("getQuizListByFolder API will load with out errors", () => {
    instance.setState({practiceData:{
      type: "Quizzes",
      data: [
        { id: "1", name: "Item 1", status: "Complete", stages:1,createdOn:"",updatedOn:"" },
        { id: "2", name: "Item 2", status: "Complete", stages:1,createdOn:"",updatedOn:"" },
      ],
    }})
    instance.getLessonListByFolder("Maths",1);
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
      getQuizListByFolderResponsePropsMock
    );
    instance.apiShowQuizFolderCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
    expect(wrapper.state("pageNoShowFolderLimit")).toEqual(2);
  });
  then("deliverQuizApi API will load with out errors", () => {
    instance.deliverQuizApi(1);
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
      {"data":{"id":"451","type":"quizzes","attributes":{"teacher_classes_id":159,"quiz_name":"Quiz NEw","start_date":"31/05/2024","end_date":"31/05/2024","start_time":null,"end_time":null,"quiz_code":"quiz94181729","live_quiz":true,"details":"","quiz_status":"pending","status":"incomplete","add_to_calendar":false,"shared":false,"shared_library_name":null,"shared_library_type":null,"downloaded":false,"created_at":"2024-05-31T16:52:09.328Z","updated_at":"2024-05-31T16:53:27.257Z","due_date":0,"quiz_attachment":null,"class_name":"New Class","total_stage":1,"size":0.0,"object_type":"quiz"}}}
    );
    instance.deliverQuizApiId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
  });
  then("deliverPractice will load with out errors", ()=>{
    instance.setState({currentLocation:"Lessons"})
    instance.deliverPractice(1,"lesson")
    instance.setState({currentLocation:"Quizzes"})
    instance.deliverPractice(1,"quiz")
  })
  then("updateFolder for quiz will load with out errors", ()=>{
    instance.updateFolder("74","Maths2");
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
      {
        "data": {
            "id": "74",
            "type": "lesson_folder",
            "attributes": {
                "account_id": 262,
                "folder_name": "Maths2",
                "teacher_class_id": 132,
                "lessons": {
                    "data": []
                },
                "created_at": "2024-06-03T08:35:54.537Z",
                "updated_at": "2024-06-03T09:41:20.635Z"
            }
        }
    }
    );
    instance.apiUpdateQuizFolderCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
    // expect(wrapper.state("pageNoShowFolderLimit")).toEqual(2);
  })
  then("updateFolder for assignment will load with out errors", ()=>{
    instance.setState({currentLocation:"Assignments"})
    instance.updateFolder("1157","Maths2");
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
      {
        "data": {
            "id": "1157",
            "type": "assignment_folder",
            "attributes": {
                "account_id": 157,
                "folder_name": "Maths2",
                "teacher_class_id": null,
                "created_at": "2024-05-02T11:28:17.280Z",
                "updated_at": "2024-05-02T11:32:30.541Z",
                "assignment_id": 2125
            }
        }
    }
    );
    instance.apiUpdateAssignmentFolderCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
    // expect(wrapper.state("pageNoShowFolderLimit")).toEqual(2);
  })
  then("updateFolder for lesson will load with out errors", ()=>{
    instance.updateLessonFolder("1157","Maths2");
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
      {
        "data": {
            "id": "74",
            "type": "lesson_folder",
            "attributes": {
                "account_id": 262,
                "folder_name": "Maths2",
                "teacher_class_id": 132,
                "lessons": {
                    "data": []
                },
                "created_at": "2024-06-03T08:35:54.537Z",
                "updated_at": "2024-06-03T09:41:20.635Z"
            }
        }
    }
    );
    instance.apiUpdateLessonFolderCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
    // expect(wrapper.state("pageNoShowFolderLimit")).toEqual(2);
  })
  then("addEditFolder will execute with out errors",()=>{
    instance.setState({folderName:{name:"Maths",type:"Add",id:""}})
    instance.addEditFolder("1","Maths")
    instance.setState({folderName:{name:"Maths",type:"Edit",id:""}})
    instance.addEditFolder("1","Maths")
  })
  then("AnnotationConfirmation will execute with out errors",()=>{
    instance.handleOpenAnnotationConfirmation()
    expect(wrapper.state('openAnnotationConfirmation')).toEqual(true)
    instance.handleCloseAnnotationConfirmation()
    expect(wrapper.state('openAnnotationConfirmation')).toEqual(false)
  })
  then("getLessonFolderList API will load with errors", () => {
    instance.getLessonFolderListByClass("Lessons",1);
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
      {errors:"Lessons are not found"}
    );
    instance.getLessonFolderListApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
    expect(wrapper.state("practiceData")).toEqual({type:"",data:[]});
  });
  then("getLessonFolderList for quiz API will load with errors", () => {
    instance.getLessonFolderListByClass("Quizzes",1);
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
      {errors:"quiz not found"}
    );
    instance.getQuizFolderListApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
    expect(wrapper.state("practiceData")).toEqual({type:"",data:[]});
  });
  then("getLessonFolderList for assignment API will load with errors", () => {
    instance.getLessonFolderListByClass("Assignments",1);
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
      {errors:"assignment not found"}
    );
    instance.getAssignmentFolderListApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
    expect(wrapper.state("practiceData")).toEqual({type:"",data:[]});
  });
  then("when user login through share link", () => {
    window.location.pathname = '/library/shared/Lessons/123';
    instance.componentDidMount()
  });
  then("when user login through teacherlibrary-assignments link", async () => {
    window.localStorage.setItem("role", Roles.TEACHER);
    window.location.pathname = '/teacherlibrary/Assignments/126';
    instance.componentDidMount();
    wrapper.setState({ classes: [{ id:"125", name:"first name" }, { id:"126", name: "second name" }] });
    await instance.handleNavigatePractice();
  });
  then("when user login through studentlibrary-lesson link", async () => {
    window.localStorage.setItem("role", Roles.STUDENT);
    window.location.pathname = '/studentlibrary/Lessons/126';
    instance.componentDidMount();
    wrapper.setState({ classes: [{ id:"125", name:"first name" }, { id:"126", name: "second name" }] });
    await instance.handleNavigatePractice();
  });
  then("shared item listing API will load with out errors", () => {
    window.localStorage.setItem("role", "Teacher");
    expect(window.localStorage.getItem("role")).toBe(Roles.TEACHER)
    instance.componentDidMount()
    window.localStorage.setItem("authToken", "token");
  });
  then("downloadQuiz API will load with out errors", () => {
    instance.downloadPractice("quiz","1")
    instance.setState({currentLocation:"Quizzes"});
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
      {
        "data": {
            "id": "968",
            "type": "quiz",
            "attributes": {
                "quiz_name": "Stage quiz",
                "quiz_objective": null,
                "account_id": 552,
                "teacher_classes_id": 1754,
                "start_time": null,
                "end_time": null,
                "start_date": null,
                "end_date": null,
                "quiz_code": "lesson68176156",
                "quiz_status": "pending",
                "status": "Incomplete",
                "add_text": {},
                "live_quiz": false,
                "created_at": "2024-05-08T10:07:16.089Z",
                "updated_at": "2024-05-08T10:09:32.879Z",
                "quiz_attachment": null,
                "total_stages": 0,
                "images": null
            }
        }
    }
    );
    instance.apiDownloadPracticeCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
  });
  then("downloadAdminQuiz API will load with out errors", () => {
    instance.downloadLessonAdmin("Quizzes","1")
    instance.setState({currentLocation:"Quizzes"});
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
      {
        "data": {
            "id": "968",
            "type": "quiz",
            "attributes": {
                "quiz_name": "Stage quiz",
                "quiz_objective": null,
                "account_id": 552,
                "teacher_classes_id": 1754,
                "start_time": null,
                "end_time": null,
                "start_date": null,
                "end_date": null,
                "quiz_code": "lesson68176156",
                "quiz_status": "pending",
                "status": "Incomplete",
                "add_text": {},
                "live_quiz": false,
                "created_at": "2024-05-08T10:07:16.089Z",
                "updated_at": "2024-05-08T10:09:32.879Z",
                "quiz_attachment": null,
                "total_stages": 0,
                "images": null
            }
        }
    }
    );
    instance.apiDownloadLessonCallIdAdmin = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
  });
  then("downloadAssignment API will load with out errors", () => {
    instance.downloadPractice("assignment","1")
    instance.setState({currentLocation:"Assignments"});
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
      {
        "data": {
            "id": "968",
            "type": "assignment",
            "attributes": {
                "assignment_name": "Stage assignment",
                "assignment_objective": null,
                "account_id": 552,
                "teacher_classes_id": 1754,
                "start_time": null,
                "end_time": null,
                "start_date": null,
                "end_date": null,
                "assignment_code": "lesson68176156",
                "assignment_status": "pending",
                "status": "Incomplete",
                "add_text": {},
                "live_quiz": false,
                "created_at": "2024-05-08T10:07:16.089Z",
                "updated_at": "2024-05-08T10:09:32.879Z",
                "assignment_attachment": null,
                "total_stages": 0,
                "images": null
            }
        }
    }
    );
    instance.apiDownloadPracticeCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
  });
  then("downloadAdminAssignment API will load with out errors", () => {
    instance.downloadLessonAdmin("Assignments","1")
    instance.setState({currentLocation:"Assignments"});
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
      {
        "data": {
            "id": "968",
            "type": "assignment",
            "attributes": {
                "assignment_name": "Stage assignment",
                "assignment_objective": null,
                "account_id": 552,
                "teacher_classes_id": 1754,
                "start_time": null,
                "end_time": null,
                "start_date": null,
                "end_date": null,
                "assignment_code": "lesson68176156",
                "assignment_status": "pending",
                "status": "Incomplete",
                "add_text": {},
                "live_quiz": false,
                "created_at": "2024-05-08T10:07:16.089Z",
                "updated_at": "2024-05-08T10:09:32.879Z",
                "assignment_attachment": null,
                "total_stages": 0,
                "images": null
            }
        }
    }
    );
    instance.apiDownloadLessonCallIdAdmin = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
  });
  then("downloadAdminLesson API will load with out errors", () => {
    instance.downloadLessonAdmin("Lessons","1")
    instance.setState({currentLocation:"Lessons"});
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
      {
        "data": {
            "id": "968",
            "type": "assignment",
            "attributes": {
                "assignment_name": "Stage assignment",
                "assignment_objective": null,
                "account_id": 552,
                "teacher_classes_id": 1754,
                "start_time": null,
                "end_time": null,
                "start_date": null,
                "end_date": null,
                "assignment_code": "lesson68176156",
                "assignment_status": "pending",
                "status": "Incomplete",
                "add_text": {},
                "live_quiz": false,
                "created_at": "2024-05-08T10:07:16.089Z",
                "updated_at": "2024-05-08T10:09:32.879Z",
                "assignment_attachment": null,
                "total_stages": 0,
                "images": null
            }
        }
    }
    );
    instance.apiDownloadLessonCallIdAdmin = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
  });
  then("getHighlights API will load with out errors", () => {
    instance.setState({currentLocation:"Lessons"})
    instance.getHighlights("lesson")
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
      mockData
    );
    instance.apiHighlightsForLesson = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
    expect(wrapper.state("highlights")).toEqual(mockData.data);
  });
  then("getHighlights for quiz API will load with out errors", () => {
    instance.setState({currentLocation:"Quizzes"})
    instance.getHighlights("quiz")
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
      mockData1
    );
    instance.apiHighlightsForLesson = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
    expect(wrapper.state("highlights")).toEqual(mockData1.data);
  });
  then("getHighlights for assignment API will load with out errors", () => {
    instance.setState({currentLocation:"Assignments"})
    instance.getHighlights("assignment")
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
      mockData
    );
    instance.apiHighlightsForLesson = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);
    expect(wrapper.state("highlights")).toEqual(mockData.data);
  });
  then("findTextNode API will load with out errors", () => {
    const parentNode = document.createElement('div');
    parentNode.innerHTML = `
      <p>This is <span>a test</span> node with <span>text</span>.</p>
    `;
    const testCases = [
      { offset: 5, expected: 'This ', nodeType: 3 },
      { offset: 8, expected: 'a test', nodeType: 3 },
      { offset: 23, expected: 'text', nodeType: 3 },
    ];

    testCases.forEach(({ offset, expected, nodeType }) => {
      const result = instance.findTextNode(parentNode, offset);
      expect(result.node.nodeType).toBe(nodeType);
      expect(result.node.textContent.includes(expected)).toBe(false);
      expect(result.offset).toBeLessThanOrEqual(expected.length);
    });
  });
  then("applyHighlightDirectly API will load with out errors", () => {
    // document.getElementById = jest.fn(() => {
    //   const div = document.createElement('div');
    //   div.id = 'content';

    //   const childDiv = document.createElement('div');
    //   const textNode1 = document.createTextNode('This is a test node with text.');
    //   const textNode2 = document.createTextNode(' More text here.');

    //   childDiv.appendChild(textNode1);
    //   childDiv.appendChild(textNode2);
    //   div.appendChild(childDiv);

    //   return div;
    // });
    const highlight = {
      id: 'mockId',
      attributes: {
        position_data: [{ offset: 5,container:1,end_container:1 }], 
        highlight_text: 'is a test',
        colour_code: '#ffff00',
      },
    };
    

    instance.findTextNode = jest.fn((parentNode, offset) => {
      const textNode = document.createTextNode('This is a test node with text.');
      return { node: textNode, offset: 5 };
    });

    const mockRange = {
      setStart: jest.fn(),
      setEnd: jest.fn(),
      extractContents: jest.fn(() => document.createDocumentFragment()),
      insertNode: jest.fn(),
      commonAncestorContainer: document.createElement('div'),
      cloneContents: jest.fn(),
      cloneRange: jest.fn(),
      collapse: jest.fn(),
      compareBoundaryPoints: jest.fn(),
      comparePoint: jest.fn(),
      createContextualFragment: jest.fn(),
      deleteContents: jest.fn(),
      detach: jest.fn(),
      getBoundingClientRect: jest.fn(),
      getClientRects: jest.fn(),
      intersectsNode: jest.fn(),
      isPointInRange: jest.fn(),
      selectNode: jest.fn(),
      selectNodeContents: jest.fn(),
      setEndAfter: jest.fn(),
      setEndBefore: jest.fn(),
      setStartAfter: jest.fn(),
      setStartBefore: jest.fn(),
      surroundContents: jest.fn(),
      toString: jest.fn(),
      collapsed: false,
      endContainer: document.createElement('div'),
      endOffset: 0,
      startContainer: document.createElement('div'),
      startOffset: 0,
    };
    document.createRange = jest.fn(() => mockRange as unknown as Range); 
   instance.applyHighlightDirectly(highlight);
  });
  then("handleHighlightedTextData API will load with out errors", () => {
    instance.handleHighlightedTextData(mockData.data[0])
  });
  then("redoHighlight API will load with out errors", () => {
    const highlight = {
      id: "123",
      lesson_markup_tools_id:"23",
      highlight_text: "thee",
      colour_code: "#ffffff",
      offset: 2,
      containerId: "cxds",
      container:"/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[2]",
      end_offset: 2,
      end_containerId: "cdxs",
      end_container: "/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[2]",
    }

    instance.findTextNode = jest.fn((parentNode, offset) => {
      const textNode = document.createTextNode('This is a test node with text.');
      return { node: textNode, offset: 5 };
    });

    const mockRange = {
      setStart: jest.fn(),
      setEnd: jest.fn(),
      extractContents: jest.fn(() => document.createDocumentFragment()),
      insertNode: jest.fn(),
      commonAncestorContainer: document.createElement('div'),
      cloneContents: jest.fn(),
      cloneRange: jest.fn(),
      collapse: jest.fn(),
      compareBoundaryPoints: jest.fn(),
      comparePoint: jest.fn(),
      createContextualFragment: jest.fn(),
      deleteContents: jest.fn(),
      detach: jest.fn(),
      getBoundingClientRect: jest.fn(),
      getClientRects: jest.fn(),
      intersectsNode: jest.fn(),
      isPointInRange: jest.fn(),
      selectNode: jest.fn(),
      selectNodeContents: jest.fn(),
      setEndAfter: jest.fn(),
      setEndBefore: jest.fn(),
      setStartAfter: jest.fn(),
      setStartBefore: jest.fn(),
      surroundContents: jest.fn(),
      toString: jest.fn(),
      collapsed: false,
      endContainer: document.createElement('div'),
      endOffset: 0,
      startContainer: document.createElement('div'),
      startOffset: 0,
    };
    document.createRange = jest.fn(() => mockRange as unknown as Range); 
   instance.redoHighlight(highlight);
   instance.checkPermissionStatus("2345", 'Lessons')
   instance.checkPermissionStatus("234", 'Quizzes')
   instance.checkPermissionStatus("2348", '')

   instance.setState({isSignedIn: false})
   instance.handleAuthClick()
   instance.handleSaveClick('lesson_markup_tool',true)
   instance.handleSaveClick('quiz_markup_tool',true)
   instance.createAndUploadJsonFile({meta:{assignment_name:'rtyui'}})
   instance.createAndUploadJsonFile({meta:{quiz_name:'rtyuib'}})
  });
  then("API call getStudentClassList is unsuccessfull", () => {
    instance.getStudentClassList()
    const receivedReqApiMessage = new Message(
      getName(MessageEnum.RestAPIResponceMessage)
    );

    receivedReqApiMessage.addData(
      getName(MessageEnum.RestAPIResponceDataMessage),
      receivedReqApiMessage.messageId
    );

    receivedReqApiMessage.addData(
      getName(MessageEnum.RestAPIResponceSuccessMessage),
      { message: "Classes not found" }
    );

    instance.apiStudentClassListCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    expect(wrapper.state("classes")).toEqual([]);
  });
  then("handleSearchStudentClass will execute without error", () => {
    instance.handleSearchStudentClass("Test");
    expect(wrapper.state("searchInput")).toEqual("Test");
  });
  then("handleCloseDeleteSuccess will execute without error", () => {
    instance.handleCloseDeleteSuccess();
    expect(wrapper.state("openSuccessBar")).toEqual(false);
  });
})
  test("SchoolAdmin Catalogue component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("SchoolAdmin Catalogue loading", () => {
      wrapper = shallow(<SchoolAdminCatalogue {...screenProps} />);
    });
    then("SchoolAdmin Catalogue will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("Teachers Catalogue component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("Teachers Catalogue loading", () => {
      wrapper = shallow(<TeacherCatalogue {...screenProps} />);
    });
    then("Teachers Catalogue will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("ClassListPage component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("ClassListPage loading", () => {
      wrapper = shallow(<ClassListPage {...classListPagePropsMock} />);
    });
    then("ClassListPage will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("TabPanel will load with out errors", () => {
      const tabPanelPropsMock: any={
        index:0,
        value:0,
      }
      wrapper = shallow(<TabPanel {...tabPanelPropsMock} />);
      expect(wrapper).toBeTruthy();
    });
  });
  test("PracticeCustomTableForTeacherRole component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("PracticeCustomTableForTeacherRole loading", () => {
      wrapper = shallow(<PracticeCustomTable {...customTableForTeacherRolePropsMock} />);
      const mockProps1: any = {
        practiceData: {
          type: "Quizzes",
          data: [
            {
              itemType: 'folder',
              id: "16",
              name: "Physics",
              createdAt: "2024-03-07T05:24:03.434Z",
              updatedAt: "2024-03-07T05:24:03.434Z"
            },
            {
              itemType: 'quiz',
              id: "472",
              name: "Demo",
              totalStage:5,
              createdAt:"2024-03-05T07:14:31.703Z",
              updatedAt:"2024-03-05T07:14:31.716Z"
            },
          ],
        },
        showLessonsForSelectedFolder:jest.fn()
      };
      wrapper = shallow(<PracticeCustomTable {...mockProps1} />);
      const mockProps2: any = {
        practiceData: {
          type: "Assignments",
          data: [
            {
              itemType: 'folder',
              id: "16",
              name: "Physics",
              createdAt: "2024-03-07T05:24:03.434Z",
              updatedAt: "2024-03-07T05:24:03.434Z"
            },
            {
              itemType: 'assignment',
              id: "472",
              name: "Demo",
              totalStage:5,
              createdAt:"2024-03-05T07:14:31.703Z",
              updatedAt:"2024-03-05T07:14:31.716Z"
            },
          ],
        },
        showLessonsForSelectedFolder:jest.fn()
      };
      wrapper = shallow(<PracticeCustomTable {...mockProps2} />);

    });
    then("PracticeCustomTableForTeacherRole will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("PracticeCustomTableForTeacherRole functions are executed with out errors", () => {
      wrapper.find(`[data-test-id="action-icon"]`).at(0).simulate("click", { preventDefault: jest.fn() })

      const contentMenu: any = wrapper.find(`[data-test-id="context-menu"]`)

      const handleCloseContextMenu: any = contentMenu.prop("handleCloseContextMenu")
      handleCloseContextMenu({ preventDefault: jest.fn() });

      const handleCloseAddNotesModal:any = contentMenu.prop("handleCloseAddNotesModal")
      handleCloseAddNotesModal()
      const handleOpenAddNotesModal:any=contentMenu.prop("handleOpenAddNotesModal")
      handleOpenAddNotesModal({value:"Edit",id:"1", name:"Lesson 1"})
      wrapper.find(`[data-test-id="open-folder"]`).at(0).simulate("click", { preventDefault: jest.fn() })

      expect(wrapper).toBeTruthy();
    });
  });
  test("SelectedPracticeForTeacherRole component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("SelectedPracticeForTeacherRole loading", () => {
      wrapper = shallow(<TeacherSelectedPractice {...selectedPracticeForTeacherPropsMock} />);
    });
    then("SelectedPracticeForTeacherRole will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("SelectedPracticeForTeacherRole functions are executed with out errors", () => {
      const handleOpen : any =wrapper.find(`[data-test-id="open-folder-modal"]`).at(0)
      const handleOpenModal: any = handleOpen.prop("handleClick")
      handleOpenModal()

      const contentMenu: any = wrapper.find(`[data-test-id="folder-modal"]`)

      const handleCloseAddFolderModal: any = contentMenu.prop("handleCloseAddFolderModal")
      handleCloseAddFolderModal({ preventDefault: jest.fn() });

      expect(wrapper).toBeTruthy();
    });
  });
  test("TeacherCustomContextMenu component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let wrapperLesson: ShallowWrapper;
    let wrapperAssignment: ShallowWrapper;
    let wrapperAssignment1: ShallowWrapper;
    given("TeacherCustomContextMenu loading", () => {
      wrapper = shallow(<TeacherCustomContextMenu {...contextMenuForTeacheRolePropsMock} />);
      wrapperLesson = shallow(<TeacherCustomContextMenu {...contextMenuForTeacheRolePropsMock} {...{currentLocation: "Lessons"}} />);
      wrapperAssignment = shallow(<TeacherCustomContextMenu {...contextMenuForTeacheRolePropsMock} {...{currentLocation: "Assignments"}} />);
      wrapperAssignment1 = shallow(<TeacherCustomContextMenu {...contextMenuForTeacheRoleAssignmentPropsMock} />);
    });
    then("TeacherCustomContextMenu will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("TeacherCustomContextMenu functions are executed with out errors", () => {
      wrapper.find(`[data-test-id="preview-option"]`).at(0).simulate('click')
      wrapper.find(`[data-test-id="annotate-option"]`).at(0).simulate('click')
      wrapper.find(`[data-test-id="download-option"]`).at(0).simulate('click')
      wrapper.find(`[data-test-id="deliver-option"]`).at(0).simulate('click')
      wrapper.find(`[data-test-id="move-to"]`).at(0).simulate('click')
      wrapper.find(`[data-test-id="edit-option"]`).at(0).simulate('click')
      wrapperLesson.find(`[data-test-id="editOptionFile"]`).at(0).simulate('click')
      wrapperAssignment.find(`[data-test-id="editOptionFile"]`).at(0).simulate('click')
      wrapperAssignment1.find(`[data-test-id="editOptionFile"]`).at(0).simulate('click')
    });
  });

  test("TeacherCustomContextMenu component loads on large screen", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("TeacherCustomContextMenu loading", () => {
      ((useMediaQuery as unknown) as jest.Mock).mockReturnValue(true);

      wrapper = shallow(<TeacherCustomContextMenu {...contextMenuForTeacheRolePropsMock} />);
    });
    then("Optimal device modal should be shown", () => {
      const handleOpenNoMobileModal = jest.fn();
      wrapper.setProps({ handleOpenNoMobileModal });
      wrapper.find(`[data-test-id="annotate-option"]`).at(0).simulate('click')
      wrapper.find(`[data-test-id="preview-option"]`).at(0).simulate('click')
      wrapper.find(`[data-test-id="deliver-option"]`).at(0).simulate('click')

      expect(handleOpenNoMobileModal).toHaveBeenCalled();
    });
  });
  test("AddFolderModal component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("AddFolderModal loading", () => {
      wrapper = shallow(<AddFolderModal {...addFolderModalPropsMock} />);
    });
    then("AddFolderModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("AddFolderModal functions are executed with out errors", () => {
      const handleSave : any =wrapper.find(`[data-test-id="save-btn"]`).at(0)
      const handleClick: any = handleSave.prop("handleClick")
      handleClick({data:"folder name"})
      const eventMock={target:{}}
      // const handleChange : any = wrapper.find(`[data-test-id="folder-name"]`).at(0)
      // handleChange.simulate('change',{preventDefault:()=>{}})
    });
  });
  test("FolderList component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("FolderList loading", () => {
      wrapper = shallow(<FolderList {...folderListPropsMock} />);
    });
    then("FolderList will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("FolderList functions are executed without errors",()=>{
      const handleClick:any=wrapper.find(`[data-test-id="folder-list"]`).at(0)
      handleClick.simulate('click')
    })
  });
  test("MoveConfirmationPopup component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("MoveConfirmationPopup loading", () => {
      wrapper = shallow(<MoveConfirmationPopup {...moveConfirmationPopUpPropsMock}/>);
    });
    then("MoveConfirmationPopup will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("MoveConfirmationPopup functions are executed with out errors", () => {
      const handleMove : any =wrapper.find(`[data-test-id="move-btn"]`).at(0)
      const handleClick: any = handleMove.prop("handleClick")
      handleClick()
    });
  });
  test("MoveSuccessPopup component", ({ given, then }) => {
    let wrapper1: ShallowWrapper;
    let wrapper2: ShallowWrapper;
    given("MoveSuccessPopup loading", () => {
      wrapper1 = shallow(<MoveSuccessPopup {...moveSuccessPopupPropsMock}/>);
      wrapper2 = shallow(<MoveSuccessPopup {...moveSuccessPopupPropsMock2}/>);
    });
    then("MoveSuccessPopup will load with out errors", () => {
      expect(wrapper1).toBeTruthy();
    });
  });
  test("DeleteConfirmationModal component", ({ given, then, when }) => {
    let wrapper: ShallowWrapper;
    let instance: CatalogueController
    given("DeleteConfirmationModal loading", () => {
      localStorage.setItem('role', 'Teacher');
      wrapper = shallow(<DeleteConfirmationModal {...deleteLessonFolderModalPropsMock}/>);
    });
    when("DeleteConfirmationModal will load", () => {
      instance = wrapper.instance() as CatalogueController
      let sucessfulcontinueButtonComponent = findByTestID(wrapper, "deleteBtn");
      sucessfulcontinueButtonComponent.simulate("click");
    });
    then("DeleteConfirmationModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("DeleteConfirmationModal with folder as title will load with out errors", () => {
      wrapper = shallow(<DeleteConfirmationModal {...deleteLessonFolderModalPropsMock2} />);
      expect(wrapper).toBeTruthy();
    });
    then("DeleteConfirmationModal with quiz as title will load with out errors", () => {
      wrapper = shallow(<DeleteConfirmationModal {...deleteLessonFolderModalPropsMock3} />);
      expect(wrapper).toBeTruthy();
    });
    then("DeleteConfirmationModal with assignment as title will load with out errors", () => {
      wrapper = shallow(<DeleteConfirmationModal {...deleteLessonFolderModalPropsMock4} />);
      expect(wrapper).toBeTruthy();
    });
  });
  test("SelectedFolderView component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("SelectedFolderView loading", () => {
      wrapper = shallow(<SelectedFolderView {...selectedFolderViewPropsMock}/>);
    });
    then("SelectedFolderView will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("SelectedFolderLessonList component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("SelectedFolderLessonList loading", () => {
      wrapper = shallow(<SelectedFolderLessonList {...selectedFolderLessonListPropsMock}/>);
      wrapper = shallow(<SelectedFolderLessonList {...selectedFolderQuizListPropsMock}/>);
      wrapper = shallow(<SelectedFolderLessonList {...selectedFolderAssignmentListPropsMock}/>);
    });
    then("SelectedFolderLessonList will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("SelectedFolderLessonList functions are executed with out errors", () => {
      wrapper.find(`[data-test-id="action-icon"]`).at(0).simulate("click", { preventDefault: jest.fn() })
      const contentMenu: any = wrapper.find(`[data-test-id="context-menu"]`)
      const handleCloseContextMenu: any = contentMenu.prop("handleCloseContextMenu")
      handleCloseContextMenu({ preventDefault: jest.fn() });
      const handleCloseAddNotesModal:any = contentMenu.prop("handleCloseAddNotesModal")
      handleCloseAddNotesModal()
      const handleOpenAddNotesModal:any=contentMenu.prop("handleOpenAddNotesModal")
      handleOpenAddNotesModal({value:"Edit",id:"1", name:"Lesson 1"})
      expect(wrapper).toBeTruthy();
    });
  });
  test("StudentCatalogue component", ({ given,when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: StudentCatalogue;
    

    const mockResponse:any = {

    
      "data": [
        {
          "id": "4333",
          "type": "lesson_markup_tool",
          "attributes": {
            "lesson_stage_id": 4446,
            "lessons_id": 1375,
            "stage_number": "1",
            "title": "Big Data Listings",
            "question": null,
            "videos_url": [
              
            ],
            "description": [
              "<div class=\"HeadSection_subTitleWrapper__LRoH_\" style=\"box-sizing: border-box; font-family: &quot;Open Sans&quot;, sans-serif; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); display: flex; justify-content: space-between; align-items: center; padding: 16px 20px 0px 15px; font-size: medium; white-space-collapse: collapse;\"><h2 class=\"HeadSection_subTitleSection__Y1YVs\" itemprop=\"name\" id=\"#undefined\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 20px; margin-top: initial !important; margin-right: initial !important; margin-left: initial !important; margin-bottom: 18px !important; padding-top: 6px !important;\">extbooks Solutions for CBSE and ICSE Board of Class 1 to Class 12 - Free PDF Solutions</h2></div><div class=\"HeadSection_headerdescriptionWrapper__uHbUx\" style=\"box-sizing: border-box; font-family: &quot;Open Sans&quot;, sans-serif; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); padding: 0px 20px 20px 15px; font-size: medium; white-space-collapse: collapse;\"><div style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0);\"><div class=\"HeadSection_expandedDesc__lKXXe\" id=\"headerDescription\" itemprop=\"description\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0);\"><div style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0);\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; text-align: justify; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">Students tend to hoard loads of <a href=\"https://www.vedantu.com/study-material/reference-books\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); color: rgb(17, 85, 204); background-color: transparent; text-decoration-line: none;\">reference books</a> to score higher, which can make them overwhelmed when referring to each. Though each book has its own features, one must know how to grasp only the important parts of each textbook without spending much time. The solution is by referring to Vedantus expert-curated </span><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-weight: 700; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">textbook solutions for Classes 1 to 12</span><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\"> for</span><a href=\"https://www.vedantu.com/cbse\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); color: rgb(17, 85, 204); background-color: transparent; text-decoration-line: none;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; color: rgb(0, 0, 0); background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\"> </span><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">CBSE</span></a><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">,</span><a href=\"https://www.vedantu.com/icse\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); color: rgb(17, 85, 204); background-color: transparent; text-decoration-line: none;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; color: rgb(0, 0, 0); background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\"> </span><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">ICSE</span></a><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\"> and</span><a href=\"https://www.vedantu.com/maharashtra-board\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); color: rgb(17, 85, 204); background-color: transparent; text-decoration-line: none;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; color: rgb(0, 0, 0); background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\"> </span><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">Maharashtra Board</span></a><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">.</span></p><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; text-align: justify; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\">&nbsp;</p><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; text-align: justify; margin-top: 0pt; margin-bottom: 0pt; padding: 0pt 0pt 10pt; font-size: 18px !important;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">All, ICSE textbook solutions, CBSE textbook solutions, and other boards are important for helping students know the important questions and learn the different ways in which a specific question can be asked. Thus, referring to </span><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-weight: 700; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">Vedantus textbook solutions</span><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\"> of all the subjects will greatly help save time, and students can also get the best of each reference book.</span></p><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; text-align: justify; margin-top: 0pt; margin-bottom: 0pt; padding: 0pt 0pt 10pt; font-size: 18px !important;\"></p><h2 dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; margin-top: 0pt; margin-bottom: 4pt; font-size: 20px !important;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 15pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve;\">Download All Important Textbook Solutions - Free PDF with Solutions</span></h2><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; text-align: justify; margin-top: 0pt; margin-bottom: 10pt; font-size: 18px !important;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">The links to download</span><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-weight: 700; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\"> Important Textbook Solutions</span><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\"> are provided in the table below:</span></p><p style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 18px !important;\"><span id=\"docs-internal-guid-fd8d00d4-7fff-61ee-e0a2-68c3190044fb\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.5 !important;\"></span></p><div dir=\"ltr\" align=\"left\" class=\"preview-table-text-editor\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); margin-left: 0pt; overflow: auto; width: inherit;\"><table style=\"-webkit-tap-highlight-color: rgba(255, 255, 255, 0); border-collapse: collapse; border: none; padding: 5px;\"><colgroup style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0);\"><col width=\"73\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0);\"><col width=\"250\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0);\"><col width=\"66\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0);\"><col width=\"289\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0);\"></colgroup><tbody style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0);\"><tr style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); height: 30pt;\"><td colspan=\"4\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); border: 1px solid black; padding: 5pt; vertical-align: middle; background-color: rgb(60, 120, 216); overflow: hidden; overflow-wrap: break-word;\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; text-align: center; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; color: rgb(255, 255, 255); background-color: transparent; font-weight: 700; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">Important Textbook Solutions</span></p></td></tr><tr style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); height: 30pt;\"><td style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); border: 1px solid black; padding: 5pt; vertical-align: middle; overflow: hidden; overflow-wrap: break-word;\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; text-align: center; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">1.</span></p></td><td style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); border: 1px solid black; padding: 5pt; vertical-align: middle; overflow: hidden; overflow-wrap: break-word;\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><a href=\"https://www.vedantu.com/ncert-solutions\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); color: rgb(17, 85, 204); background-color: transparent; text-decoration-line: none;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">NCERT Solutions for Class 1 to 12&nbsp;</span></a></p></td><td style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); border: 1px solid black; padding: 5pt; vertical-align: middle; overflow: hidden; overflow-wrap: break-word;\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; text-align: center; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">6.</span></p></td><td style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); border: 1px solid black; padding: 5pt; vertical-align: top; overflow: hidden; overflow-wrap: break-word;\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><a href=\"https://www.vedantu.com/icse/icse-sample-question-papers\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); color: rgb(17, 85, 204); background-color: transparent; text-decoration-line: none;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">Sample Papers with Solutions for ICSE Class 6 to 12&nbsp;</span></a></p></td></tr><tr style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); height: 30pt;\"><td style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); border: 1px solid black; padding: 5pt; vertical-align: middle; overflow: hidden; overflow-wrap: break-word;\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; text-align: center; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">2.</span></p></td><td style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); border: 1px solid black; padding: 5pt; vertical-align: middle; overflow: hidden; overflow-wrap: break-word;\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><a href=\"https://www.vedantu.com/textbook-solutions/ncert-exemplar-problems-solutions\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); color: rgb(17, 85, 204); background-color: transparent; text-decoration-line: none;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">NCERT Exemplar Solutions for Class 6 to 12</span></a></p></td><td style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); border: 1px solid black; padding: 5pt; vertical-align: middle; overflow: hidden; overflow-wrap: break-word;\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; text-align: center; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">7.</span></p></td><td style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); border: 1px solid black; padding: 5pt; vertical-align: top; overflow: hidden; overflow-wrap: break-word;\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><a href=\"https://www.vedantu.com/rd-sharma-solutions\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); color: rgb(17, 85, 204); background-color: transparent; text-decoration-line: none;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">RD Sharma Solutions for Class 6 to 12 Mathematics</span></a></p></td></tr><tr style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); height: 30pt;\"><td style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); border: 1px solid black; padding: 5pt; vertical-align: middle; overflow: hidden; overflow-wrap: break-word;\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; text-align: center; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">3.</span></p></td><td style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); border: 1px solid black; padding: 5pt; vertical-align: middle; overflow: hidden; overflow-wrap: break-word;\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><a href=\"https://www.vedantu.com/icse\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); color: rgb(17, 85, 204); background-color: transparent; text-decoration-line: none;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">ICSE Solutions for Class 6 to 10</span></a></p></td><td style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); border: 1px solid black; padding: 5pt; vertical-align: middle; overflow: hidden; overflow-wrap: break-word;\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; text-align: center; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">8.</span></p></td><td style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); border: 1px solid black; padding: 5pt; vertical-align: top; overflow: hidden; overflow-wrap: break-word;\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><a href=\"https://www.vedantu.com/rs-aggarwal-solutions\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); color: rgb(17, 85, 204); background-color: transparent; text-decoration-line: none;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">RS Aggarwal Solutions for Class 6 to 12</span></a></p></td></tr><tr style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); height: 30pt;\"><td style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); border: 1px solid black; padding: 5pt; vertical-align: middle; overflow: hidden; overflow-wrap: break-word;\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; text-align: center; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">4.</span></p></td><td style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); border: 1px solid black; padding: 5pt; vertical-align: middle; overflow: hidden; overflow-wrap: break-word;\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><a href=\"https://www.vedantu.com/maharashtra-board\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); color: rgb(17, 85, 204); background-color: transparent; text-decoration-line: none;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">Maharashtra Board Previous Year Question Papers</span></a></p></td><td style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); border: 1px solid black; padding: 5pt; vertical-align: middle; overflow: hidden; overflow-wrap: break-word;\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; text-align: center; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">9.</span></p></td><td style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); border: 1px solid black; padding: 5pt; vertical-align: top; overflow: hidden; overflow-wrap: break-word;\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><a href=\"https://www.vedantu.com/hc-verma-solutions\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); color: rgb(17, 85, 204); background-color: transparent; text-decoration-line: none;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">HC Verma Solutions for Class 11 and 12 Physics</span></a></p></td></tr><tr style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); height: 30pt;\"><td style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); border: 1px solid black; padding: 5pt; vertical-align: middle; overflow: hidden; overflow-wrap: break-word;\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; text-align: center; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">5.</span></p></td><td style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); border: 1px solid black; padding: 5pt; vertical-align: middle; overflow: hidden; overflow-wrap: break-word;\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><a href=\"https://www.vedantu.com/sample-papers\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); color: rgb(17, 85, 204); background-color: transparent; text-decoration-line: none;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">Sample Papers with Solutions for CBSE Class 1 to 12</span></a></p></td><td style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); border: 1px solid black; padding: 5pt; vertical-align: middle; overflow: hidden; overflow-wrap: break-word;\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; margin-right: 11pt; text-align: center; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\"> 10.</span></p></td><td style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); border: 1px solid black; padding: 5pt; vertical-align: middle; overflow: hidden; overflow-wrap: break-word;\"><p dir=\"ltr\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); line-height: 1.38; margin-right: 11pt; margin-top: 0pt; margin-bottom: 0pt; font-size: 18px !important;\"><a href=\"https://www.vedantu.com/textbook-solutions/lakhmir-singh-solutions\" style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); color: rgb(17, 85, 204); background-color: transparent; text-decoration-line: none;\"><span style=\"box-sizing: border-box; -webkit-tap-highlight-color: rgba(255, 255, 255, 0); font-size: 13pt; background-color: transparent; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline; white-space-collapse: preserve; line-height: 1.5 !important;\">Lakhmir Singh Solutions for Class 9 and 10</span></a></p></td></tr></tbody></table></div></div></div></div></div>"
            ],
            "canvas_data": {
              "canvas": null,
              "AddTextCanvas": null
            },
            "countdown_timer": null,
            "lesson_stage_name": "add_text",
            "pairs": [
              
            ],
            "questions": [
              
            ],
            "background_image": null,
            "images": null,
            "videos": null,
            "audios": null,
            "created_at": "2024-05-29T13:06:05.456Z",
            "updated_at": "2024-06-08T13:11:45.011Z"
          }
        },
       
      ],
      "meta": {
        "lesson_name": "edit event2",
        "class_name": "Physics Class",
        "whiteboard_data": {
          
        }
      }
    
  
}
    given("StudentCatalogue loading", () => {
      wrapper = shallow(<StudentCatalogue {...screenProps} />);
      instance = wrapper.instance() as StudentCatalogue;
      instance.setState({render:"Selected Lesson",stagesData: mockResponse})
    });

    when("I upload gdrive json file", async() => {
      const contentMenu: any = wrapper.find(`[data-test-id="lessonPreview"]`)
      contentMenu.props().handleSaveClick("",true)
    });

    then("I will see a modal with loading", () => {
      expect(wrapper.state("openFileUploadSuccess")).toEqual(true);
    });

    then("StudentCatalogue will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("StudentSelectedPractice component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("StudentSelectedPractice loading", () => {
      wrapper = shallow(<StudentSelectedPractice {...StudentPracticePropsMock}/>);
    });
    then("StudentSelectedPractice will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("StudentClassList component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("StudentClassList loading", () => {
      wrapper = shallow(<StudentClassList {...classListPagePropsMock} />);
    });
    then("StudentClassList will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("StudentCustomContext component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("StudentCustomContext loading", () => {
      ((useMediaQuery as unknown) as jest.Mock).mockReturnValue(false);

      wrapper = shallow(<StudentCustomContextMenu {...StudentCustomContextMenuPropsMock} />);
    });
    then("StudentCustomContext will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("StudentCustomContext menu items with ref being null are clicked", () => {
      const view: any = wrapper.find(`[data-test-id="view-option"]`).at(0);
      const download: any = wrapper.find(`[data-test-id="download-option"]`).at(0);
      const notes: any = wrapper.find(`[data-test-id="notes-option"]`).at(0);
      const deleteOption: any = wrapper.find(`[data-test-id="delete-option"]`).at(0);
      const annotate: any = wrapper.find(`[data-test-id="annotate-option"]`).at(0);

      jest.mock('react', () => {
        const originalReact: any = jest.requireActual('react');
        return {
          ...originalReact,
          useRef: jest.fn(() => ({ current: { src: 'abc' } })),
        };
      });

      view.simulate("mouseenter")
      view.simulate("mouseleave")
      view.simulate("click")
      download.simulate("mouseenter")
      download.simulate("mouseleave")
      deleteOption.simulate("mouseenter")
      deleteOption.simulate("mouseleave")
      annotate.simulate("mouseenter")
      annotate.simulate("mouseleave")
      annotate.simulate("click")

      const tabPanelPropsMock: any={
        index:0,
        value:0,
      }
      wrapper = shallow(<TabsPanel {...tabPanelPropsMock} />);
      expect(wrapper).toBeTruthy();
    });
  });

  test("StudentCustomContext component on small screen", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("StudentCustomContext loading", () => {
      ((useMediaQuery as unknown) as jest.Mock).mockReturnValue(true);

      wrapper = shallow(<StudentCustomContextMenu {...StudentCustomContextMenuPropsMock} />);
    });
    then("optimal device modal will be showed", () => {
      const handleOpenNoMobileModal = jest.fn();
      wrapper.setProps({ handleOpenNoMobileModal });
        wrapper.find('[data-test-id="view-option"]').simulate('click');
        wrapper.find('[data-test-id="annotate-option"]').simulate('click');

      expect(handleOpenNoMobileModal).toHaveBeenCalled();
    });
  
  });


  test("LessonPreviewPage component", ({ given, then }) => {
    let wrapper: any;
    let container:HTMLDivElement;
    let mockRange:any;
  beforeEach(() => {
    container = document.createElement('div');
    container.id = 'content';
    container.textContent = 'Hello World! This is a test.';
    document.body.appendChild(container);
    mockRange = {
      setStart: jest.fn(),
      setEnd: jest.fn(),
      extractContents: jest.fn(() => {
        const fragment = document.createDocumentFragment();
        const span = document.createElement('span');
        span.textContent = 'extracted text';
        fragment.appendChild(span);
        return fragment;
      }),
      insertNode: jest.fn(),
    };
    document.createRange = jest.fn(() => mockRange);
    
  });
  
  const classes = {
    canvasContainer: 'canvas-container'
  };
  
    given("LessonPreviewPage loading", () => {
      document.querySelector = jest.fn((selector) => {
        if (selector === `.${classes.canvasContainer}`) {
          const div = document.createElement('div');
          div.className = classes.canvasContainer;
          return div;
        }
      });

    wrapper = mount(<LessonPreviewPage classes={classes}  {...lessonPreviewPagePropsMock1}/>);
    expect(wrapper).toBeTruthy();
      wrapper = mount(<LessonPreviewPage classes={classes} {...lessonPreviewPagePropsMock1} />);
      const iconElement:any = document.getElementById('comment-icon-1');
      expect(iconElement.outerHTML).toBe(`<div id="comment-icon-1" class="stage-undefined" style="background-color: white; border-radius: 50%; width: 35px; height: 35px; display: flex; align-items: center; justify-content: center; position: absolute; left: 339.09999084472656px; top: 0px; box-shadow: rgba(52, 146, 159, 0.16) 0px 0px 3px 1px; cursor: pointer;"><img src="[object Object]" style="width: 15px; height: 15px; position: relative;"><div style="background-color: rgb(43, 61, 125); border-radius: 50%; width: 18px; height: 18px; top: 0px; right: 0px; position: absolute; display: flex; align-items: center; justify-content: center; font-size: 10px; color: rgb(255, 255, 255);">1</div></div>`);
      iconElement.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      iconElement.dispatchEvent(new MouseEvent('mousedown', { clientX: 60, clientY: 110, bubbles: true }));
      expect(iconElement.style.left).toBe('339.09999084472656px');
      expect(iconElement.style.top).toBe('0px');

      document.dispatchEvent(new MouseEvent('mousemove', { clientX: 150, clientY: 200, bubbles: true }));
      expect(iconElement.style.left).toBe('90px');
      expect(iconElement.style.top).toBe('90px');
      document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
      expect(iconElement.style.left).toBe('339.09999084472656px'); 
      expect(iconElement.style.top).toBe('0px'); 
      wrapper = shallow(<LessonPreviewPage {...lessonPreviewPagePropsMock2} />);
      wrapper = shallow(<LessonPreviewPage {...lessonPreviewPagePropsMock3} />);
      wrapper = shallow(<LessonPreviewPage {...lessonPreviewPagePropsMock4} />);
      wrapper = shallow(<LessonPreviewPage {...lessonPreviewPagePropsMock5} />);
      wrapper = shallow(<LessonPreviewPage {...lessonPreviewPagePropsMock6} />);
      wrapper = shallow(<LessonPreviewPage {...lessonPreviewPagePropsMock7} />);
      wrapper = shallow(<LessonPreviewPage {...lessonPreviewPagePropsMock8} />);
    });
    then("LessonPreviewPage will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("LessonPreviewPage functions are executed with out errors", () => {
      wrapper.find(`[data-test-id="prev-page"]`).at(0).simulate("click", { preventDefault: jest.fn() })
      wrapper.find(`[data-test-id="next-page"]`).at(0).simulate("click", { preventDefault: jest.fn() })
      expect(wrapper).toBeTruthy();
    });
    then("LessonPreviewPage zoom in function is executed with out errors", () => {
      wrapper = mount(<LessonPreviewPage {...lessonPreviewPagePropsMock1} />);
      
      wrapper.find(`[data-test-id="zoom-in"]`).at(0).simulate("click")
      wrapper.find(`[data-test-id="zoom-out"]`).at(0).simulate("click")
      wrapper.find(`[data-test-id="toggle-drag"]`).at(0).simulate("click")
     
      let mouseDown=wrapper.find(`[data-test-id="start-drag"]`).at(0)
      mouseDown.simulate("mousedown",{ preventDefault: jest.fn(),clientX: 100, clientY: 100 })
    const moveEvent = new MouseEvent('mousemove', { clientX: 150, clientY: 150 });
    window.dispatchEvent(moveEvent);
    const upEvent = new MouseEvent('mouseup');
    window.dispatchEvent(upEvent);
      expect(wrapper).toBeTruthy();
    });
    then("when applyHighlight is executed with out errors", () => {
      wrapper.find(`[data-test-id="open-annotation"]`).at(0).simulate("mouseup")
      wrapper.find(`[data-test-id="open-colorList"]`).at(0).simulate("click",{ preventDefault: jest.fn() })
      wrapper.find(`[data-test-id="add-comment"]`).at(0).simulate("click",{ preventDefault: jest.fn() })
      const openHighlight= wrapper.find(`[data-test-id="annotation"]`).at(0)
      const handleApplyHighlight: any = openHighlight.prop("applyHighlight")
      handleApplyHighlight({ preventDefault: jest.fn()});
       window.getSelection = jest.fn();
       const openComment= wrapper.find(`[data-test-id="comment"]`).at(0)
      // const handleRemoveComment: any = openComment.prop("removeCommentIcon")
      // handleRemoveComment({ preventDefault: jest.fn()});
      const openCommentModal= wrapper.find(`[data-test-id="comment-popover"]`).at(0)
      const handleCloseComment: any = openCommentModal.prop("onClose")
      handleCloseComment({ preventDefault: jest.fn()});
         expect(wrapper).toBeTruthy();
       });
    then("LessonPreviewPage for annotate are executed with out errors", () => {
      wrapper.find(`[data-test-id="open-annotation"]`).at(0).simulate("mouseup")
    window.getSelection = jest.fn()
    });
    then('adds and removes mouseup event listener', () => {
      const wrapper = mount(<LessonPreviewPage {...lessonPreviewPagePropsMock1} />);
      expect(document.addEventListener).toHaveBeenCalledWith('mouseup', expect.any(Function));
  
      wrapper.unmount();
      expect(document.removeEventListener).toHaveBeenCalledWith('mouseup', expect.any(Function));
    });
    then("when undo and redo is executed with out errors", () => {
     const undoStack = [{ id: "123", text: "Highlight" }];
     window.localStorage.setItem('annotateItems', JSON.stringify(undoStack));
     window.localStorage.getItem('annotateItems');
     expect(wrapper).toBeTruthy();
   });
  });
  test("PreviewStagePage component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("PreviewStagePage loading", () => {
      wrapper = shallow(<PreviewStagePage {...previewTextStagePagesMock} />);
    });
    then("PreviewStagePage will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("OpenEndedPreview component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("OpenEndedPreview loading", () => {
      wrapper = shallow(<OpenEndedPreview {...openEndedPreviewPageMock} />);
    });
    then("OpenEndedPreview will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("PollPreviewScreen component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("PollPreviewScreen loading", () => {
      wrapper = shallow(<PollPreviewScreen {...mockPollPreviewPage} />);
    });
    then("PollPreviewScreen will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("McqPreviewPage component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("McqPreviewPage loading", () => {
      wrapper = shallow(<McqPreviewPage {...mockMcqPreviewPage} />);
    });
    then("McqPreviewPage will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("WordCloudPreview component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("WordCloudPreview loading", () => {
      wrapper = shallow(<WordCloudPreview {...mockWordCloudPreviewPage} />);
    });
    then("WordCloudPreview will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("MultimediaPreviewScreen component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("MultimediaPreviewScreen loading", () => {
      wrapper = shallow(<MultimediaPreviewScreen {...mockMultimediaPreviewPage1} />);
      wrapper = shallow(<MultimediaPreviewScreen {...mockMultimediaPreviewPage2} />);
    });
    then("MultimediaPreviewScreen will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("MatchingQuesPreview component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("MatchingQuesPreview loading", () => {
      wrapper = shallow(<MatchingQuesPreview {...mockMatchingQuesPropsmock} />);
      wrapper= shallow(<MatchingQuesPreview {...mockMatchingQuesPropsmock2} />);
    });
    then("MatchingQuesPreview will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("ChartPreview component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let wrapper2: ShallowWrapper
    given("ChartPreview loading", () => {
      wrapper = shallow(<ChartPreview {...mockChartPreviewPropsmock} />);
      wrapper2 = shallow(<ChartPreview {...mockChartPreviewPropsmock2} />);
    });
    then("ChartPreview will load with out errors", () => {
      expect(wrapper).toBeTruthy();
      expect(wrapper2).toBeTruthy();
    });
  });
  test("VennDiagramPreview component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("VennDiagramPreview loading", () => {
      wrapper = shallow(<VennDiagramPreview {...mockVennDiagramPreviewPropsmock} />);
    });
    then("VennDiagramPreview will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("ShareLinkModal component when role is Teacher", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("ShareLinkModal loading when role is Teacher", () => {
      const mockProps={
        role:Roles.TEACHER
      }
      wrapper = shallow(<ShareLinkModal {...mockProps} />);
    });
    then("ShareLinkModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    }); 
  }); 
  test("SharedSelectedPractice component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("SharedSelectedPractice loading", () => {
      const mockProps={
        currentLocation: "Current Location",
        locations: ["Location 1", "Location 2"],
        redirect:jest.fn(),
        sharedData:{
          data: [
          { id: 1, name: "Item 1", createdOn: "Complete" },
          { id: 2, name: "Item 2", createdOn: "Complete" },
        ],},
        downloadLesson:jest.fn(),
        selectedLessons:jest.fn()
      }
      wrapper = shallow(<SharedSelectedPractice {...mockProps} />);
    });
    then("SharedSelectedPractice will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("SharedSelectedPractice functions are executed with out errors", () => {
      wrapper.find(`[data-test-id="download-option"]`).at(0).simulate('click')
      wrapper.find(`[data-test-id="action-icon"]`).at(0).simulate("click", { preventDefault: jest.fn() })
      wrapper.find(`[data-test-id="view-option"]`).at(0).simulate('click')
    });
  });
  test("TeacherCustomContextMenu for folder component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("TeacherCustomContextMenu for folder loading", () => {
      wrapper = shallow(<TeacherCustomContextMenu {...contextMenuForTeacheRolePropsMock2} />);
    });
    then("TeacherCustomContextMenu for folder will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("TeacherCustomContextMenu for folder functions are executed with out errors", () => {
      wrapper.find(`[data-test-id="move-to"]`).at(0).simulate('click')
      wrapper.find(`[data-test-id="edit-option"]`).at(0).simulate('click')
      const handleDeleteOpen : any =wrapper.find(`[data-test-id="open-delete-modal"]`).at(0)
      handleDeleteOpen.simulate('click',{preventDefault:()=>{}})
    });
  });
  test("SaveAnnotationPopUp component", ({ given,when, then }) => {
    let wrapper: ShallowWrapper;
    const mockHandleSaveClick = jest.fn();
    given("SaveAnnotationPopUp loading", () => {
      const propsMock={
        onClose:jest.fn(),
        handleHighlightText:jest.fn(),
        type:"lesson_markup_tool",
        handleSaveClick: mockHandleSaveClick,
        checkSignIn: jest.fn()
      }
      wrapper = shallow(<PopUp {...propsMock} />);
    });
    when("I click on save button without switching save to drive", () => {
      const handleMove : any =wrapper.find(`[data-test-id="move-btn"]`)
      handleMove.props().handleClick()      
    });
    then("It will save the lesson with specific information", () => {
      expect(mockHandleSaveClick).toHaveBeenCalledWith('lesson_markup_tool', false);
    });
    when("I change the switch status", () => {
      const changeSwitch : any =wrapper.find(`[data-test-id="toggle"]`)
      changeSwitch.simulate('change', { target: { checked: true } });
    });
    then("It will change the status of swtich", () => {
      const changeSwitch : any =wrapper.find(`[data-test-id="toggle"]`)      

      expect(changeSwitch.prop('checked')).toEqual(true);
    });
    then("SaveAnnotationPopUp will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("CatalogueController student component", ({ given, then,when }) => {
    let wrapper: ShallowWrapper;
    let instance: CatalogueController;
    let studentWrapper: CatalogueController
    let message: Message;

    given("CatalogueController studentloading", () => {
      wrapper = shallow(<Catalogue {...screenProps} />);
      instance = wrapper.instance() as CatalogueController;
      studentWrapper = wrapper.instance() as CatalogueController
    });
    when("DeleteStudentLibrary will fetch in the catoulogue", () => {
      mockAPICallPrivacyPolicy(instance, "apiDeleteStudentLessonCallId", deleteLibraryResponse);
    });
    when("DeleteStudentLibrary quiz will fetch in the catoulogue", () => {
      instance.setState({currentLocation:"Quizzes"})
      instance.deleteStudentLibrary("1","quiz");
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
        { message: "Delete successfully" }
      );
      instance.apiDeleteLessonFolderCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("pageNoPractice")).toEqual(1);
      expect(wrapper.state("successBarData")).toEqual({
        message:"",
        type:""
      })    });
  });
  test("DeleteConfirmationModal studnent component", ({ given, then, when }) => {
    let wrapper: ShallowWrapper;
    let instance: CatalogueController
    given("DeleteConfirmationModal loading", () => {
      wrapper = shallow(<DeleteConfirmationModal {...deleteLessonFolderModalPropsMock}/>);
      instance = wrapper.instance() as CatalogueController
    });
    when("DeleteConfirmationModal will load", () => {
      let sucessfulcontinueButtonComponent = findByTestID(wrapper, "deleteBtn");
      sucessfulcontinueButtonComponent.simulate("click");
    });
  })

  test("Checking access when user is logged in", ({ given,when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: CatalogueController;
    let message: Message;

    const receivedReqApiMessage = new Message(
      getName(MessageEnum.RestAPIResponceMessage)
    );

   
    given("I am user coming via share link and is logged in", () => {
      wrapper = shallow(<Catalogue {...screenProps} />);
      instance = wrapper.instance() as CatalogueController;
    });

    when("I am not the teacher who have permission", async() => {
      

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { error: "Not found" }
      );
      instance.checkAccessForLesson = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });

    then("Api will give error and I will be shown access denied page", () => {
      expect(instance.checkAccessForLesson).toBeDefined();
    });

  });




  test("CatalogueController components", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: CatalogueController;
    let studentWrapper: CatalogueController
    let message: Message;
  
    given("CatalogueController loading", () => {
      wrapper = shallow(<Catalogue {...screenProps} />);
    });

    when("CatalogueController loading without error", async() => {
      instance = wrapper.instance() as CatalogueController;
    });

    then("getTeacherList API will load with out errors", () => {
      instance.getTeacherLibraryData(1);
      window.localStorage.setItem("role", "Sub-Admins");
      expect(window.localStorage.getItem("role")).toBe(Roles.SUB_ADMIN)
      instance.componentDidMount()

      window.localStorage.setItem("authToken", "token");

    });
    test("LessonPreviewPage component when data storage limit exceeds", ({ given, then }) => {
      let wrapper: ShallowWrapper;
      given("LessonPreviewPage loading", () => {
        wrapper = shallow(<LessonPreviewPage {...lessonPreviewPagePropsMock1}  />);
      });
      then("LessonPreviewPage functions will execute  with out errors", () => {
        expect(wrapper).toBeTruthy();
      });
    });
})});

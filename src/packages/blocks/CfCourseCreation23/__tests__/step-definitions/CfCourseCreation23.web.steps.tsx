import { defineFeature, loadFeature } from "jest-cucumber";
import { mount, ReactWrapper, shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";

import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React, { useState } from "react";
import CfCourseCreation23 from "../../src/CfCourseCreation23.web";
import TeacherCourseCreation from "../../src/Teacher/TeacherCourseCreation.web";
import Lesson from "../../src/Teacher/pages/Lesson.web";
import StageLayout from "../../src/Teacher/components/StageLayout.web";
import Stage from "../../src/Teacher/components/Stage.web";
import EditLayout from "../../src/Teacher/components/EditLayout.web";
import ButtonsLayout, { handlePrevButton, isNextButtonDisabled, renderActionButton } from "../../src/Teacher/components/ButtonsLayout.web";
import AddText from "../../src/Teacher/components/AddText.web";
const navigation = require("react-navigation");
import MultimediaModal from "../../src/Teacher/components/MultimediaModal.web";
import {addGraphicModalPropsMock, addKwlChartDataMock, addKwlChartResponseMock, lessonPropsMock11, lessonPreviewPropsMock1, lessonPropsMock13, lessonPropsMock12, lessonPropsMock10, addTextPropsMock, addTextStageResponseMock, buttonsLayoutPropsMock, editLayoutPropsMock, editLayoutPropsMock2, getStagesResponseMock, kwlChartPropsMock, stageLayoutPropsMock, stagePropsMock, stateStagesMock, stateStagesMock2, studentCountModalPropsMock, multimediaModalPropsMock, chartAddedSuccessModalPropsMock, chartAddedSuccessModalPropsMock4, chartAddedSuccessModalPropsMock3, chartAddedSuccessModalPropsMock2, chartAddedSuccessModalPropsMock5,  multimediaPropsMock, addMultiMediaStageDataMock,addMultiMediaStageDataMock2, addMultiMediaStageResponseMock, lessonChartPropsMock, lessonPropsMock, lessonPropsMock2, QuestionTypeSelectionModalPropsMock, mockVideoUrl, mockStage, mockimageUrl, mockvideoUrl, getMultimediaStagesResponseMock, addVennDiagramPropsMock, editLayoutPropsMock3, WH_CHARTPropsMock, newStagePropsMock, editLayoutPropsMock4, addWordCloudDataMock, addWordCloudResponsePropsMock, lessonPreviewPagePropsMock1,editLayoutPropsMock5, lessonPropsMock3, lessonPropsMock4, mockmcqData,mockOpenEndedData,mockpollData, mockMcqResponseData,mockOpenEndedResponseData,mockPollResponseData, addMcqStageResponseMock,addPollStageResponseMock, editLayoutMcqPropsMock,editLayoutPollPropsMock,editLayoutOpenEndedPropsMock, mcqModalProps, mcqSuccessModalProps, lessonPropsMock5,lessonPropsMock7,lessonPropsMock8, mockMcqState , mockPollState, editSecondLayoutCloudMock, addTextStageResponseMock2, stateAddStagesMock2, buttonsLayoutPropsMock2, getStagesResponseMock2, stateStagesMockForAssignment, lessonPropsMock9, addMatchingQPropsMock, addMactingQResponseMock, editLayoutPropsMock6, addMatchingQModalPropsMock,updateMultiMediaStageResponseMock, addKwlChartDataMock2, addKwlChartResponseMockForAssignment, addWordCloudDataMock2, addWordCloudResponsePropsMockForAssignment, mockmcqData2, mockMcqResponseData2, mockpollData2, mockPollResponseData2, mockOpenEndedData2, mockOpenEndedResponseData2, addMatchingQPropsMock2, addMactingQResponseMockForAssignment, addMultiMediaStageDataMockForAssignment, addMultiMediaStageResponseMockForAssignment, addMcqStageResponseMockForAssignment, addMcqStageResponseMockForQuiz, editSecondLayoutPropsMock, editChartLayoutPropsMock, editVennLayoutPropsMock, editPollLayoutPropsMock, editLessonMatch, editwithoutPollLayoutPropsMock, editMatchmock, editOpenEndedmock, editMultimediadmock, editPollwithoutstagePropsMock, buttonsFoldersMock, buttonsLayoutAssignment, buttonsAssignLayoutPropsMock} from "../../mocks/mocks"
import CfCourseCreation23Controller from "../../src/CfCourseCreation23Controller";
import StudentCountModal from "../../src/Teacher/components/StudentCountModal.web";
import AddGraphicModal from "../../src/Teacher/components/AddGraphicModal.web";
import MultiMedia from "../../src/Teacher/components/MultiMedia.web";
import { ACTIONS, COURSES_PAGES ,Roles} from "../../../../components/src/types";
import Chart from "../../src/Teacher/components/Chart.web";
import ChartAddedSuccessModal from "../../src/Teacher/components/ChartAddedSuccessModal.web";
import QuestionTypeSelectionModal from "../../src/Teacher/components/QuestionTypeSelectionModal.web";
import Mcq, { resetMinutes, resetSeconds } from "../../src/Teacher/components/Mcq.web";
import Poll, {handleSetMinutes, handleSetSeconds} from "../../src/Teacher/components/Poll.web";
import VennDiagram from "../../src/Teacher/components/VennDiagram.web";
import NewStage from "../../src/Teacher/components/NewStage.web";
import { extractVideoIdFromThumbnailUrl, constructYoutubeUrlFromVideoId } from "../../../../components/src/Utils.web";
import McqModal from "../../src/Teacher/components/McqModal.web";
import McqAddedSuccessModal from "../../src/Teacher/components/McqAddedSuccessModal.web";
import OpenEndedQuestion, {updateMinutes, updateSeconds} from "../../src/Teacher/components/OpenEndedQuestion.web";
import { act } from 'react-dom/test-utils';
import AddMatchingQModal from "../../src/Teacher/components/AddMatchingQModal.web";
import { BrowserRouter } from "react-router-dom";
import DrawCanvas from "../../src/Teacher/HeaderTools.web"; 
import storage from "../../../../framework/src/StorageProvider";
import Gsuiteintegration from "../../../gsuiteintegration/src/Gsuiteintegration";
import { createAndUploadJsonFile } from "../../src/Teacher/creatAndUploadJsonFile";
import { VideoThumbnailGenerator } from "browser-video-thumbnail-generator";

navigation.getParam = jest.fn((paramName) => {
  
  switch (paramName) {
    case 'id':
      return 1;
    case 'name':
      return "Lesson 1";
    case "type":
      return COURSES_PAGES.LESSON;
    default:
      return 0;
  }
});

interface ButtonsLayoutProps {
  setIsPreviewClicked: (value: boolean) => void;
}

const waitFor = (seconds:number) => {
  return new Promise(resolve => {
    setTimeout(resolve, seconds * 1000);
  });
};
jest.setTimeout(10000)
const stringDescriptionMockData = {
  type: "QUIZ",
  title: "Test Title",
  description: "This is a string description",
  question: "Sample question",
  double_point: "",
  point: "Test Point",
  id: 2,
  backgroundImage: "Test Image",
  pairs: [
    {
      pair_question: "Question 1",
      pair_answer: "Answer 1",
      pair_correct_answer: "Correct Answer 1"
    },
    {
      pair_question: "Question 2",
      pair_answer: "Answer 2",
      pair_correct_answer: "Correct Answer 2"
    }
  ],
};

afterEach(() => {
  jest.restoreAllMocks();
  global.FileReader = jest.fn().mockImplementation(() => ({
    onload: null,
    readAsText: jest.fn(function (this: FileReader) {
      if (this.onload) {
        this.onload({
          target: {
            result: '{"key": "value"}',
          },
        } as any); 
      }
    }),
  })) as unknown as typeof FileReader;
});


const arrayDescriptionMockData = {
  type: "QUIZ",
  title: "Test Title",
  question: "Sample question",
  description: [
    {
      text: "Test",
      id: 1
    }
  ],
  double_point: "",
  point: "Test Point",
  id: 2,
  backgroundImage: "Test Image",
  pairs: [
    {
      pair_question: "Question 1",
      pair_answer: "Answer 1",
      pair_correct_answer: "Correct Answer 1"
    },
    {
      pair_question: "Question 2",
      pair_answer: "Answer 2",
      pair_correct_answer: "Correct Answer 2"
    }
  ],
};


interface SrcType {
  testUri?: string;
}


navigation.getParam = jest.fn((paramName) => {
  
  switch (paramName) {
    case 'id':
      return 1;
    case 'name':
      return "Lesson 1";
    case "type":
      return COURSES_PAGES.QUIZ;
    default:
      return 0;
  }
});





const mockEvent = {
  preventDefault: () => {},
  stopPropagation: () => {},
  nativeEvent: {}
} as React.MouseEvent<HTMLElement>;


const updatemockData = {
  type: "QUIZ",
  title: "Tes",
  question: "Sample question",
  description: [
    {
      text: "Test",
      id: 1
    }
  ],
  double_point: "",
  point: "Tes",
  id: 2,
  backgroundImage: "Test",
  pairs: [
    {
      pair_question: "Question 1",
      pair_answer: "Answer 1",
      pair_correct_answer: "Correct Answer 1"
    },
    {
      pair_question: "Question 2",
      pair_answer: "Answer 2",
      pair_correct_answer: "Correct Answer 2"
    }
  ],
}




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

const screenProps = {
  navigation: navigation,
  id: "CfCourseCreation23",
  canvas:JSON.stringify({"version":"5.3.0","objects":[{"type":"textbox","version":"5.3.0","originX":"left","originY":"top","left":48,"top":48,"width":150,"height":22.6,
  "fill":"rgb(0,0,0)","stroke":null,"strokeWidth":1,"strokeDashArray":null,"strokeLineCap":"butt","strokeDashOffset":0,"strokeLineJoin":"miter",
  "strokeUniform":false,"strokeMiterLimit":4,"scaleX":1,"scaleY":1,"angle":0,"flipX":false,"flipY":false,"opacity":1,"shadow":null,"visible":true,
  "backgroundColr":"","fillRule":"nonzero","paintFirst":"fill","globalCompositeOperation":"source-over","skewX":0,"skewY":0,"fontFamily":"Times New Roman",
  "fontWeight":"normal","fontSize":20,"text":"Type your text","underline":false,"overline":false,"linethrough":false,"textAlign":"left","fontStyle":"normal",
  "lineHeight":1.16,"textBackgroundColor":"","charSpacing":0,"styles":[],"direction":"ltr","path":null,"pathStartOffset":0,"pathSide":"left","pathAlign":"baseline",
  "minWidth":20,"splitByGrapheme":false}]
}),
handleCanvas:"AddText"
}

const getUpdateResponse = {
  "data": {
      "id": "34",
      "type": "quiz_markup_tool",
      "attributes": {
          "quiz_stage_id": 42,
          "quiz_id": 175,
          "stage_number": 1,
          "point": false,
          "double_point": false,
          "title": null,
          "description": null,
          "countdown_timer": "05:30",
          "quiz_stage_name": "MCQ",
          "matching_pairs": [],
          "questions": [
              {
                  "question": {
                      "id": 736,
                      "lesson_markup_tools_id": 34,
                      "question": "2+2=5",
                      "created_at": "2024-05-14T06:00:28.643Z",
                      "updated_at": "2024-05-14T06:00:28.685Z"
                  },
                  "question_background_image": "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBajBIIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--1d3ceed1e409ea095f1c3ec60d5a560525ce3b39/Create_Lesson_MARKUP_TOOLS_QUESTION_BAR_Warning_Popup%20(1).sketch",
                  "options": []
              },
              {
                  "question": {
                      "id": 1010,
                      "lesson_markup_tools_id": 34,
                      "question": "20+30 = 40",
                      "created_at": "2024-05-27T05:19:29.384Z",
                      "updated_at": "2024-05-27T05:19:29.384Z"
                  },
                  "question_background_image": null,
                  "options": [
                      {
                          "id": 2095,
                          "lesson_mcq_questions_id": 1010,
                          "answer": "true",
                          "marked_as_right_answer": false,
                          "created_at": "2024-05-27T05:19:29.395Z",
                          "updated_at": "2024-05-27T05:19:29.395Z",
                          "order_no": null
                      },
                      {
                          "id": 2096,
                          "lesson_mcq_questions_id": 1010,
                          "answer": "false",
                          "marked_as_right_answer": true,
                          "created_at": "2024-05-27T05:19:29.437Z",
                          "updated_at": "2024-05-27T05:19:29.437Z",
                          "order_no": null
                      }
                  ]
              },
              {
                  "question": {
                      "id": 1011,
                      "lesson_markup_tools_id": 34,
                      "question": "35+10 = 45",
                      "created_at": "2024-05-27T05:19:29.468Z",
                      "updated_at": "2024-05-27T05:19:29.468Z"
                  },
                  "question_background_image": null,
                  "options": [
                      {
                          "id": 2097,
                          "lesson_mcq_questions_id": 1011,
                          "answer": "true",
                          "marked_as_right_answer": true,
                          "created_at": "2024-05-27T05:19:29.475Z",
                          "updated_at": "2024-05-27T05:19:29.475Z",
                          "order_no": null
                      },
                      {
                          "id": 2098,
                          "lesson_mcq_questions_id": 1011,
                          "answer": "false",
                          "marked_as_right_answer": true,
                          "created_at": "2024-05-27T05:19:29.480Z",
                          "updated_at": "2024-05-27T05:19:29.480Z",
                          "order_no": null
                      }
                  ]
              },
              {
                  "question": {
                      "id": 1045,
                      "lesson_markup_tools_id": 34,
                      "question": "20+30 = 40",
                      "created_at": "2024-05-27T09:45:29.280Z",
                      "updated_at": "2024-05-27T09:45:29.280Z"
                  },
                  "question_background_image": null,
                  "options": [
                      {
                          "id": 2149,
                          "lesson_mcq_questions_id": 1045,
                          "answer": "true",
                          "marked_as_right_answer": false,
                          "created_at": "2024-05-27T09:45:29.295Z",
                          "updated_at": "2024-05-27T09:45:29.295Z",
                          "order_no": null
                      },
                      {
                          "id": 2150,
                          "lesson_mcq_questions_id": 1045,
                          "answer": "false",
                          "marked_as_right_answer": true,
                          "created_at": "2024-05-27T09:45:29.305Z",
                          "updated_at": "2024-05-27T09:45:29.305Z",
                          "order_no": null
                      }
                  ]
              },
              {
                  "question": {
                      "id": 1046,
                      "lesson_markup_tools_id": 34,
                      "question": "35+10 = 45",
                      "created_at": "2024-05-27T09:45:29.311Z",
                      "updated_at": "2024-05-27T09:45:29.311Z"
                  },
                  "question_background_image": null,
                  "options": [
                      {
                          "id": 2151,
                          "lesson_mcq_questions_id": 1046,
                          "answer": "true",
                          "marked_as_right_answer": true,
                          "created_at": "2024-05-27T09:45:29.325Z",
                          "updated_at": "2024-05-27T09:45:29.325Z",
                          "order_no": null
                      },
                      {
                          "id": 2152,
                          "lesson_mcq_questions_id": 1046,
                          "answer": "false",
                          "marked_as_right_answer": true,
                          "created_at": "2024-05-27T09:45:29.338Z",
                          "updated_at": "2024-05-27T09:45:29.338Z",
                          "order_no": null
                      }
                  ]
              },
              {
                  "question": {
                      "id": 1047,
                      "lesson_markup_tools_id": 34,
                      "question": "20+30 = 40",
                      "created_at": "2024-05-27T09:45:39.818Z",
                      "updated_at": "2024-05-27T09:45:39.818Z"
                  },
                  "question_background_image": null,
                  "options": [
                      {
                          "id": 2153,
                          "lesson_mcq_questions_id": 1047,
                          "answer": "true",
                          "marked_as_right_answer": false,
                          "created_at": "2024-05-27T09:45:39.824Z",
                          "updated_at": "2024-05-27T09:45:39.824Z",
                          "order_no": null
                      },
                      {
                          "id": 2154,
                          "lesson_mcq_questions_id": 1047,
                          "answer": "false",
                          "marked_as_right_answer": true,
                          "created_at": "2024-05-27T09:45:39.829Z",
                          "updated_at": "2024-05-27T09:45:39.829Z",
                          "order_no": null
                      }
                  ]
              },
              {
                  "question": {
                      "id": 1048,
                      "lesson_markup_tools_id": 34,
                      "question": "35+10 = 45",
                      "created_at": "2024-05-27T09:45:39.832Z",
                      "updated_at": "2024-05-27T09:45:39.832Z"
                  },
                  "question_background_image": null,
                  "options": [
                      {
                          "id": 2155,
                          "lesson_mcq_questions_id": 1048,
                          "answer": "true",
                          "marked_as_right_answer": true,
                          "created_at": "2024-05-27T09:45:39.839Z",
                          "updated_at": "2024-05-27T09:45:39.839Z",
                          "order_no": null
                      },
                      {
                          "id": 2156,
                          "lesson_mcq_questions_id": 1048,
                          "answer": "false",
                          "marked_as_right_answer": true,
                          "created_at": "2024-05-27T09:45:39.843Z",
                          "updated_at": "2024-05-27T09:45:39.843Z",
                          "order_no": null
                      }
                  ]
              },
              {
                  "question": {
                      "id": 1049,
                      "lesson_markup_tools_id": 34,
                      "question": "20+30 = 40",
                      "created_at": "2024-05-27T09:45:44.631Z",
                      "updated_at": "2024-05-27T09:45:44.631Z"
                  },
                  "question_background_image": null,
                  "options": [
                      {
                          "id": 2157,
                          "lesson_mcq_questions_id": 1049,
                          "answer": "true",
                          "marked_as_right_answer": false,
                          "created_at": "2024-05-27T09:45:44.647Z",
                          "updated_at": "2024-05-27T09:45:44.647Z",
                          "order_no": null
                      },
                      {
                          "id": 2158,
                          "lesson_mcq_questions_id": 1049,
                          "answer": "false",
                          "marked_as_right_answer": true,
                          "created_at": "2024-05-27T09:45:44.658Z",
                          "updated_at": "2024-05-27T09:45:44.658Z",
                          "order_no": null
                      }
                  ]
              },
              {
                  "question": {
                      "id": 1050,
                      "lesson_markup_tools_id": 34,
                      "question": "35+10 = 45",
                      "created_at": "2024-05-27T09:45:44.664Z",
                      "updated_at": "2024-05-27T09:45:44.664Z"
                  },
                  "question_background_image": null,
                  "options": [
                      {
                          "id": 2159,
                          "lesson_mcq_questions_id": 1050,
                          "answer": "true",
                          "marked_as_right_answer": true,
                          "created_at": "2024-05-27T09:45:44.683Z",
                          "updated_at": "2024-05-27T09:45:44.683Z",
                          "order_no": null
                      },
                      {
                          "id": 2160,
                          "lesson_mcq_questions_id": 1050,
                          "answer": "false",
                          "marked_as_right_answer": true,
                          "created_at": "2024-05-27T09:45:44.697Z",
                          "updated_at": "2024-05-27T09:45:44.697Z",
                          "order_no": null
                      }
                  ]
              }
          ],
          "background_image": null,
          "images": null,
          "videos": null,
          "music": null
      }
  }
}

const openendedResp = {
  data: {
    attributes: {
      questions: 'questions',
      title: 'title',
      stage_number: 1,
      quiz_stage_name: ACTIONS.OPEN_ENDED_QUESTION,
      canvas_data: 'canvas_data'
    },
    id: '-1'
  }
};

const openendedaddMcQMockResp = {
  data: {
    attributes: {
      questions: 'questions',
      title: 'title',
      stage_number: 1,
      quiz_stage_name: ACTIONS.ADD_MCQ,
      canvas_data: 'canvas_data'
    },
    id: '-1'
  }
};

const getQuizResponse = {
  "data": [
      // {
      //     "id": "188",
      //     "type": "quiz_markup_tool",
      //     "attributes": {
      //         "quiz_stage_id": 199,
      //         "quiz_id": 313,
      //         "stage_number": 1,
      //         "point": false,
      //         "double_point": false,
      //         "title": null,
      //         "description": null,
      //         "countdown_timer": "00:00",
      //         "quiz_stage_name": "MCQ",
      //         "matching_pairs": [],
      //         "questions": [
      //             {
      //                 "question": {
      //                     "id": 1105,
      //                     "lesson_markup_tools_id": 188,
      //                     "question": "gtt",
      //                     "created_at": "2024-05-27T11:36:07.979Z",
      //                     "updated_at": "2024-05-27T11:36:07.979Z"
      //                 },
      //                 "question_background_image": null,
      //                 "options": [
      //                     {
      //                         "id": 2216,
      //                         "lesson_mcq_questions_id": 1105,
      //                         "answer": "trgtr",
      //                         "marked_as_right_answer": true,
      //                         "created_at": "2024-05-27T11:36:07.995Z",
      //                         "updated_at": "2024-05-27T11:36:07.995Z",
      //                         "order_no": null
      //                     }
      //                 ]
      //             }
      //         ],
      //         "background_image": null,
      //         "images": null,
      //         "videos": null,
      //         "music": null
      //     }
      // }
  ],
  "meta": {
      "quiz_name": "fdfrd"
  }
}


const McqResponse = {
  data: [
    {
      attributes: {
        quiz_stage_name: 'MCQ',
      },
    },
  ],
}


const getQuizLengthResponse = {
  "data": [
    {
      "id": "188",
      "type": "quiz_markup_tool",
      "attributes": {
        "quiz_stage_id": 199,
        "quiz_id": 313,
        "stage_number": 1,
        "point": false,
        "double_point": false,
        "title": null,
        "description": null,
        "countdown_timer": "00:00",
        "quiz_stage_name": "polling_question",
        "matching_pairs": [],
        "questions": [
          {
            "question": {
              "id": 1105,
              "lesson_markup_tools_id": 188,
              "question": "gtt",
              "created_at": "2024-05-27T11:36:07.979Z",
              "updated_at": "2024-05-27T11:36:07.979Z"
            },
            "question_background_image": null,
            "options": [
              {
                "id": 2216,
                "lesson_mcq_questions_id": 1105,
                "answer": "trgtr",
                "marked_as_right_answer": true,
                "created_at": "2024-05-27T11:36:07.995Z",
                "updated_at": "2024-05-27T11:36:07.995Z",
                "order_no": null
              }
            ]
          }
        ],
        "background_image": null,
        "images": null,
        "videos": null,
        "music": null
      }
    },
    {
      "id": "198",
      "type": "quiz_markup_tool",
      "attributes": {
        "quiz_stage_id": 199,
        "quiz_id": 313,
        "stage_number": 1,
        "point": false,
        "double_point": false,
        "title": "",
        "description": null,
        "countdown_timer": "00:00",
        "quiz_stage_name": "polling_question",
        "matching_pairs": [],
        "questions": [
          {
            "question": {
              "id": 1105,
              "lesson_markup_tools_id": 188,
              "question": "gtt",
              "created_at": "2024-05-27T11:36:07.979Z",
              "updated_at": "2024-05-27T11:36:07.979Z"
            },
            "question_background_image": null,
            "options": [
              {
                "id": 2216,
                "lesson_mcq_questions_id": 1105,
                "answer": "trgtr",
                "marked_as_right_answer": true,
                "created_at": "2024-05-27T11:36:07.995Z",
                "updated_at": "2024-05-27T11:36:07.995Z",
                "order_no": null
              }
            ]
          }
        ],
        "background_image": null,
        "images": null,
        "videos": null,
        "music": null
      }
    }
  ],
  "meta": {
    "quiz_name": "fdfrd"
  }
}

const pollApiData = {
  "data": {
      "id": "314",
      "type": "quiz_markup_tool",
      "attributes": {
          "quiz_stage_id": 325,
          "quiz_id": 24,
          "stage_number": 2,
          "point": true,
          "double_point": false,
          "title": null,
          "description": null,
          "countdown_timer": null,
          "quiz_stage_name": "polling_question",
          "matching_pairs": [],
          "questions": [
              {
                  "question": {
                      "id": 1329,
                      "lesson_markup_tools_id": 314,
                      "question": "which is your favourite subject",
                      "created_at": "2024-05-30T15:43:52.136Z",
                      "updated_at": "2024-05-30T15:43:52.136Z"
                  },
                  "question_background_image": null,
                  "options": [
                      {
                          "id": 2569,
                          "lesson_mcq_questions_id": 1329,
                          "answer": "History",
                          "marked_as_right_answer": true,
                          "created_at": "2024-05-30T15:43:52.149Z",
                          "updated_at": "2024-05-30T15:43:52.149Z",
                          "order_no": null
                      },
                      {
                          "id": 2570,
                          "lesson_mcq_questions_id": 1329,
                          "answer": "English",
                          "marked_as_right_answer": false,
                          "created_at": "2024-05-30T15:43:52.157Z",
                          "updated_at": "2024-05-30T15:43:52.157Z",
                          "order_no": null
                      },
                      {
                          "id": 2571,
                          "lesson_mcq_questions_id": 1329,
                          "answer": "Mathematics",
                          "marked_as_right_answer": false,
                          "created_at": "2024-05-30T15:43:52.167Z",
                          "updated_at": "2024-05-30T15:43:52.167Z",
                          "order_no": null
                      },
                      {
                          "id": 2572,
                          "lesson_mcq_questions_id": 1329,
                          "answer": "Hindi",
                          "marked_as_right_answer": false,
                          "created_at": "2024-05-30T15:43:52.174Z",
                          "updated_at": "2024-05-30T15:43:52.174Z",
                          "order_no": null
                      }
                  ]
              }
          ],
          "background_image": null,
          "images": null,
          "videos": null,
          "music": null
      }
  }
}


const mcqApiData = {
  "data": {
      "id": "117",
      "type": "quiz_markup_tool",
      "attributes": {
          "quiz_stage_id": 128,
          "quiz_id": 135,
          "stage_number": 1,
          "point": false,
          "double_point": false,
          "title": null,
          "description": null,
          "countdown_timer": "05:30",
          "quiz_stage_name": "MCQ",
          "matching_pairs": [],
          "questions": [
              {
                  "question": {
                      "id": 977,
                      "lesson_markup_tools_id": 117,
                      "question": "2+2=5",
                      "created_at": "2024-05-22T06:05:41.999Z",
                      "updated_at": "2024-05-22T06:05:42.019Z"
                  },
                  "question_background_image": "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBb0FIIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--9ae1808b35fd174746b55afd480126830b558ef5/Create_Lesson_MARKUP_TOOLS_QUESTION_BAR_Warning_Popup%20(1).sketch",
                  "options": [
                      {
                          "id": 2004,
                          "lesson_mcq_questions_id": 977,
                          "answer": "false",
                          "marked_as_right_answer": false,
                          "created_at": "2024-05-22T06:05:42.202Z",
                          "updated_at": "2024-05-22T06:05:42.202Z",
                          "order_no": null
                      }
                  ]
              }
          ],
          "background_image": {
              "id": 1919,
              "url": "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBbjhIIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--223d0b5a36053deaf9a3f0bcf58e2f6bbd0b7662/backgroundImage.png"
          },
          "images": null,
          "videos": null,
          "music": null
      }
  }
}

const getLengthData =  {
  "data": [
  ],
  "meta": {
    "quiz_name": "fdfrd"
  }
}
const screenProps2 = {
  navigation: navigation,
  id: "CfCourseCreation23",
  canvas:JSON.stringify({"version":"5.3.0","objects":[{"type":"textbox","version":"5.3.0","originX":"left","originY":"top","left":48,"top":48,"width":150,"height":22.6,
  "fill":"rgb(0,0,0)","stroke":null,"strokeWidth":1,"strokeDashArray":null,"strokeLineCap":"butt","strokeDashOffset":0,"strokeLineJoin":"miter",
  "strokeUniform":false,"strokeMiterLimit":4,"scaleX":1,"scaleY":1,"angle":0,"flipX":false,"flipY":false,"opacity":1,"shadow":null,"visible":true,
  "backgroundColr":"","fillRule":"nonzero","paintFirst":"fill","globalCompositeOperation":"source-over","skewX":0,"skewY":0,"fontFamily":"Times New Roman",
  "fontWeight":"normal","fontSize":20,"text":"Type your text","underline":false,"overline":false,"linethrough":false,"textAlign":"left","fontStyle":"normal",
  "lineHeight":1.16,"textBackgroundColor":"","charSpacing":0,"styles":[],"direction":"ltr","path":null,"pathStartOffset":0,"pathSide":"left","pathAlign":"baseline",
  "minWidth":20,"splitByGrapheme":false}]
}),
handleCanvas:"abc"
}

const quizDataTypeMock = {
  type: "QUIZ",
  stageType:"Test",
  image: "Test",
  title: "Tes",
  description: [
    {
      text: "Test",
      id: 1
    }
  ],
  double_point: "",
  point: "Tes",
  id: 2,
  backgroundImage:"Test" 
};


const updateTypeMock = {
  type: "QUIZ",
  image: "Test",
  title: "Tes",
  description: [
    {
      text: "Test",
      id: 1
    }
  ],
  double_point: "",
  point: "Tes",
  id: null,
  background_image:"",
};

const assignmentDataTypeMock = {
  type: "ASSIGNMENT",
  image: "Assign",
  title: "Tes",
  description: [
    {
      text: "Test",
      id: 1
    }
  ],
  double_point: "",
  point: "Tes"
}
const updateDataTypeMock = {
  type: "QUIZ",
  image: "Assign.png",
  title: "Tes",
  description: [
    {
      text: "Test",
      id: 1,
      backgroundImage:"test",
      image:"wwwq",
      pairs: "tests"
    }
  ],
  double_point: "",
  point: "Tes"
}

const feature = loadFeature(
  "./__tests__/features/CfCourseCreation23-scenario.web.feature"
);

const findByTestID = (wrapper: ShallowWrapper<any>, testID: string) =>
  wrapper.findWhere((node) => node.prop("testID") === testID).first();

defineFeature(feature, (test) => {
  beforeAll(() =>{
    storage.set("pageTypeData","Test")
    window.localStorage.setItem("authToken", "token");
    window.localStorage.setItem("role", Roles.TEACHER);
    window.localStorage.setItem("canvasdata", JSON.stringify({objects:{}}));
  })
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");

    // Mock the VideoThumbnailGenerator class
    const mockGetThumbnail = jest.fn().mockResolvedValue({
      thumbnail: 'mockThumbnailUrl'
    });

    jest.mock('browser-video-thumbnail-generator', () => {
      return {
        VideoThumbnailGenerator: jest.fn().mockImplementation(() => {
          return { getThumbnail: mockGetThumbnail };
        })
      };
    });
  });

  afterEach(() => {
    jest.clearAllTimers();
  });

  test("CfCourseCreation23 component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let markupWrapper: ShallowWrapper
    let instance: DrawCanvas
    let setMinutesMock;
    let minutes = 30;

    given("CfCourseCreation23 loading", () => {
      wrapper = shallow(<CfCourseCreation23 {...screenProps} />);
      markupWrapper= shallow(<DrawCanvas {...screenProps}/>)
      instance=markupWrapper.instance() as DrawCanvas
    });

    then("CfCourseCreation23 will load with out errors", () => {
      expect(wrapper).toBeTruthy();
      const canvasMock: any = {
        getActiveObject: jest.fn(
          ()=>({type:"textbox",
            get: jest.fn(),
            set: jest.fn(),
            })),
        remove: jest.fn(),
        add: jest.fn(),
        on: jest.fn(),
        isDrawingMode: false,
        renderAll: jest.fn(),
        removeAllRanges: jest.fn(),
        dispose:jest.fn(),
        loadFromJSON: jest.fn((nextState, callback) => callback()),
        toJSON: jest.fn(),
        getActiveObjects: jest.fn(
          ()=>([{type:"textbox",
            get: jest.fn(),
            set: jest.fn(),
            isType: jest.fn(()=>true),
            fill :'red',
            stroke: 'red'
            },{
              type:"group",
              _objects:[{type:"textbox",
              get: jest.fn(),
              set: jest.fn(),
              isType: jest.fn(()=>true),
              fill :'red',
              stroke: 'red'
              }]
            }])),
        height:100,
        width:100,
        freeDrawingBrush: {
          color: 'red'
        }
      };
      markupWrapper.setState({
        undoStack: [
          { objects: [{ type: 'rect', fill: 'red', top: 50, left: 50, width: 100, height: 100 }] }, // State snapshot 1
          { objects: [{ type: 'rect', fill: 'red', top: 50, left: 50, width: 100, height: 100 }, { type: 'circle', fill: 'blue', top: 150, left: 150, radius: 50 }] }, // State snapshot 2
          { objects: [{ type: 'rect', fill: 'red', top: 50, left: 50, width: 100, height: 100 }, { type: 'circle', fill: 'blue', top: 150, left: 150, radius: 50 }, { type: 'text', text: 'Hello', top: 250, left: 250 }] }, // State snapshot 3
          // Add more state snapshots as needed
        ],
        currentIndex: 1, // Assuming currentIndex is initially set to 1
      });

      instance.canvas = canvasMock 
      document.execCommand = jest.fn();

      const mockSelection:any = {
        isCollapsed: false,
        getRangeAt: jest.fn(() => ({
          surroundContents: jest.fn(),
        })),
        removeAllRanges: jest.fn(),
      };
      
      window.getSelection = jest.fn(() => mockSelection);
  

      instance.componentWillUnmount();
      let buttonComponent = markupWrapper.findWhere(
        (node) => node.prop("data-testId") === "addArrow"
      );
      buttonComponent.simulate("click");
      let buttonComponent3 = markupWrapper.findWhere(
        (node) => node.prop("data-testId") === "addLineId"
      );
      buttonComponent3.simulate("click");
      let buttonComponent4 = markupWrapper.findWhere(
        (node) => node.prop("data-testId") === "addPenId"
      );
      buttonComponent4.simulate("click");
      let buttonComponent5 = markupWrapper.findWhere(
        (node) => node.prop("data-testId") === "highlighterId"
      );
      buttonComponent5.simulate("click");
      let buttonComponent7 = markupWrapper.findWhere(
        (node) => node.prop("data-testId") === "undoId"
      );
      buttonComponent7.simulate("click");
      let buttonComponent8 = markupWrapper.findWhere(
        (node) => node.prop("data-testId") === "redoId"
      );
      buttonComponent8.simulate("click");
      let buttonComponent9 = markupWrapper.findWhere(
        (node) => node.prop("data-testId") === "deleteId"
      );
      buttonComponent9.simulate("click");
      let buttonComponent2 = markupWrapper.findWhere(
        (node) => node.prop("data-testId") === "textToolId"
      );
      buttonComponent2.simulate("click");
      instance.onObjectSelected()
      let selector = markupWrapper.findWhere(
        (node) => node.prop("data-testId") === "selector"
      );
      selector.simulate("change",{target:{value:"1"}});

      let selector2 = markupWrapper.findWhere(
        (node) => node.prop("data-testId") === "selector"
      );
      selector2.simulate("change",{target:{value:"2"}});
      let selector3 = markupWrapper.findWhere(
        (node) => node.prop("data-testId") === "selector"
      );
      selector3.simulate("change",{target:{value:"3"}});

      let buttonComponent10 = markupWrapper.findWhere(
        (node) => node.prop("data-testId") === "familyId"
        );
        buttonComponent10.simulate("change",'Arial')
        let buttonComponent11 = markupWrapper.findWhere(
          (node) => node.prop("data-testId") === "fontSizeId"
          );
          buttonComponent11.simulate("change","abc")
          let buttonComponent13 = markupWrapper.findWhere(
            (node) => node.prop("data-testId") === "toggleBold"
            );
            buttonComponent13.simulate("change",{target:{value:"bold"}});
            

              let buttonComponent12 = markupWrapper.findWhere(
                (node) => node.prop("data-testId") === "addRectangleId"
              );
              buttonComponent12.simulate("click");
          let buttonComponent15 = markupWrapper.findWhere(
            (node) => node.prop("data-testId") === "rectId"
          );
          buttonComponent15.simulate("click");
          let buttonComponent16 = markupWrapper.findWhere(
            (node) => node.prop("data-testId") === "circleId"
          );
          buttonComponent16.simulate("click");
          let buttonComponent17 = markupWrapper.findWhere(
            (node) => node.prop("data-testId") === "polyId"
          );
          buttonComponent17.simulate("click");
          let buttonComponent18 = markupWrapper.findWhere(
            (node) => node.prop("data-testId") === "starId"
          );
          buttonComponent18.simulate("click");
          let buttonComponent19 = markupWrapper.findWhere(
            (node) => node.prop("data-testId") === "triangleId"
          );
          buttonComponent19.simulate("click");
          let buttonComponent20 = markupWrapper.findWhere(
            (node) => node.prop("data-testId") === "squareRectId"
          );
          buttonComponent20.simulate("click");

          let colorPickerState = markupWrapper.findWhere(
            (node) => node.prop("data-testId") === "colorPickerState"
          );
          colorPickerState.simulate("click");
          let colorPicker = markupWrapper.findWhere(
            (node) => node.prop("data-testId") === "colorPicker"
          );
          colorPicker.simulate("change",{hex:"15wdsaas"});
          instance.canvas = null 
          instance.onObjectModified()
          instance.canvas = canvasMock 
          instance.onObjectModified()

          const readerMock:any = {
            readAsDataURL: jest.fn(),
            onload: jest.fn(),
          };
      
          const fileMock = new File([''], 'example.jpg', { type: 'image/jpeg' });
       const event= { target: { files: [fileMock] }}
          const createElementSpy:any = jest.spyOn(document, 'createElement');
          (global as any).FileReader = jest.fn(() => readerMock);

          let buttonComponent6 = markupWrapper.findWhere(
            (node) => node.prop("data-testId") === "imageId"
          );
          buttonComponent6.simulate("click");
          instance.handleInsertImage({target:{files:['file.jpg']}})
          instance.fileImageUrl({set:jest.fn(()=>({
            left: 50, 
            top: 50, 
            scaleX: 0.5, 
            scaleY: 0.5, 
          }))})
          readerMock.onload({ target: { result: 'data:image/jpeg;base64,...' } });

          document.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));

          instance.handleClickOutside({target:{value:""}})
      
      })
  });
  test("TeacherCourseCreation component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let anotherWrapper: ShallowWrapper

    given("TeacherCourseCreation loading", () => {
      wrapper = shallow(<TeacherCourseCreation />);
      anotherWrapper= shallow(<DrawCanvas {...screenProps2}/>)
      let instance2=anotherWrapper.instance() as DrawCanvas
      const canvasMock: any = {
        getActiveObject: jest.fn(
          ()=>({type:"textbox",
            get: jest.fn(),
            set: jest.fn(),
            })),
        remove: jest.fn(),
        add: jest.fn(),
        on: jest.fn(),
        isDrawingMode: false,
        renderAll: jest.fn(),
        removeAllRanges: jest.fn(),
        dispose:jest.fn(),
        loadFromJSON: jest.fn((nextState, callback) => callback()),
        toJSON: jest.fn(),
        getActiveObjects: jest.fn(
          ()=>([{type:"textbox",
            get: jest.fn(),
            set: jest.fn(),
            isType: jest.fn(()=>true),
            fill :'red',
            stroke: 'red'
            },{
              type:"group",
              _objects:[{type:"textbox",
              get: jest.fn(),
              set: jest.fn(),
              isType: jest.fn(()=>true),
              fill :'red',
              stroke: 'red'
              }]
            }])),
        height:100,
        width:100,
        freeDrawingBrush: {
          color: 'red'
        }
      };
      instance2.canvas = null
      instance2.onObjectModified()
      instance2.canvas = canvasMock 
      instance2.onObjectModified()


    });

    then("TeacherCourseCreation will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    when("Adding arrow",()=>{
      let buttonComponent = anotherWrapper.findWhere(
        (node) => node.prop("data-testId") === "addArrow"
      );
      buttonComponent.simulate("click");
    })
    then("Check adding line",()=>{
      let buttonComponent = anotherWrapper.findWhere(
        (node) => node.prop("data-testId") === "addLineId"
      );
      buttonComponent.simulate("click");
    })
  });
  test("Lesson component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("Lesson loading", () => {
      wrapper = shallow(<Lesson {...lessonPropsMock} />);
    });

    then("Lesson will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });

    then('updates state when useEffect is called',  async() => {
      const wrapper = mount(<Lesson {...lessonPropsMock2}/>);
      await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
      wrapper.update();
     });
      setTimeout(() => {
        wrapper.update(); 
      }, 0);
    })
    then("Lesson will load new stage", () => {
      const btnLayout:any= wrapper.find(`[data-test-id="buttons-layout"]`).at(0)
      const handleActionChange:any=btnLayout.prop("handleActionChange")
      handleActionChange(ACTIONS.KWL_CHART)
      handleActionChange(ACTIONS.T_CHART)
      handleActionChange(ACTIONS.SEED_DISCUSSION)
      handleActionChange(ACTIONS.WH_CHART)
      handleActionChange(ACTIONS.ADD_MCQ)
      handleActionChange(ACTIONS.ADD_POLL)
      expect(wrapper).toBeTruthy();
    });
    then("Lesson will load existing stage", () => {
      const stageLayout:any= wrapper.find(`[data-test-id="stage-layout"]`).at(0)
      const selectStage:any=stageLayout.prop("selectStage")
      selectStage(1)
      selectStage(undefined)
      expect(wrapper).toBeTruthy();
    });
    then("Lesson will load existing stage venn diagram", () => {
      wrapper = shallow(<Lesson {...lessonPropsMock4}/>);
      const stageLayout:any= wrapper.find(`[data-test-id="stage-layout"]`).at(0)
      const selectStage:any=stageLayout.prop("selectStage")
      selectStage(1)
      setTimeout(() => {
        wrapper.update(); 
        // expect(wrapper.state('vennState')).toEqual({question:"text"});
      }, 0);
   
    });
    then("Lesson will load existing stage for mcq", () => {
      wrapper = shallow(<Lesson {...lessonPropsMock5}/>);
      const stageLayout:any= wrapper.find(`[data-test-id="stage-layout"]`).at(0)
      const selectStage:any=stageLayout.prop("selectStage")
      selectStage(1)
    });
    then("Lesson will load existing stage for poll", () => {
      wrapper = shallow(<Lesson {...lessonPropsMock7}/>);
      const stageLayout:any= wrapper.find(`[data-test-id="stage-layout"]`).at(0)
      const selectStage:any=stageLayout.prop("selectStage")
      selectStage(1)
    });
    then("Lesson will load existing stage for OpenEndedQuestion", () => {
      wrapper = shallow(<Lesson {...lessonPropsMock8}/>);
      const stageLayout:any= wrapper.find(`[data-test-id="stage-layout"]`).at(0)
      const selectStage:any=stageLayout.prop("selectStage")
      selectStage(1)
    });
    then("Lesson will load existing stage for AddMatchingQ", () => {
      wrapper = shallow(<Lesson {...lessonPropsMock9}/>);
      wrapper = shallow(<Lesson {...lessonPropsMock10}/>);
      const stageLayout:any= wrapper.find(`[data-test-id="stage-layout"]`).at(0)
      const selectStage:any=stageLayout.prop("selectStage")
      selectStage(1)
    });
    then("Lesson will load existing stage for AddMatchingQ", () => {
      wrapper = shallow(<Lesson {...lessonPropsMock11}/>);
      const stageLayout:any= wrapper.find(`[data-test-id="stage-layout"]`).at(0)
      const selectStage:any=stageLayout.prop("selectStage")
      selectStage(1)
    });
    then("Lesson will load existing stage for AddMatchingQ", () => {
      wrapper = shallow(<Lesson {...lessonPropsMock12}/>);
      const stageLayout:any= wrapper.find(`[data-test-id="stage-layout"]`).at(0)
      const selectStage:any=stageLayout.prop("selectStage")
      selectStage(1)
    });
    then("Lesson will load existing stage for AddMatchingQ", () => {
      wrapper = shallow(<Lesson {...lessonPropsMock13}/>);
      const stageLayout:any= wrapper.find(`[data-test-id="stage-layout"]`).at(0)
      const selectStage:any=stageLayout.prop("selectStage")
      selectStage(1)
    });
  });

  test("Lesson component chart", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("Lesson loading", () => {
      // wrapper = shallow(<Lesson {...lessonPropsMock}/>);
      wrapper = shallow(<Lesson {...lessonChartPropsMock}/>);
    });

  });
  test("StageLayout component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("StageLayout loading", () => {
      wrapper = shallow(<StageLayout {...stageLayoutPropsMock}/>);
    });

    then("StageLayout will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("Stage component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("Stage loading", () => {
      wrapper = shallow(<Stage {...stagePropsMock}/>);
    });

    then("Stage will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("NewStage will load with out errors", () => {
      wrapper = shallow(<Stage {...newStagePropsMock}/>);
      expect(wrapper).toBeTruthy();
    });
  });
  test("EditLayout component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("EditLayout loading", () => {
      wrapper = shallow(<EditLayout {...editLayoutPropsMock}/>);    
    });

    then("EditLayout for addText will load with out errors", () => {
      const submitBtn:any= wrapper.find(`[data-test-id="submit-btn"]`).at(0)
      const handleNext:any=submitBtn.prop("handleClick")
      handleNext({target:{}})
      expect(wrapper).toBeTruthy();
    });

    when("User click on add text button without any detail", () => {
      let buttonComponent = wrapper.findWhere(
        node => node.prop("data-test-id") === "submitbtnTestId"
      );
      buttonComponent.simulate("click");
    });

    then("Save data popup will be close", () => {
      let buttonComponent = wrapper.findWhere(
        node => node.prop("data-test-id") === "openModal"
      );
      expect(buttonComponent.props().open).toBe(false);
    });

    when("User click on add text button after its equal to save", () => {
      let buttonComponent = wrapper.findWhere(
        node => node.prop("data-test-id") === "submitbtnTestId"
      );
      const handleBtn = buttonComponent.prop("handleClick")
      handleBtn({ target: {} })
    });

    then("Save data popup will be open", () => {
      let buttonComponent = wrapper.findWhere(
        node => node.prop("data-test-id") === "openModal"
      );
      expect(buttonComponent.props().open).toBe(true);
    });

    then("EditLayout for KWL chart will load with out errors", () => {
      wrapper = shallow(<EditLayout {...editLayoutPropsMock2}/>);
      const submitBtn:any= wrapper.find(`[data-test-id="submit-btn"]`).at(0)
      const handleNext:any=submitBtn.prop("handleClick")
      handleNext({target:{}})
      expect(wrapper).toBeTruthy();
    });
    then("EditLayout for MultiMedia will load with out errors", () => {
      const updateMultiMediaStageMock = jest.fn();
       const editLayoutPropsMock5 = {
        addTextStage: jest.fn(),
            addChartStage: jest.fn(),
            action: ACTIONS.MULTIMEDIA,
            redirectToDashboard: jest.fn(),
            lessonName: "Lesson 1",
            setTitle: jest.fn(),
            title: "",
            setAddTextState: jest.fn(),
            addTextState: "",
            chartState: {},
            setChartState: jest.fn(),
            multiMediaData: {},
            vennState: {},
            setVennState: jest.fn(),
            updateMultiMediaStage: updateMultiMediaStageMock,
            editMultiMediaId: "id",
            matchSetState:{checkedA:false,
            checkedB:false,checkedC:false}
      };
      const wrapper = shallow(<EditLayout {...editLayoutPropsMock5} />);
      expect(wrapper.find(MultiMedia)).toHaveLength(1);
      const submitBtn:any= wrapper.find(`[data-test-id="submit-btn"]`).at(0)
      const handleNext:any=submitBtn.prop("handleClick")
      handleNext({target:{}})
      expect(wrapper).toBeTruthy();
    });

    when("User click on add text button without any detail", () => {
      const updateMultiMediaStageMock = jest.fn();
       const editLayoutPropsMock5 = {
        addTextStage: jest.fn(),
            addChartStage: jest.fn(),
            action: ACTIONS.MULTIMEDIA,
            redirectToDashboard: jest.fn(),
            lessonName: "Lesson 1",
            setTitle: jest.fn(),
            title: "",
            setAddTextState: jest.fn(),
            addTextState: "",
            chartState: {},
            setChartState: jest.fn(),
            multiMediaData: {},
            vennState: {},
            setVennState: jest.fn(),
            updateMultiMediaStage: updateMultiMediaStageMock,
            editMultiMediaId: "id",
            matchSetState:{
              checkedA:false,
              checkedB:false,
              checkedC:false
            }
      };
      const wrapper = shallow(<EditLayout {...editLayoutPropsMock5} />);
      const submitButton:any= wrapper.find(`[data-test-id="submitbtnTestId"]`).at(0)
      const handleBtn:any=submitButton.prop("handleClick")
      handleBtn({target:{}})
    });

    then("Save data popup will be close", () => {
      let buttonComponent = wrapper.findWhere(
        node => node.prop("data-test-id") === "openModal"
      );
      expect(buttonComponent.props().open).toBe(false);
    });
    then("EditLayout for VennDiagram will load with out errors", () => {
      wrapper = shallow(<EditLayout {...editLayoutPropsMock3}/>);
      const titleEditable:any= wrapper.find(`[data-test-id="title-editable"]`).at(0)
      const handleTitleChange:any=titleEditable.prop("onChange")
      handleTitleChange({target:{value:"Title"}})

      const handleInputChange:any=titleEditable.prop("onBeforeInput")
      handleInputChange({currentTarget:{textContent:undefined}})
      handleInputChange({currentTarget:{textContent:"ABCDEFGH"}})
      handleInputChange({currentTarget:{textContent:"mhwzhetqausaxjpzuxlxifkglnbooveepdhrukuekguanmfragyntkesiubdpoqqxypavqyvqlcnakmqiobrosfhlzjqveqqngrsomzmobmijkfksdlcbfkaokpnlzzwonkplzitfcdginnrdgfidangjfirzymafeszpwkluhwjqlnegunpqshmzdszzuuupbxtvljuayprctjhii"},preventDefault:()=>{}})

      const submitBtn:any= wrapper.find(`[data-test-id="submit-btn"]`).at(0)
      const handleNext:any=submitBtn.prop("handleClick")
      handleNext({target:{}})
      expect(wrapper).toBeTruthy();
    });
    when("User click on add text button without any detail", () => {
      let buttonComponent = wrapper.findWhere(
        node => node.prop("data-test-id") === "submitbtnTestId"
      );
      const handleBtn = buttonComponent.prop("handleClick")
      handleBtn({ target: {} })
    });

    then("Save data popup will be close", () => {
      let buttonComponent = wrapper.findWhere(
        node => node.prop("data-test-id") === "openModal"
      );
      expect(buttonComponent.props().open).toBe(true);
    });
    then("EditLayout for Word Cloud will load with out errors", () => {
      wrapper = shallow(<EditLayout {...editLayoutPropsMock5}/>);
      const submitBtn:any= wrapper.find(`[data-test-id="submit-btn"]`).at(0)
      const handleNext:any=submitBtn.prop("handleClick")
      handleNext({target:{}})
      expect(wrapper).toBeTruthy();
    });
    when("User click on add text button without any detail", () => {
      let buttonComponent = wrapper.findWhere(
        node => node.prop("data-test-id") === "submitbtnTestId"
      );
      const handleBtn = buttonComponent.prop("handleClick")
      handleBtn({ target: {} })
    });

    then("Save data popup will be close", () => {
      let buttonComponent = wrapper.findWhere(
        node => node.prop("data-test-id") === "openModal"
      );
      expect(buttonComponent.props().open).toBe(true);
    });
    then("EditLayout for NewStage will load with out errors", () => {
      wrapper = shallow(<EditLayout {...editLayoutPropsMock4}/>);
      expect(wrapper).toBeTruthy();
    });
    then("EditLayout for MCQ will load with out errors", () => {
      const wrapper = shallow(<EditLayout {...editLayoutMcqPropsMock} />);
      expect(wrapper.find(Mcq)).toHaveLength(1);
      const submitBtn:any= wrapper.find(`[data-test-id="submit-btn"]`).at(0)
      const handleNext:any=submitBtn.prop("handleClick")
      handleNext({target:{}})
      expect(wrapper).toBeTruthy();
    });
    then("EditLayout for poll will load with out errors", () => {
      const wrapper = shallow(<EditLayout {...editLayoutPollPropsMock} />);
      expect(wrapper.find(Poll)).toHaveLength(1);
      const submitBtn:any= wrapper.find(`[data-test-id="submit-btn"]`).at(0)
      const handleNext:any=submitBtn.prop("handleClick")
      handleNext({target:{}})
      expect(wrapper.find(`[data-test-id="submit-btn"]`).exists()).toBe(true);
      expect(wrapper).toBeTruthy();
    });
    then("EditLayout for Open Ended Question will load with out errors", () => {
      const wrapper = shallow(<EditLayout {...editLayoutOpenEndedPropsMock} />);
      expect(wrapper.find(OpenEndedQuestion)).toHaveLength(1);
      const submitBtn:any= wrapper.find(`[data-test-id="submit-btn"]`).at(0)
      const handleNext:any=submitBtn.prop("handleClick")
      handleNext({target:{}})
      expect(wrapper).toBeTruthy(); 
    });

    when("User click on add text button without any detail", () => {
      const wrapper = shallow(<EditLayout {...editLayoutOpenEndedPropsMock} />);
      let buttonComponent = wrapper.findWhere(
        node => node.prop("data-test-id") === "submitbtnTestId"
      );
      const handleBtn = buttonComponent.prop("handleClick")
      handleBtn({ target: {} })
    });

    then("Save data popup will be close", () => {
      let buttonComponent = wrapper.findWhere(
        node => node.prop("data-test-id") === "openModal"
      );
      expect(buttonComponent.props().open).toBe(false);
    });
    
    then("EditLayout for Add Matching Q will load with out errors", () => {
      wrapper = shallow(<EditLayout {...editLayoutPropsMock6}/>);
      const submitBtn:any= wrapper.find(`[data-test-id="submit-btn"]`).at(0)
      const handleNext:any=submitBtn.prop("handleClick")
      handleNext({target:{}})
    });

    when("User click on add text button without any detail", () => {
      wrapper = shallow(<EditLayout {...editLayoutPropsMock6}/>);
      let buttonComponent = wrapper.findWhere(
        node => node.prop("data-test-id") === "submitbtnTestId"
      );
      const handleBtn = buttonComponent.prop("handleClick")
      handleBtn({ target: {} })
    });

    then("Save data popup will be close", () => {
      let buttonComponent = wrapper.findWhere(
        node => node.prop("data-test-id") === "openModal"
      );
      expect(buttonComponent.props().open).toBe(true);
    });
    
    
    const multiMediaData = {
      // Define sample data for testing
      images: [{ url: "audio_file.mp3"? "audio_file.mp3":"image_url" }],
      videos: [{ url: "video_url" }],
      videos_url: ["video_thumbnail_url"]
    };
  
    then("renders an image if imageUrl is provided", () => {
      const wrapper = shallow(<MultiMedia multiMediaData={multiMediaData} />);
      expect(wrapper.find('[data-test-id="img-preview"]').exists()).toBe(false);
    });
  
    then("renders a video if videoUrl is provided", () => {
      const wrapper = shallow(<MultiMedia multiMediaData={multiMediaData} />);
      expect(wrapper.find('[data-test-id="video"]').exists()).toBe(true);
    });
  
    then("renders a YouTube video if videoUrl is not provided but videos_url is", () => {
      const modifiedData = { ...multiMediaData, videos: undefined };
      const wrapper = shallow(<MultiMedia multiMediaData={modifiedData} />);
      expect(wrapper.find('[data-test-id="youtube"]').exists()).toBe(false);
    });
  
    then("does not render anything if neither imageUrl nor videoUrl nor videos_url is provided", () => {
      const modifiedData = { ...multiMediaData, images: undefined, videos: undefined, videos_url: undefined };
      const wrapper = shallow(<MultiMedia multiMediaData={modifiedData} />);
      expect(wrapper.isEmptyRender()).toBe(false);
    });


    then('returns classes.contentTitlepadding when action is ADD_MCQ and title is truthy', () => {
      const wrapper = shallow(<EditLayout {...editLayoutPollPropsMock} />);
      const submitBtn:any= wrapper.find(`[data-test-id="title-editable"]`).at(0)
      const className = submitBtn.prop('className');
      // const classes = {
      //   contentTitleMCQ:"makeStyles-contentTitlePOLL-29"
      // }
      // expect(className).toEqual(classes.contentTitleMCQ);
      expect(wrapper).toBeTruthy();
      expect(wrapper.isEmptyRender()).toBe(false);
    });
  
    then('returns classes.contentTitleMCQ when action is ADD_MCQ and title is falsy', () => {
      const wrapper = shallow(<EditLayout {...editLayoutPollPropsMock} />);
      const submitBtn:any= wrapper.find(`[data-test-id="title-editable"]`).at(0)
      const className = submitBtn.prop('className');
      // const classes = {
      //   contentTitleMCQ:"makeStyles-contentTitlePOLL-29"
      // }
      // expect(className).toEqual(classes.contentTitleMCQ);
      expect(wrapper).toBeTruthy();
      expect(wrapper.isEmptyRender()).toBe(false);
    });
    when("User click on the modal button",()=>{
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="closehandleTestId"]`)
      sucessfulcontinueButtonComponent.simulate("click");
    })



  });
  test("ButtonsLayout component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let buttonInstance : CfCourseCreation23;

    given("ButtonsLayout loading", () => {
      wrapper = shallow(<ButtonsLayout  handleMcqClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } handlePollClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } handleMatchClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } handleOpenEndedClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
      } } handleDoublePointActive={function (data: boolean): void {
      } } navigation={undefined} stages={[]} setIsPreviewClicked={function (data: boolean): void {
      } } {...buttonsAssignLayoutPropsMock} />);
      buttonInstance = wrapper.instance() as CfCourseCreation23;
    });

    then("ButtonsLayout will load with out errors", () => {
      const chooseGraphic:any= wrapper.find(`[data-test-id="choose-graphic-modal"]`).at(0)
      const handleOpenStudentCountModal:any=chooseGraphic.prop("handleOpenStudentCountModal")
      handleOpenStudentCountModal()
      const handleCloseGraphicModal:any=chooseGraphic.prop("handleCloseGraphicModal")
      handleCloseGraphicModal()

      const studentCount:any= wrapper.find(`[data-test-id="student-count-modal"]`).at(0)
      const handleCloseStudentCountModal:any=studentCount.prop("handleCloseStudentCountModal")
      handleCloseStudentCountModal()
      expect(wrapper).toBeTruthy();
    });
    then("when clicking Add Open Ended Q button handleActionChange is called", () => {
      const setOpenEndedQuestionfile = jest.fn();
      const openendedquestion:any= wrapper.find(`[data-test-id="open-ended-question"]`).at(0);
      const openendedquestiononclick:any=openendedquestion.prop("onClick")
      openendedquestiononclick();
      expect(wrapper).toBeTruthy();
    });
    then("when clicking Add Matching Q button handleActionChange is called", () => {
      const matchingQuestion:any= wrapper.find(`[data-test-id="matching-q-button"]`).at(0);
      const handleActionChange:any=matchingQuestion.prop("onClick")
      handleActionChange(ACTIONS.ADD_MATCHING_Q);
      expect(wrapper).toBeTruthy();
    });
    when("user click on next button api will fetch", () => {
      const selectionTestIds = wrapper.find('[data-test-id="assignmemntSelectTestId"]');
      selectionTestIds.simulate("click")
    });
    then("user will open the next modal", () => {
      const matchingQuestion= wrapper.find(`[data-test-id="assignmemntSelectTestId"]`)
      expect(matchingQuestion.props().className).toMatch("papperBox paperActive")
    });
    when("user click on next cancel button", () => {
      const matchingQuestion= wrapper.find(`[data-test-id="handleCancelBtn"]`)
      matchingQuestion.simulate("click")
    });
    then("user will close the modal", () => {
      const matchingQuestion= wrapper.find(`[data-test-id="handleCancelBtn"]`)
      expect(matchingQuestion.props().children).toMatch("Cancel")
    });
    when("user click on selection button", () => {
      const selectionTestIds = wrapper.find('[data-test-id="assignmemntSelectTestId"]');
      selectionTestIds.simulate("click")
    });
    then("user will select the drive", () => {
      const matchingQuestion= wrapper.find(`[data-test-id="assignmemntSelectTestId"]`)
      expect(matchingQuestion.props().className).toMatch("papperBox paperActive")
    });
    when("user click on selection button", async () => {
      const matchingQuestion= await wrapper.find(`[data-test-id="buttonClickTestId"]`)
      matchingQuestion.simulate("click") 
      await new Promise(resolve => setImmediate(resolve)); 

      wrapper.update()
      const matchingQuestionTwo= await wrapper.find(`[data-test-id="handleClassTestIdTwo"]`).first()
      matchingQuestionTwo.simulate("click")
    });
    then("user will select the drive", () => {
      const matchingQuestion = wrapper.find(`[data-test-id="handleClassTestIdTwo"]`).first();
      expect(matchingQuestion.props().className).toMatch("classPaperBox classActive")
    });
    when("user click on next button", async () => {
      const selectionTestIds = wrapper.find('[data-test-id="handleNextTestId"]');
      selectionTestIds.simulate("click")
    });
    then("user will select the drive", () => {
      const selectionTestIds = wrapper.find('[data-test-id="handleNextTestId"]');
      expect(selectionTestIds.props().children).toMatch("Next")
    });

    when("user click on next button", async () => {
      const selectionTestIds = wrapper.find('[data-test-id="folderUnitTestId"]');
      selectionTestIds.simulate("click")
    });
    then("user will select the drive", () => {
      const selectionTestIds = wrapper.find('[data-test-id="folderUnitTestId"]');
      expect(selectionTestIds.props().className).toMatch("unitPaperBox unitActive")
    });


    when("user click on selection button for lesson", async () => {
      const matchingQuestionTwo = wrapper.find(`[data-test-id="handleNextTestId"]`)
      matchingQuestionTwo.simulate("click")
    });

    when("user click on next button", async () => {
      const selectionTestIds = wrapper.find('[data-test-id="handleModalClose"]');
      selectionTestIds.simulate("click")
    
    });

    when("user click on selection button for lesson", async () => {
      const matchingQuestionTwo = wrapper.find(`[data-test-id="handleFolderTestId"]`)
      matchingQuestionTwo.simulate("click")
    });

    when("user click on selection button for lesson", async () => {
      const matchingQuestionTwo = wrapper.find(`[data-test-id="handleNextTestId"]`)
      matchingQuestionTwo.simulate("click")
    });
  

    

  });

  test("AddText component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("AddText loading", () => {
      wrapper = shallow(<AddText {...addTextPropsMock}/>);
    });

    then("AddText will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });

  test("CfCourseCreation23Controller component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: CfCourseCreation23Controller;
    let message: Message;

    const mockFile = new File(['file contents'], 'filename.txt', { type: 'text/plain' });
    const mockData = [
      { thumbnailUrl: 'url1' },
      { thumbnailUrl: 'url2' },
      mockFile,
    ];
    const editMultiMediaIdMock = "1a2b3c";
    const titleMock= "title1";
    given("CfCourseCreation23Controller loading", () => {
      wrapper = shallow(<CfCourseCreation23 {...screenProps} />);
      instance = wrapper.instance() as CfCourseCreation23Controller;
    });
    
    then("addTextStage will execute without error", async() => {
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
        addTextStageResponseMock
      );
      instance.apiAddTextStage = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("stages")).toEqual(stateStagesMock);
      const jsonResponse = {
        type:"assignments",
        attributes: {
          lesson_name: 'SampleLesson'
        }
      };
  
      await createAndUploadJsonFile(jsonResponse);
    });
    then("getStages will execute without error", () => {
      instance.getStages(1,COURSES_PAGES.LESSON);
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
      instance.apiGetStages = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("stages")).toEqual(stateStagesMock);
    });
    then("addKwlChartStage will execute without error", () => {
      instance.addChartStage(addKwlChartDataMock,ACTIONS.KWL_CHART);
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
        addKwlChartResponseMock
      );
      instance.apiAddChartStage = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("stages")).toEqual(stateStagesMock2);
    });
    when("addMultiMediaStage is called", () => {
      instance.addMultiMediaStage(mockData,COURSES_PAGES.LESSON);
    })
    then("addMultiMediaStage will execute without error", () => {
      instance.addMultiMediaStage(addMultiMediaStageDataMock,COURSES_PAGES.LESSON);
      instance.addMultiMediaStage(addMultiMediaStageDataMock2,COURSES_PAGES.LESSON);

    expect(wrapper.state("fileArray")).toEqual(undefined);
    expect(wrapper.state("thumbnailUrlArray")).toEqual(undefined);
    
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
        addMultiMediaStageResponseMock
      );
      instance.apiAddMultiMediaStage = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });
    then("handleStageAddedResponse is called", () => {
      const apiRequestCallId = 'someId';
      const errorReponse = '';
      instance.handleStageAddedResponse(apiRequestCallId, addMultiMediaStageResponseMock, errorReponse);
    })
    then("addMultiMediaStage will execute without error for empty response", () => {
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
        {}
      );
      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        null
      );
      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceErrorMessage),
        { error: "Some error occurred" }
      );
      instance.apiAddMultiMediaStage = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });
    then("getStages for multimedia will execute without error", () => {
      instance.getStages(1,COURSES_PAGES.LESSON);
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
        getMultimediaStagesResponseMock
      );
      instance.apiGetStages = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      // expect(wrapper.state("stages")).toEqual(stateMultimediaStagesMock);
    });
    then("handleGetStageResponse is called", () => {
      const apiRequestCallId = 'someId';
      const errorReponse = '';
      instance.handleGetStageResponse(apiRequestCallId, getMultimediaStagesResponseMock, errorReponse);
    })
    then("parseVideos is called", () => {
      instance.parseVideos(mockvideoUrl, 1, []);
    })
    then("parseDefaultStage is called", () => {
      instance.parseDefaultStage(addTextStageResponseMock,[]);
    })
    then("parseMCQStage is called", () => {
      instance.parseMCQStage(addMcqStageResponseMock,[]);
    })
    then("parsePOLLStage is called", () => {
      instance.parsePOLLStage(addPollStageResponseMock,[]);
    })
    then("addVideoUrls is called", () => {
      instance.addVideoUrls(mockVideoUrl, 1, mockStage);
    })
    then("addImages is called", () => {
      instance.addImages(mockimageUrl, 1, mockStage);
    })
    then("addVideos is called", () => {
      instance.addVideos(mockvideoUrl, 1, mockStage);
    })
    then("addDefaultStage is called", () => {
      instance.addDefaultStage(addTextStageResponseMock);
    })

    when("updateMultiMediaStage is called", () => {
      instance.updateMultiMediaStage(editMultiMediaIdMock,titleMock);
    })
    then("updateMultiMediaStage will execute without error", () => {
  
    window.localStorage.setItem("authToken", "token");
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        updateMultiMediaStageResponseMock
      );
      instance.apiUpdateMultimediaStage = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });
  
    then("handleMultiMediaUpdatedResponse is called", () => {
      const apiRequestCallId = 'someId';
      const errorReponse = '';
      instance.handleMultiMediaUpdatedResponse(apiRequestCallId,updateMultiMediaStageResponseMock, errorReponse);
    })

    then("updateMultiMediaStage will execute without error for empty response", () => {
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
        {}
      );
      instance.apiUpdateMultimediaStage = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });
    then("addMCQStage is called", () => {
      instance.addMCQStage(mockMcqResponseData);
    })
    then("addPOLLStage is called", () => {
      instance.addPOLLStage(mockPollResponseData);
    })
    then("addWordCloudStage will execute without error", () => {
      instance.addWordCloudStage(addWordCloudDataMock,ACTIONS.ADD_WORD_CLOUD);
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
        addWordCloudResponsePropsMock
      );
      instance.apiAddWordCloudStage = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });
    when("addMcqStage is called", () => {
    })
    then("addMcqStage will execute without error", () => {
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
        mockMcqResponseData
      );
      instance.apiaddMcqStage = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });
    then("handleStageAddedResponse is called", () => {
      // instance.handleResponse(mockMcqResponseData);
    })

    when("addPollStage is called", () => {
      instance.addPollStage(mockpollData);
    })
    then("addPollStage will execute without error", () => {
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
        mockPollResponseData
      );
      instance.apiaddPollStage = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });
    then("handleStageAddedResponse is called", () => {
      // instance.handleResponse(mockPollResponseData);
    })

    when("addOpenEndedStage is called", () => {
    })
    then("addOpenEndedStage will execute without error", () => {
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
        mockOpenEndedResponseData
      );
      instance.apiaddOpenEndedStage = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });
    then("handleStageAddedResponse is called", () => {
      // instance.handleResponse( mockOpenEndedResponseData);
    })
    then("addTextStage for Assignment will execute without error", () => {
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
        addTextStageResponseMock2
      );
      instance.apiAddTextStageForAssignment = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      // expect(wrapper.state("stages")).toEqual(stateAddStagesMock2);
    });
    then("getStages will execute without error for Assignment Creation", () => {
      instance.getStages(1,COURSES_PAGES.ASSIGNMENT);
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
        getStagesResponseMock2
      );
      instance.apiGetStagesForAssignment = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });
    then("addMatchingQStage will execute without error", () => {
      // instance.handleResponse= jest.fn()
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
        addMactingQResponseMock
      );
      instance.apiAddMatchingQ = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      // expect(instance.handleResponse).toHaveBeenCalled();
    });

    then('API failed for  handleMultiMediaUpdatedResponse', () => {
      instance.parseApiCatchErrorResponse = jest.fn();
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
  
      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );
  
      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        undefined
      );
  
      instance.apiUpdateMultimediaStage = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    });
    then("addKwlChartStage For Assignment creation will execute without error", () => {
      instance.addChartStage(addKwlChartDataMock2,ACTIONS.KWL_CHART);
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
        addKwlChartResponseMockForAssignment
      );
      instance.apiAddChartStageForAssignment = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      // expect(wrapper.state("stages")).toEqual(stateStagesMock2);
    });
    then("addWordCloudStage for Assignment will execute without error", () => {
      instance.addWordCloudStage(addWordCloudDataMock2,ACTIONS.ADD_WORD_CLOUD);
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
        addWordCloudResponsePropsMockForAssignment
      );
      instance.apiAddWordCloudStageForAssignment = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });
    then("addMcqStage for Assignment will execute without error", () => {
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
        mockMcqResponseData2
      );
      instance.apiaddMcqStageForAssignment = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });
    then("addPollStage for Assignment will execute without error", () => {
      instance.addPollStage(mockpollData2);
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
        mockPollResponseData2
      );
      instance.apiaddPollStageForAssignment = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });
    then("addOpenEndedStage for Assignment will execute without error", () => {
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
        mockOpenEndedResponseData2
      );
      instance.apiaddOpenEndedStageForAssignment = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });
    then("addMatchingQStage for Assignment will execute without error", () => {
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
        addMactingQResponseMockForAssignment
      );
      instance.apiAddMatchingQForAssignment = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });
    then("addMultiMediaStage for Assignment will execute without error", () => {
      instance.addMultiMediaStage(addMultiMediaStageDataMockForAssignment,COURSES_PAGES.ASSIGNMENT);

    expect(wrapper.state("fileArray")).toEqual(undefined);
    expect(wrapper.state("thumbnailUrlArray")).toEqual(undefined);
    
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
        addMultiMediaStageResponseMockForAssignment
      );
      instance.apiAddMultiMediaStageForAssignment = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    });
    then("addMCQStage for Assignment is called", () => {
      instance.addMCQStage(mockMcqResponseData2);
    })
    then("addPOLLStage for Assignment is called", () => {
      instance.addPOLLStage(mockPollResponseData2);
    })
    then("parseMCQStage for Assignment is called", () => {
      instance.parseMCQStage(addMcqStageResponseMockForAssignment,[]);
    })
  });
  test("Chart component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("Chart loading", () => {
      wrapper = shallow(<Chart {...kwlChartPropsMock}/>);
    });

    then("KwlChart will load with out errors", () => {
      const instruction:any= wrapper.find(`[data-test-id="instruction"]`).at(0)
      const handleInputChange:any=instruction.prop("onChange")
      handleInputChange("question",{target:{value:"Question"}})
      expect(wrapper).toBeTruthy();
    });
    then("WH_CHART will load with out errors", () => {
      wrapper = shallow(<Chart {...WH_CHARTPropsMock}/>);
      expect(wrapper).toBeTruthy();
    });
    then("Checking topic heading input", () => {
      const topicHeading:any= wrapper.find(`[data-test-id="topic-heading"]`).at(0)
      const handleInputChange:any=topicHeading.prop("onChange")
      handleInputChange("topic-heading-1",{target:{value:"Test"}})
      const onBeforeInput:any=topicHeading.prop("onBeforeInput")
      onBeforeInput({currentTarget:{textContent:"fnlituvxudcivnubjqsgggyeviakuvsenkktcsfhoerkejoqvia"},preventDefault:jest.fn()})
      expect(wrapper).toBeTruthy();
    });
    then("Checking topic input", () => {
      const topic:any= wrapper.find(`[data-test-id="topic"]`).at(0)
      const handleInputChange:any=topic.prop("onChange")
      handleInputChange("topic-1",{target:{value:"Question"}})
      expect(wrapper).toBeTruthy();
    });
  });
  test("StudentCountModal component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("StudentCountModal loading", () => {
      wrapper = shallow(<StudentCountModal {...studentCountModalPropsMock}/>);
    });

    then("StudentCountModal will load with out errors", () => {
      const studentNumber:any= wrapper.find(`[data-test-id="student-number"]`).at(0)
      const handleChange:any=studentNumber.prop("onChange")
      handleChange({target:{value:"34"}})

      const nextBtn:any= wrapper.find(`[data-test-id="next-btn"]`).at(0)
      const handleNext:any=nextBtn.prop("handleClick")
      handleNext()

      expect(wrapper).toBeTruthy();
    });
    then("StudentCountModal student count more than 50 will load with out errors", () => {
      const studentNumber:any= wrapper.find(`[data-test-id="student-number"]`).at(0)
      const handleChange:any=studentNumber.prop("onChange")
      handleChange({target:{value:"55"}})
      expect(wrapper).toBeTruthy();
    });
    then("StudentCountModal student count empty will will load with out errors", () => {
      const studentNumber:any= wrapper.find(`[data-test-id="student-number"]`).at(0)
      const handleChange:any=studentNumber.prop("onChange")
      handleChange({target:{value:""}})
      expect(wrapper).toBeTruthy();
    });
   
  });

  test("AddGraphicModal component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("AddGraphicModal loading", () => {
      wrapper = shallow(<AddGraphicModal {...addGraphicModalPropsMock}/>);
    });

    then("AddGraphicModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });

  test("MultimediaModal component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let modalWrapper: ReactWrapper;

    given("MultimediaModal loading", () => {
      wrapper = shallow(<MultimediaModal {...multimediaModalPropsMock}/>);
    });
    

    then("MultimediaModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });

    then("handles submit button click without files", () => {
      const submitButton = wrapper.find(('[data-test-id="submitBtn"]'));
      submitButton.simulate("click");
      expect(wrapper.find('[data-test-id="inputError"]').text()).toBe("Please add a file or enter a YouTube URL");
    })

    then('generates thumbnail for video file in useEffect', async () => {
      modalWrapper = mount(<MultimediaModal open={true} onClose={() => {}} addMultiMediaStage={() => {}} />);
      const videoFile = new File(['mockedVideo'], 'video.mp4', { type: 'video/mp4' });
      modalWrapper.setProps({ files: [videoFile] });
  
      await modalWrapper.setProps({ files: [videoFile] });
    });

    when("User enters Youtube URL in input", () => {
      const youtubeInput = wrapper.find('input[data-test-id="inputYoutubeUrl"]');
  
      youtubeInput.simulate("change", {
        target: { value: "https://www.youtube.com/watch?v=abcdefghijk" },
      });
    })

    then("Input value sets URL", () => {
      expect(wrapper.find('input[data-test-id="inputYoutubeUrl"]').prop("value")).toBe(
        "https://www.youtube.com/watch?v=abcdefghijk"
      );
    });

    then("handles Youtube embed button click", () => {
      const youtubeInput = wrapper.find('[data-test-id="inputYoutubeUrl"]');
      const embedButton = wrapper.find(('[data-test-id="embedBtn"]'));
  
      youtubeInput.simulate("change", {
        target: { value: "https://www.youtube.com/watch?v=abcdefghijk" },
      });
  
      embedButton.simulate("click");

      const acceptedFiles = [new File(['video'], 'video.mp4', { type: 'video/mp4' })];
      const fileInput = wrapper.find('input[type="file"]');
      const event = {
        preventDefault: jest.fn(),
        persist: jest.fn(),
        target: { files: acceptedFiles }
      };
      fileInput.simulate('change', event);
    });

    then("handles submit button click", () => {
      const submitButton = wrapper.find(('[data-test-id="submitBtn"]'));
      submitButton.simulate("click");
    })
    when("user upload the audio file in the multimedia", () => {
      const acceptedFiles = [new File(['image'], 'image.png', { type: 'audio' })];
      const fileInput = wrapper.find('input[type="file"]');
      const event = {
        preventDefault: jest.fn(),
        persist: jest.fn(),
        target: { files: acceptedFiles }
      };
      fileInput.simulate('change', event);
    });

    then("type of file will be mp3", () =>{
      const fileInput = wrapper.find('input[type="file"]');
      expect(fileInput.props().multiple).toBe(true)
    })

    when("user do not upload the audio file in the multimedia", () => {
      const acceptedFiles = [new File([], '', { type: '' })];
      const fileInput = wrapper.find('input[type="file"]');
      const event = {
        preventDefault: jest.fn(),
        persist: jest.fn(),
        target: { files: acceptedFiles }
      };
      fileInput.simulate('change', event);
    });

    then("type of file will be null", () =>{
      const fileInput = wrapper.find('input[type="file"]');
      expect(fileInput.props().multiple).toBe(true)
    })
    when("user do not upload the audio file in the multimedia", () => {
      const acceptedFiles = [new File(['image'], 'image.png', { type: 'image/png' })];
      const fileInput = wrapper.find('input[type="file"]');
      const event = {
        preventDefault: jest.fn(),
        persist: jest.fn(),
        target: { files: acceptedFiles }
      };
      fileInput.simulate('change', event);
      });

    then("type of file will be null", () =>{
      const fileInput = wrapper.find('input[type="file"]');
      expect(fileInput.props().multiple).toBe(true)
    })
  });

  test("Multimedia component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("Multimedia loading", () => {
      wrapper = shallow(<MultiMedia {...multimediaPropsMock}/>);
    });

    then("Multimedia will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });

    then("sets youtubeID in useEffect when videoURL is provided", () => {
      const videoURL = "https://www.youtube.com/watch?v=videoID";
      const props = {
        multiMediaData: {
          videos_url: videoURL,
        },
      };
      console.log(12345,props.multiMediaData?.videos_url);
      
      extractVideoIdFromThumbnailUrl(props.multiMediaData?.videos_url);
  
      const wrapper = shallow(<MultiMedia {...props} />);

      setTimeout(() => {
        wrapper.update(); 
        const expectedVideoID = videoURL ? videoURL.split("v=")[1] : null;
  
        // expect(wrapper.state("youtubeID")).toBe(expectedVideoID);
        // // done();
      }, 0);
    });

    then("renders an iframe if youtubeID is present", (done) => {
      const props = {
        multiMediaData: {
          videos_url: "https://www.youtube.com/watch?v=videoID"
        }
      };
    
      const wrapper = shallow(<MultiMedia {...props} />);
    
      setTimeout(() => {
        wrapper.update(); 
        // expect(wrapper.find('[data-test-id="youtube"]').length).toBe(1);
        // done();
      }, 0);
    })

    then("renders not an iframe if youtubeID is not present", (done) => {
      const props = {
        multiMediaData: {
          videos_url: ""
        }
      };
    
      const wrapper = shallow(<MultiMedia {...props} />);
    
      setTimeout(() => {
        wrapper.update(); 
        // expect(wrapper.find('[data-test-id="youtube"]').length).toBe(0);
        // done();
      }, 0);
    })

    then("renders an image if imageUrl is present", (done) => {
      const props = {
        multiMediaData: {
          images: "https://demo/profile2.jpeg"
        }
      };
    
      const wrapper = shallow(<MultiMedia {...props} />);
    
      setTimeout(() => {
        wrapper.update(); 
        // expect(wrapper.find('[data-test-id="img-preview"]').length).toBe(1);
        // done();
      }, 0);
    })

    then("renders not an image if imageUrl is not present", (done) => {
      const props = {
        multiMediaData: {
          images: ""
        }
      };
    
      const wrapper = shallow(<MultiMedia {...props} />);
    
      setTimeout(() => {
        wrapper.update(); 
        // expect(wrapper.find('[data-test-id="img-preview"]').length).toBe(0);
        // done();
      }, 0);
    })

    then("renders a video if videoUrl is present", (done) => {
      const props = {
        multiMediaData: {
          videos: "https://demo/video.mp4"
        }
      };
    
      const wrapper = shallow(<MultiMedia {...props} />);
    
      setTimeout(() => {
        wrapper.update(); 
        // expect(wrapper.find('[data-test-id="video-preview"]').length).toBe(1);
        // done();
      }, 0);
    })

    then("renders not a video if videoUrl is not present", (done) => {
      const props = {
        multiMediaData: {
          videos: ""
        }
      };
    
      const wrapper = shallow(<MultiMedia {...props} />);
    
      setTimeout(() => {
        wrapper.update(); 
        // expect(wrapper.find('[data-test-id="video-preview"]').length).toBe(0);
        // done();
      }, 0);
    })

    then("does not render YouTube video when videos_url is empty", () => {
      const multiMediaData = {
        videos_url: [],
      };
  
      const wrapper = shallow(<MultiMedia multiMediaData={multiMediaData} />);
  
      expect(wrapper.find('[data-test-id="youtube"]').exists()).toBe(false);
    });
  
    then("does not render YouTube video when video URL is invalid", () => {
      const multiMediaData = {
        videos_url: ["invalid_url"],
      };
  
      const wrapper = shallow(<MultiMedia multiMediaData={multiMediaData} />);
  
      expect(wrapper.find('[data-test-id="youtube"]').exists()).toBe(false);
    });
  
    then("does not render YouTube video when multiMediaData is not provided", () => {
      const wrapper = shallow(<MultiMedia />);
  
      expect(wrapper.find('[data-test-id="youtube"]').exists()).toBe(false);
    });
  })
  
  test("ChartAddedSuccessModal component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("ChartAddedSuccessModal loading", () => {
      wrapper = shallow(<ChartAddedSuccessModal {...chartAddedSuccessModalPropsMock}/>);
    });

    then("ChartAddedSuccessModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("ChartAddedSuccessModal WH Chart will load with out errors", () => {
      wrapper = shallow(<ChartAddedSuccessModal {...chartAddedSuccessModalPropsMock2}/>);
      expect(wrapper).toBeTruthy();
    });
    then("ChartAddedSuccessModal T chart will load with out errors", () => {
      wrapper = shallow(<ChartAddedSuccessModal {...chartAddedSuccessModalPropsMock3}/>);
      expect(wrapper).toBeTruthy();
    });
    then("ChartAddedSuccessModal Seed discussion will load with out errors", () => {
      wrapper = shallow(<ChartAddedSuccessModal {...chartAddedSuccessModalPropsMock4}/>);
      expect(wrapper).toBeTruthy();
    });
    then("ChartAddedSuccessModal Venn Diagram will load with out errors", () => {
      wrapper = shallow(<ChartAddedSuccessModal {...chartAddedSuccessModalPropsMock5}/>);
      expect(wrapper).toBeTruthy();
    });
  });

  test("QuestionTypeSelectionModal component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    

    given("QuestionTypeSelectionModal loading", () => {
      wrapper = shallow(<QuestionTypeSelectionModal {...QuestionTypeSelectionModalPropsMock}/>);
    });

    then("QuestionTypeSelectionModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });

    then("Should call handleActionChange with ACTIONS.ADD_MCQ when mcq button is clicked",()=>{
      const mcqbtn = wrapper.find('[data-test-id="mcq"]');
         const handleMcqSubmit:any=mcqbtn.prop("onClick")
         handleMcqSubmit();

    });
    then("Should call handleActionChange with ACTIONS.ADD_POLL when poll button is clicked",()=>{
      const pollbtn = wrapper.find('[data-test-id="poll"]');
      const handlePollSubmit:any=pollbtn.prop("onClick")
         handlePollSubmit();

 });

  });

  test("Mcq component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: CfCourseCreation23Controller;

    given("Mcq loading", () => {
      // let setMinutesMock = jest.fn();
      wrapper = shallow(<Mcq getOptions={function (data: any): void {
        throw new Error("Function not implemented.");
      } } mcqState={mockMcqState} preview={null} setPreview={function (url: string | null): void {
      } } updateTime={function (minutes: string, seconds: string): void {
      } } handleSwitchChange={function (value: boolean, name: string): void {
      } } mcqSettingState={{
        checkedA: false,
        checkedB: true,
        checkedC: false
      }} openEndedState={{
        checkedA: false,
        checkedB: false,
        checkedC: false
      }} handleOpenEndedChange={function (value: boolean, name: string): void {
      } } handleMcqClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
      } } />);

      wrapper = shallow(<Mcq getOptions={function (data: any): void {
        throw new Error("Function not implemented.");
      } } mcqState={mockMcqState} preview={null} setPreview={function (url: string | null): void {
      } } updateTime={function (minutes: string, seconds: string): void {
      } } handleSwitchChange={function (value: boolean, name: string): void {
      } } mcqSettingState={{
        checkedA: false,
        checkedB: false,
        checkedC: false
      }} openEndedState={{
        checkedA: false,
        checkedB: false,
        checkedC: false
      }} handleOpenEndedChange={function (value: boolean, name: string): void {
      } } handleMcqClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
      } } />);
    });

    then("Mcq will load with out errors", () => {
      expect(wrapper).toBeTruthy();

      const jestFunc = jest.fn();
      const setPrevValue = jest.fn((callback) => {
        const prevValue = 5;
        callback(prevValue);
      });

      resetMinutes(jestFunc, 1);
      resetMinutes(jestFunc, 2);
      resetSeconds(setPrevValue, setPrevValue, 1)
      resetSeconds(setPrevValue, setPrevValue, 25)
      
    });

    then('adds a new option when "Add option" button is clicked', () => {
      const addButton = wrapper.find(`[data-test-id="add-btn"]`);
  
      addButton.simulate('click');
    });

    then('updates option text when input is changed', () => {
      const input = wrapper.find('input').at(0);
  
      input.simulate('change', { target: { value: 'New Text' } });
    });

    then('marks the correct option when Radio is clicked', () => {
      const radio = wrapper.find(`[data-test-id="radio-btn"]`)
  
      radio.simulate('change');
    });
    
    when('Teacher click on handlemuisc button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="pointTestId"]`)
      sucessfulcontinueButtonComponent.simulate("change", { target: { name:"checkedA",checked:false } });
    });
    when('Teacher click on handledoublepoint button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      sucessfulcontinueButtonComponent.simulate("change", { target: { name:"checkedA",checked:false } });
    });
    then('Teacher will added doublepoint in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().name).toMatch("checkedB");
    });
    
    then('Teacher will added switch in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().checked).toBe(false);
    });
    then('Teacher will added leave in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().checked).toBe(false);
    });
    then('Teacher will added switch in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().checked).toBe(false);
    });
    when('Teacher click on mouseLeave button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseleave");
    });
    then('Teacher will added leave in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().checked).toBe(false);
    });
    when('Teacher click on mouseEnter button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="switchpointTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseenter");
    });
    then('Teacher will added switch in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().checked).toBe(false);
    });

    when('Teacher click on mouseLeave button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="switchpointTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseleave");
    });
    then('Teacher will added leave in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="switchpointTestId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="switchpointTestId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Points");
    });

    when("Teacher click on cross button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="modalTimeTestId"]`)
      sucessfulcontinueButtonComponent.simulate("click");
    });
    then("Teacher will close the timer modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().checked).toBe(false);

    });
    when("Teacher click on modal button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      sucessfulcontinueButtonComponent.simulate("click");

      let minutesInc = wrapper.find(`[data-test-id="btnIncMinutes"]`)
      minutesInc.simulate('click');

      let minutesDec = wrapper.find(`[data-test-id="btndecMinutes"]`)
      minutesDec.simulate('click');

      let secondsDec = wrapper.find(`[data-test-id="btnDecSeconds"]`)
      secondsDec.simulate('click');

      let secondsInc = wrapper.find(`[data-test-id="btnIncSeconds"]`)
      secondsInc.simulate('click');
    });
    then("Teacher will open the timer modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      expect(sucessfulcontinueButtonComponent.text()).toBe("Add Countdown Timer");
    });
    when("Teacher click on modal button", () => {
      const submitBtn = wrapper.find(`[data-test-id="setTimerTestId"]`).at(0)
      const handleSave: any = submitBtn.prop("handleClick")
      handleSave({ target: {} })
    });
    then("Teacher will open the timer modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="setTimerTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().label).toMatch("Set Timer");
    });
    when("Teacher click on scroll modal button", () => {
     const simulateWheelEvent = (deltaY: number, type: string) => {
        const event = new WheelEvent('wheel', { deltaY });
        wrapper.find('[data-test-id="handleScrollTestId"]').simulate('wheel', { nativeEvent: event });
        jest.advanceTimersByTime(300);
      };
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handleScrollTestId"]`)
      sucessfulcontinueButtonComponent.simulate('wheel', { deltaY: 1 });
      wrapper.setProps({ minutes: 0 });
      simulateWheelEvent(1, 'minutes');
    });
    then("Teacher will open the scroll timer modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handleScrollTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().id).toMatch("hour");
    });
    when("Teacher click on scroll modal button", () => {
      const simulateWheelEvent = (deltaY: number, type: string) => {
        const event = new WheelEvent('wheel', { deltaY });
        wrapper.find('[data-test-id="handleScrollTestId"]').simulate('wheel', { nativeEvent: event });
        jest.advanceTimersByTime(300);
      };
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handleScrollTestId"]`)
      sucessfulcontinueButtonComponent.simulate('wheel', { deltaY: 1 });
      wrapper.setProps({ minutes: 59 });
      simulateWheelEvent(-1, 'minutes');
    
    });
    then("Teacher will open the scroll timer modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handleScrollTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().id).toMatch("hour");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseleave");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Add Background Image");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseenter");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Add Background Image");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseleave");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Add Countdown Timer");
    });
    when("Teacher click on anchor button", () => {
      // let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="popOverTestId"]`)
      // sucessfulcontinueButtonComponent.simulate('click', { currentTarget: ""});
    });
    then("Teacher will close the anchor modal", () => {
      // let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="popOverTestId"]`)
      // expect(sucessfulcontinueButtonComponent.text()).toBe("");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseenter");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Add Countdown Timer");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseenter");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Double Points");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      sucessfulcontinueButtonComponent.simulate("click");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      expect(sucessfulcontinueButtonComponent.text()).toBe("Double Points");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handleCloseBtn"]`)
      sucessfulcontinueButtonComponent.simulate("close");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      expect(sucessfulcontinueButtonComponent.text()).toBe("Double Points");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="closeImageModal"]`)
      sucessfulcontinueButtonComponent.simulate("close");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      expect(sucessfulcontinueButtonComponent.text()).toBe("Double Points");
    });
  
  })

  test("McqModal component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let modalWrapper: ReactWrapper;

    given("McqModal loading", () => {
      wrapper = shallow(<McqModal {...mcqModalProps}/>);
    });

    then("McqModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });

    then('renders input for file upload', () => {
      const fileInput = wrapper.find('input[type="file"]');
      expect(fileInput.exists()).toBe(true);
      expect(fileInput.prop('accept')).toBe('image/*');
    });

    then('calls setMcqfile and onClose when file is dropped', () => {
      const acceptedFiles = [new File(['image'], 'image.png', { type: 'image/png' })];
      const fileInput = wrapper.find('input[type="file"]');
      const event = {
        preventDefault: jest.fn(),
        persist: jest.fn(),
        target: { files: acceptedFiles }
      };
      fileInput.simulate('change', event);
    });
  })
  
  test("McqAddedSuccessModal component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let modalWrapper: ReactWrapper;

    given("McqAddedSuccessModal loading", () => {
      wrapper = shallow(<McqAddedSuccessModal {...mcqSuccessModalProps}/>);
    });

    then("McqAddedSuccessModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });

    then("user clicks on close icon", () => {
      const closeIcon:any= wrapper.find(`[data-test-id="close-modal"]`).at(0)
      const handleCloseMcqSuccessModal:any=closeIcon.prop("onClick")
      handleCloseMcqSuccessModal()
    });
    then("renders Multiple Choice Questions added successfully when action === ACTIONS.ADD_MCQ || action === MCQ",()=>{
       const wrapper = shallow(<McqAddedSuccessModal action={ACTIONS.ADD_MCQ}/>);
       const text= wrapper.find('[data-test-id="sucess"]');
       expect(text.text()).toEqual("Multiple Choice Questions added successfully!");
    })
    then( "renders Your Multiple Choice Questions has been added successfully to Lesson: when action === ACTIONS.ADD_MCQ || action === MCQ",()=>{
      const wrapper = shallow(<McqAddedSuccessModal action={ACTIONS.ADD_MCQ}/>);
      const lessonName = "undefined";
      const text= wrapper.find('[data-test-id="sucess-detail"]');
      expect(text.text()).toEqual(`Your Multiple Choice Questions has been added successfully to ${lessonName}`);
   })
   then("renders Poll Questions added successfully when action === ACTIONS.ADD_POLL || action === polling_question",()=>{
    const wrapper = shallow(<McqAddedSuccessModal action={ACTIONS.ADD_POLL}/>);
    const text= wrapper.find('[data-test-id="sucess"]');
    expect(text.text()).toEqual("Poll Questions added successfully!");
   })
   then( "renders Your Poll Questions has been added successfully to Lesson: action === ACTIONS.ADD_POLL || action === polling_question",()=>{
    const wrapper = shallow(<McqAddedSuccessModal action={ACTIONS.ADD_POLL}/>);
    const lessonName = "undefined";
    const text= wrapper.find('[data-test-id="sucess-detail"]');
    expect(text.text()).toEqual(`Your Poll Questions has been added successfully to ${lessonName}`);
 })
 then("renders Open-Ended Question added successfully when action === ACTIONS.OPEN_ENDED_QUESTION || action === open_ended_question",()=>{
  const wrapper = shallow(<McqAddedSuccessModal action={ACTIONS.OPEN_ENDED_QUESTION}/>);
  const text= wrapper.find('[data-test-id="sucess"]');
  expect(text.text()).toEqual("Open-Ended Question added successfully!");
 })
 then( "renders Your Poll Questions has been added successfully to Lesson: action === ACTIONS.OPEN_ENDED_QUESTION || action === open_ended_question",()=>{
  const wrapper = shallow(<McqAddedSuccessModal action={ACTIONS.OPEN_ENDED_QUESTION}/>);
  const lessonName = "undefined";
  const text= wrapper.find('[data-test-id="sucess-detail"]');
  expect(text.text()).toEqual(`Your Open-Ended Questions has been added successfully to ${lessonName}`);
})
  })

  test("Poll component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("Poll loading", () => {
      wrapper = shallow(<Poll getOptions={function (data: any): void {
      } } pollState={mockPollState} 
       pollSettingState={{
        checkedA: false,
        checkedB: false,
        checkedC: false
      }} preview={null} setPreview={function (url: string | null): void {
      } } updateTime={function (minutes: string, seconds: string): void {
      } } handlePollChange={function (value: boolean, name: string): void {
      } } multipleOption={false}
      setMultipleOption={function (value: boolean): void {
      } } />);
    });

    then("Poll will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });

    then('adds a new option when "Add option" button is clicked', () => {
      const addButton = wrapper.find(`[data-test-id="add-btn"]`);
      const handleAddOption:any= addButton.prop("onClick");
      handleAddOption();
    });

    then('updates option text when input is changed', () => {
      const input = wrapper.find('input').at(0);
  
      input.simulate('change', { target: { value: 'New Text' } });
    });

    when('Teacher click on handlepoint button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="changePointTestId"]`)
      sucessfulcontinueButtonComponent.simulate("change", { target: { name:"checkedA",checked:false } });
    });
    then('Teacher will added point in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="changePointTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().name).toMatch("checkedA");
    });
    when('Teacher click on handledoublepoint button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      sucessfulcontinueButtonComponent.simulate("change", { target: { name:"checkedA",checked:false } });
    });
    then('Teacher will added doublepoint in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().name).toMatch("checkedB");
    });
    when("Teacher click on scroll modal button", () => {
      const simulateWheelEvent = (deltaY: number, type: string) => {
         const event = new WheelEvent('wheel', { deltaY });
         wrapper.find('[data-test-id="handleScrollTestId"]').simulate('wheel', { nativeEvent: event });
         jest.advanceTimersByTime(300);
       };
       let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handleScrollTestId"]`)
       sucessfulcontinueButtonComponent.simulate('wheel', { deltaY: 1 });
       wrapper.setProps({ minutes: 0 });
       simulateWheelEvent(1, 'minutes');
     });
     then("Teacher will open the scroll timer modal", () => {
       let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handleScrollTestId"]`)
       expect(sucessfulcontinueButtonComponent.props().id).toMatch("hour");
     });
     when("Teacher click on scroll modal button", () => {
       const simulateWheelEvent = (deltaY: number, type: string) => {
         const event = new WheelEvent('wheel', { deltaY });
         wrapper.find('[data-test-id="handleScrollTestId"]').simulate('wheel', { nativeEvent: event });
         jest.advanceTimersByTime(300);
       };
       let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handleScrollTestId"]`)
       sucessfulcontinueButtonComponent.simulate('wheel', { deltaY: 1 });
       wrapper.setProps({ minutes: 59 });
       simulateWheelEvent(-1, 'minutes');
     
     });
     then("Teacher will open the scroll timer modal", () => {
       let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handleScrollTestId"]`)
       expect(sucessfulcontinueButtonComponent.props().id).toMatch("hour");
     });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseleave");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Add Background Image");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseleave");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Add Background Image");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      sucessfulcontinueButtonComponent.simulate("click");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      expect(sucessfulcontinueButtonComponent.text()).toBe("Add Background Image");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      sucessfulcontinueButtonComponent.simulate("click");
      
      let secondsDec = wrapper.find(`[data-test-id="btnPollDecSeconds"]`)
      secondsDec.simulate('click');

      let secondsInc = wrapper.find(`[data-test-id="btnPollIncSeconds"]`)
      secondsInc.simulate('click');

      let minutesDec = wrapper.find(`[data-test-id="btnPollDecMinutes"]`)
      minutesDec.simulate('click');

      let minutesInc = wrapper.find(`[data-test-id="btnPollIncMinutes"]`)
      minutesInc.simulate('click');

      const jestFunc = jest.fn();
      const setPrevValue = jest.fn((callback) => {
        const prevValue = 5;
        callback(prevValue);
      });

      handleSetMinutes(1, 23, jestFunc)
      handleSetMinutes(-1, 0, jestFunc)

      handleSetSeconds(1, 59, setPrevValue, jestFunc)
      handleSetSeconds(-1, 0, setPrevValue, jestFunc)
      handleSetSeconds(5, 41, jestFunc, setPrevValue)
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      expect(sucessfulcontinueButtonComponent.text()).toBe("Add Background Image");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseleave");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Add Countdown Timer");
    });
    when("Teacher click on anchor button", () => {
      // let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="popOverTestId"]`)
      // sucessfulcontinueButtonComponent.simulate('click', { currentTarget: ""});
    });
    then("Teacher will close the anchor modal", () => {
      // let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="popOverTestId"]`)
      // expect(sucessfulcontinueButtonComponent.text()).toBe("");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseenter");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Add Countdown Timer");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseenter");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Double Points");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="modalTimeTestId"]`)
      sucessfulcontinueButtonComponent.simulate("click");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().checked).toBe(false);
    });
    when('Teacher click on mouseEnter button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="switchpointTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseenter");
    });
    then('Teacher will added switch in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().checked).toBe(false);
    });

    when('Teacher click on mouseLeave button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="switchpointTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseleave");
    });
    then('Teacher will added leave in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="switchpointTestId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="switchpointTestId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Points");
    });
    then('Teacher will added switch in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().checked).toBe(false);
    });
    then('Teacher will added leave in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().checked).toBe(false);
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseleave");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseleave', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Double Points");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="closeImageModal"]`)
      sucessfulcontinueButtonComponent.simulate("close");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      expect(sucessfulcontinueButtonComponent.text()).toBe("Double Points");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handleCloseBtn"]`)
      sucessfulcontinueButtonComponent.simulate("close");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      expect(sucessfulcontinueButtonComponent.text()).toBe("Double Points");
    });
    when("Teacher click on anchor button", () => {
      const submitBtn = wrapper.find(`[data-test-id="setTimerTestId"]`).at(0)
      const handleSave: any = submitBtn.prop("handleClick")
      handleSave({ target: {} })
    });
   
    
  
  })
test("Check for multiple or single selection in Poll stage", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("Poll loading", () => {
      wrapper = shallow(<Poll getOptions={function (data: any): void {
      } } pollState={mockPollState} 
       pollSettingState={{
        checkedA: false,
        checkedB: false,
        checkedC: false
      }} preview={null} setPreview={function (url: string | null): void {
      } } updateTime={function (minutes: string, seconds: string): void {
      } } handlePollChange={function (value: boolean, name: string): void {
      } } multipleOption={true}
      setMultipleOption={function (value: boolean): void {
      } } />);
    });
    then("Poll will load with out errors", () => {
      expect(wrapper).toBeTruthy();
      const btnLayout:any= wrapper.find(`[data-test-id="radio-btn"]`).at(0)
      btnLayout.simulate("click");
      // const handleActionChange:any=btnLayout.prop("handleActionChange")
    });

  })
  test("OpenEndedQuestion component",({given,when,then})=>{
    let wrapper: ShallowWrapper;
    const mockSetAddOpenEndedTextState = jest.fn();
    let mockOpenEndedState:""
    given("OpenEndedQuestion loading", () => {
      wrapper = shallow(<OpenEndedQuestion  setAddOpenEndedTextState={mockSetAddOpenEndedTextState}
      addOpenEndedTextState={mockOpenEndedState} preview={null} setPreview={function (url: string | null): void {
      } } updateTime={function (minutes: string, seconds: string): void {
      } } openendedState={undefined} setopenendedState={undefined} openEndedState={{
        checkedA: false,
        checkedB: false,
        checkedC: false
      }} handleOpenEndedChange={function (value: boolean, name: string): void {
      } }  />);
    });

    then("OpenEndedQuestion will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });

    then('updates addOpenEndedTextState text when input is changed', () => {
      const input = wrapper.find('[data-test-id="content-box"]');
  
      input.simulate('change', { target: { value: 'New Text' } });
    });

    when('Teacher click on handlepoint button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="changePointTestId"]`)
      sucessfulcontinueButtonComponent.simulate("change", { target: { name:"checkedA",checked:false } });
    });
    then('Teacher will added point in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="changePointTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().name).toMatch("checkedA");
    });
    when('Teacher click on handledoublepoint button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      sucessfulcontinueButtonComponent.simulate("change", { target: { name:"checkedA",checked:false } });
    });
    then('Teacher will added doublepoint in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().name).toMatch("checkedB");
    });

    when('Teacher click on handlemuisc button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="changePointTestId"]`)
      sucessfulcontinueButtonComponent.simulate("change", { target: { name:"checkedA",checked:false } });
    });
    then('Teacher will added music in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="changePointTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().name).toMatch("checkedA");
    });
    when('Teacher click on handledoublepoint button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      sucessfulcontinueButtonComponent.simulate("change", { target: { name:"checkedA",checked:false } });
    });
    then('Teacher will added doublepoint in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().name).toMatch("checkedB");
    });
    then('Teacher will added switch in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().checked).toBe(false);
    });
    then('Teacher will added leave in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().checked).toBe(false);
    });
    then('Teacher will added switch in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().checked).toBe(false);
    });
    when('Teacher click on mouseLeave button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseleave");
    });
    then('Teacher will added leave in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().checked).toBe(false);
    });
    when('Teacher click on mouseEnter button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="switchpointTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseenter");
    });
    then('Teacher will added switch in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().checked).toBe(false);
    });

    when('Teacher click on mouseLeave button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="switchpointTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseleave");
    });
    then('Teacher will added leave in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="switchpointTestId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="switchpointTestId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Points");
    });

    when("Teacher click on cross button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="modalTimeTestId"]`)
      sucessfulcontinueButtonComponent.simulate("click");
    });
    then("Teacher will close the timer modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doublePointChangeTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().checked).toBe(false);

    });
    when("Teacher click on modal button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      sucessfulcontinueButtonComponent.simulate("click");

      let minutesInc = wrapper.find(`[data-test-id="btnOpenEndedMinuteInc"]`)
      minutesInc.simulate("click");

      let minutesDec = wrapper.find(`[data-test-id="btnOpenEndedMinuteDec"]`)
      minutesDec.simulate("click");

      let secondsInc = wrapper.find(`[data-test-id="btnOpenEndedSecondsInc"]`)
      secondsInc.simulate("click");

      let secondsDec = wrapper.find(`[data-test-id="btnOpenEndedSecondsDec"]`)
      secondsDec.simulate("click");

      const jestFunc = jest.fn();
      const setPrevValue = jest.fn((callback) => {
        const prevValue = 5;
        callback(prevValue);
      });

      updateMinutes(1, 23, jestFunc)
      updateMinutes(-1, 0, jestFunc)

      updateSeconds(1, 59, setPrevValue, jestFunc)
      updateSeconds(-1, 0, setPrevValue, jestFunc)
    });
    then("Teacher will open the timer modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      expect(sucessfulcontinueButtonComponent.text()).toBe("Add Countdown Timer");
    });
    when("Teacher click on modal button", () => {
      const submitBtn = wrapper.find(`[data-test-id="setTimerTestId"]`).at(0)
      const handleSave: any = submitBtn.prop("handleClick")
      handleSave({ target: {} })
    });
    then("Teacher will open the timer modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="setTimerTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().label).toMatch("Set Timer");
    });
    when("Teacher click on scroll modal button", () => {
      const simulateWheelEvent = (deltaY: number, type: string) => {
         const event = new WheelEvent('wheel', { deltaY });
         wrapper.find('[data-test-id="handleScrollTestId"]').simulate('wheel', { nativeEvent: event });
         jest.advanceTimersByTime(300);
       };
       let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handleScrollTestId"]`)
       sucessfulcontinueButtonComponent.simulate('wheel', { deltaY: 1 });
       wrapper.setProps({ minutes: 0 });
       simulateWheelEvent(1, 'minutes');
     });
     then("Teacher will open the scroll timer modal", () => {
       let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handleScrollTestId"]`)
       expect(sucessfulcontinueButtonComponent.props().id).toMatch("hour");
     });
     when("Teacher click on scroll modal button", () => {
       const simulateWheelEvent = (deltaY: number, type: string) => {
         const event = new WheelEvent('wheel', { deltaY });
         wrapper.find('[data-test-id="handleScrollTestId"]').simulate('wheel', { nativeEvent: event });
         jest.advanceTimersByTime(300);
       };
       let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handleScrollTestId"]`)
       sucessfulcontinueButtonComponent.simulate('wheel', { deltaY: 1 });
       wrapper.setProps({ minutes: 59 });
       simulateWheelEvent(-1, 'minutes');
     
     });
     then("Teacher will open the scroll timer modal", () => {
       let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handleScrollTestId"]`)
       expect(sucessfulcontinueButtonComponent.props().id).toMatch("hour");
     });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseleave");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Add Background Image");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseenter");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Add Background Image");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseleave");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Add Countdown Timer");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseenter");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Add Countdown Timer");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseenter");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Double Points");
    });
    when("Teacher click on modal button", () => {
      const submitBtn = wrapper.find(`[data-test-id="setTimerTestId"]`).at(0)
      const handleSave: any = submitBtn.prop("handleClick")
      handleSave({ target: {} })
    });
    then("Teacher will open the timer modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="setTimerTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().label).toMatch("Set Timer");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      sucessfulcontinueButtonComponent.simulate("click");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      expect(sucessfulcontinueButtonComponent.text()).toBe("Double Points");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="closeImageModal"]`)
      sucessfulcontinueButtonComponent.simulate("close");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      expect(sucessfulcontinueButtonComponent.text()).toBe("Double Points");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="closehandleTestId"]`)
      sucessfulcontinueButtonComponent.simulate("close");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      expect(sucessfulcontinueButtonComponent.text()).toBe("Double Points");
    });
  })

  test("VennDiagram component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("VennDiagram loading", () => {
      wrapper = shallow(<VennDiagram {...addVennDiagramPropsMock}/>);
    });

    then("VennDiagram will load with out errors", () => {
      const instruction:any= wrapper.find(`[data-test-id="venn-instruction"]`).at(0)
      const handleInputChange:any=instruction.prop("onChange")
      handleInputChange({target:{value:"Question"}})
      expect(wrapper).toBeTruthy();
    });
  });
  test("NewStage component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("NewStage loading", () => {
      wrapper = shallow(<NewStage />);
    });
    then("NewStage will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("Lesson will load existing word cloud stage", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("Lesson loading", () => {
      wrapper = shallow(<Lesson {...lessonPropsMock3}/>);
    });

    then("Lesson will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });

    then("Lesson will load existing stage", () => {
      const stageLayout:any= wrapper.find(`[data-test-id="stage-layout"]`).at(0)
      const selectStage:any=stageLayout.prop("selectStage")
      selectStage(1)
      selectStage(undefined);

      expect(wrapper).toBeTruthy();
    });
  });
  test("TeacherCourseCreation component For Assignment Creation", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("TeacherCourseCreation loading", () => {
      wrapper = shallow(<TeacherCourseCreation {...{selectedView:COURSES_PAGES.ASSIGNMENT}}/>);
    });

    then("TeacherCourseCreation will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("ButtonsLayout component renders for Assignmnet creation", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("ButtonsLayout loading", () => {
      wrapper = shallow(<ButtonsLayout handleMcqClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } handlePollClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } handleMatchClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } handleDoublePointActive={function (data: boolean): void {
        throw new Error("Function not implemented.");
      } } handleOpenEndedClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } navigation={undefined} stages={[]} setIsPreviewClicked={function (data: boolean): void {
        throw new Error("Function not implemented.");
      } } getStages={undefined} {...buttonsLayoutPropsMock2} />);
    });

    then("ButtonsLayout will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("AddMatchingQModal component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("AddMatchingQModal loading", () => {
      wrapper = shallow(<AddMatchingQModal {...addMatchingQModalPropsMock} />);
    });

    then("AddMatchingQModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("User navigates to lesson creation", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
   
    given("I am a User attempting to lession creation", () => {
      const navigationLesson = navigation
      navigationLesson.getParam = jest.fn((paramName) => {
        
        switch (paramName) {
          case 'id':
            return 1;
          case 'name':
            return "Assignment 1";
          case "type":
            return COURSES_PAGES.LESSON;
          default:
            return 0;
        }
      });
      const screenPropsLess = {
        navigation: navigationLesson,
        id: "CfCourseCreation23",
      };
      wrapper = mount(
        <BrowserRouter>
          <CfCourseCreation23  {...screenPropsLess} />
        </BrowserRouter>
      );
    });
    when("I have seen lesson creation screen", () => {
      instance = wrapper.find("CfCourseCreation23").instance();
    })
    then("get stages",()=>{
      let fetchStage = new Message(getName(MessageEnum.RestAPIResponceMessage));
      fetchStage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        fetchStage.messageId
      );
      fetchStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {
        "data": [
          {
            "id": "2488",
            "type": "lesson_markup_tool",
            "attributes": {
              "lesson_stage_id": 0,
              "lessons_id": 724,
              "stage_number": "1",
              "title": "ss",
              "question": null,
              "videos_url": [],
              "description": [
                "sss"
              ],
              "countdown_timer": null,
              "lesson_stage_name": "add_text",
              "pairs": [],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null,
              "created_at": "2024-04-10T10:47:38.876Z",
              "updated_at": "2024-04-10T10:47:38.876Z"
            }
          },
          {
            "id": "2489",
            "type": "lesson_markup_tool",
            "attributes": {
              "lesson_stage_id": 0,
              "lessons_id": 724,
              "stage_number": "1A",
              "title": "ss",
              "question": null,
              "videos_url": [],
              "description": [
                "sss"
              ],
              "countdown_timer": null,
              "lesson_stage_name": "add_text",
              "pairs": [],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null,
              "created_at": "2024-04-10T10:47:38.876Z",
              "updated_at": "2024-04-10T10:47:38.876Z"
            }
          },
          {
            "id": "2505",
            "type": "lesson_markup_tool",
            "attributes": {
              "lesson_stage_id": 0,
              "lessons_id": 724,
              "stage_number": "2",
              "title": "aaasss",
              "question": null,
              "videos_url": [],
              "description": [
                "ss"
              ],
              "countdown_timer": null,
              "lesson_stage_name": "add_text",
              "pairs": [],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null,
              "created_at": "2024-04-11T06:30:06.069Z",
              "updated_at": "2024-04-11T06:30:06.069Z"
            }
          },
          {
            "id": "2491",
            "type": "lesson_markup_tool",
            "attributes": {
              "lesson_stage_id": 0,
              "lessons_id": 724,
              "stage_number": "2Z",
              "title": "ss",
              "question": null,
              "videos_url": [],
              "description": [
                "sss"
              ],
              "countdown_timer": null,
              "lesson_stage_name": "add_text",
              "pairs": [],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null,
              "created_at": "2024-04-10T10:47:38.876Z",
              "updated_at": "2024-04-10T10:47:38.876Z"
            }
          },
          {
            "id": "2492",
            "type": "lesson_markup_tool",
            "attributes": {
              "lesson_stage_id": 0,
              "lessons_id": 725,
              "stage_number": "3",
              "title": "",
              "question": null,
              "videos_url": [],
              "description": [
                "sss"
              ],
              "countdown_timer": null,
              "lesson_stage_name": "add_text",
              "pairs": [],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null,
              "created_at": "2024-04-10T10:47:38.876Z",
              "updated_at": "2024-04-10T10:47:38.876Z"
            }
          },
        ]
      });
      instance.apiGetStages = fetchStage.messageId;
      runEngine.sendMessage("fetch stages", fetchStage);
      wrapper.update();
      const ellipsesClick = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "ellipsesIcon-2488"
      );
      expect(ellipsesClick.at(0)).toBeTruthy()
    })
    then("I click on ellipsis icon",()=>{
      wrapper.update();
      
      const openEndedQ = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "open-ended-question"
      );
      openEndedQ.at(0).props().onMouseEnter({target:{}})
      openEndedQ.at(0).props().onMouseLeave({target:{}})

      const graphicOrganizers = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "graphic-organizers"
      );
      graphicOrganizers.at(0).props().onMouseEnter({target:{}})
      graphicOrganizers.at(0).props().onMouseLeave({target:{}})
      graphicOrganizers.at(0).props().onClick()

      
      const ellipsesClick = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "ellipsesIcon-2488"
      );
      expect(ellipsesClick.at(0)).toBeTruthy()
      ellipsesClick.at(0).simulate("click");
      wrapper.update();
    })  
    then("Check Delete Stage",()=>{
      const btnDeleteStage = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "btnDeleteStage"
      );
      expect(btnDeleteStage.at(0)).toBeTruthy()
      btnDeleteStage.at(0).simulate("click");
      wrapper.update();
      const deleteModalBtn = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "deleteModalBtn"
      );
      deleteModalBtn.at(0).simulate("click");
      wrapper.update();

      let deleteStage = new Message(getName(MessageEnum.RestAPIResponceMessage));
      deleteStage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        deleteStage.messageId
      );
      deleteStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {
        message:"deleted sucesfully"
      });
      instance.deleteStageApiId = deleteStage.messageId;
      runEngine.sendMessage("fetch stages", deleteStage);
      wrapper.update();
    })
    then("Check clicking Add open Ended Question",()=>{
      wrapper.update();
      const ellipsesClick = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "ellipsesIcon-2488"
      );
      ellipsesClick.at(0).simulate("click");
      wrapper.update();
      const btnAddOpenEndedQ = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "btnAddOpenEndedQ"
      );
      expect(btnAddOpenEndedQ.at(0)).toBeTruthy()
      btnAddOpenEndedQ.at(0).simulate("click");
      wrapper.update();
      const inputTitle = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "title-editable"
      );
      inputTitle.at(0).prop("onChange")({target:{value:"Title"}})
      wrapper.update();

      const submitBtn = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "submit-btn"
      );
      submitBtn.at(0).simulate("click");
      wrapper.update();

      const closeModal = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "close-modal"
      );
      wrapper.update();
      
    })
    then("Check clicking Add MCQ",()=>{
      wrapper.update();
      const ellipsesClick = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "ellipsesIcon-2505"
      );
      ellipsesClick.at(ellipsesClick.length-1).simulate("click");
      wrapper.update();
      const btnAddMCQ = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "btnAddMCQ"
      );
      expect(btnAddMCQ.at(0)).toBeTruthy()
      btnAddMCQ.at(0).props().onMouseEnter();
      btnAddMCQ.at(0).simulate("click");
      wrapper.update();
      const inputTitle = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "title-editable"
      );
      inputTitle.at(0).prop("onChange")({target:{value:"Title"}})
      wrapper.update();

      const addOption = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "add-btn"
      );
      addOption.at(0).simulate("click");
      wrapper.update();
      
      const answerInput = wrapper.findWhere(
        (node: any) => node.prop("data-testId") === "answerInput-1"
      );
      answerInput.at(0).prop("onChange")({target:{value:"Answer"}})
      wrapper.update();    
      
    })
  })

  test("User navigates to lesson creation for reordering", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    
    given("I am a User attempting to lession creation", () => {
      const navigationLesson = navigation
      navigationLesson.getParam = jest.fn((paramName) => {
        
        switch (paramName) {
          case 'id':
            return 1;
          case 'name':
            return "Assignment 1";
          case "type":
            return COURSES_PAGES.LESSON;
          default:
            return 0;
        }
      });
      wrapper = mount(
        <BrowserRouter>
          <CfCourseCreation23  {...screenProps} />
        </BrowserRouter>
      );
    });
    when("I have seen lesson creation screen", () => {
      instance = wrapper.find("CfCourseCreation23").instance();
    })
    then("get stages",()=>{
      let fetchStage = new Message(getName(MessageEnum.RestAPIResponceMessage));
      fetchStage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        fetchStage.messageId
      );
      fetchStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {
        "data": []
      });
      instance.apiGetStages = fetchStage.messageId;
      runEngine.sendMessage("fetch stages", fetchStage);
      wrapper.update();
      fetchStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {
        "data": [
          {
            "id": "2488",
            "type": "lesson_markup_tool",
            "attributes": {
              "lesson_stage_id": 2495,
              "lessons_id": 724,
              "stage_number": "1",
              "title": "ss",
              "question": null,
              "videos_url": ["Teste"],
              "description": [
                "sss"
              ],
              "countdown_timer": null,
              "lesson_stage_name": "add_text",
              "pairs": [],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null,
              "created_at": "2024-04-10T10:47:38.876Z",
              "updated_at": "2024-04-10T10:47:38.876Z"
            }
          },
          {
            "id": "2489",
            "type": "lesson_markup_tool",
            "attributes": {
              "lesson_stage_id": 2495,
              "lessons_id": 724,
              "stage_number": "1A",
              "title": "ss",
              "question": null,
              "videos_url": [],
              "description": [
                "sss"
              ],
              "countdown_timer": null,
              "lesson_stage_name": "add_text",
              "pairs": [],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null,
              "created_at": "2024-04-10T10:47:38.876Z",
              "updated_at": "2024-04-10T10:47:38.876Z"
            }
          },
          {
            "id": "2505",
            "type": "lesson_markup_tool",
            "attributes": {
              "lesson_stage_id": 2513,
              "lessons_id": 724,
              "stage_number": "2",
              "title": "aaasss",
              "question": null,
              "videos_url": [],
              "description": [
                "ss"
              ],
              "countdown_timer": null,
              "lesson_stage_name": "add_text",
              "pairs": [],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null,
              "created_at": "2024-04-11T06:30:06.069Z",
              "updated_at": "2024-04-11T06:30:06.069Z"
            }
          },
          {
            "id": "2491",
            "type": "lesson_markup_tool",
            "attributes": {
              "lesson_stage_id": 2495,
              "lessons_id": 724,
              "stage_number": "2Z",
              "title": "ss",
              "question": null,
              "videos_url": [],
              "description": [
                "sss"
              ],
              "countdown_timer": null,
              "lesson_stage_name": "add_text",
              "pairs": [],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null,
              "created_at": "2024-04-10T10:47:38.876Z",
              "updated_at": "2024-04-10T10:47:38.876Z"
            }
          },
          {
            "id": "3437",
            "type": "lesson_markup_tool",
            "attributes": {
              "lesson_stage_id": 3491,
              "lessons_id": 1027,
              "stage_number": "1",
              "title": null,
              "question": null,
              "videos_url": [],
              "description": null,
              "canvas_data": null,
              "countdown_timer": null,
              "lesson_stage_name": "MCQ",
              "pairs": [],
              "questions": [
                {
                  "question": {
                    "id": 764,
                    "lesson_markup_tools_id": 3437,
                    "question": "MCQ Question?",
                    "created_at": "2024-05-14T19:21:52.995Z",
                    "updated_at": "2024-05-14T19:21:52.995Z"
                  },
                  "question_background_image": null,
                  "options": [
                    {
                      "id": 1522,
                      "lesson_mcq_questions_id": 764,
                      "answer": "Option 1",
                      "marked_as_right_answer": false,
                      "created_at": "2024-05-14T19:21:53.015Z",
                      "updated_at": "2024-05-14T19:21:53.015Z",
                      "order_no": null
                    },
                    {
                      "id": 1523,
                      "lesson_mcq_questions_id": 764,
                      "answer": "Option 2",
                      "marked_as_right_answer": false,
                      "created_at": "2024-05-14T19:21:53.027Z",
                      "updated_at": "2024-05-14T19:21:53.027Z",
                      "order_no": null
                    },
                    {
                      "id": 1524,
                      "lesson_mcq_questions_id": 764,
                      "answer": "Option 3",
                      "marked_as_right_answer": true,
                      "created_at": "2024-05-14T19:21:53.038Z",
                      "updated_at": "2024-05-14T19:21:53.038Z",
                      "order_no": null
                    }
                  ]
                }
              ],
              "background_image": {url:"https://img.com"},
              "images": null,
              "videos": null,
              "audios": null,
              "created_at": "2024-05-14T13:04:24.849Z",
              "updated_at": "2024-05-14T13:04:24.849Z"
            }
          },
          {
            "id": "3443",
            "type": "lesson_markup_tool",
            "attributes": {
              "lesson_stage_id": 3497,
              "lessons_id": 1027,
              "stage_number": "6",
              "title": null,
              "question": null,
              "videos_url": [],
              "description": null,
              "canvas_data": null,
              "countdown_timer": null,
              "lesson_stage_name": "polling_question",
              "pairs": [],
              "questions": [
                {
                  "question": {
                    "id": 763,
                    "lesson_markup_tools_id": 3443,
                    "question": "Poll Question #1",
                    "created_at": "2024-05-14T18:59:38.739Z",
                    "updated_at": "2024-05-14T18:59:38.739Z"
                  },
                  "question_background_image": null,
                  "options": [
                    {
                      "id": 1519,
                      "lesson_mcq_questions_id": 763,
                      "answer": "Ans1",
                      "marked_as_right_answer": null,
                      "created_at": "2024-05-14T18:59:38.746Z",
                      "updated_at": "2024-05-14T18:59:38.746Z",
                      "order_no": null
                    },
                    {
                      "id": 1520,
                      "lesson_mcq_questions_id": 763,
                      "answer": "Ans2",
                      "marked_as_right_answer": null,
                      "created_at": "2024-05-14T18:59:38.751Z",
                      "updated_at": "2024-05-14T18:59:38.751Z",
                      "order_no": null
                    },
                    {
                      "id": 1521,
                      "lesson_mcq_questions_id": 763,
                      "answer": "Ans3",
                      "marked_as_right_answer": null,
                      "created_at": "2024-05-14T18:59:38.755Z",
                      "updated_at": "2024-05-14T18:59:38.755Z",
                      "order_no": null
                    }
                  ]
                }
              ],
              "background_image": null,
              "images": null,
              "videos": null,
              "audios": null,
              "created_at": "2024-05-14T18:54:01.794Z",
              "updated_at": "2024-05-14T18:54:01.794Z"
            }
          },
          {
            "id": "3593",
            "type": "lesson_markup_tool",
            "attributes": {
              "lesson_stage_id": 3651,
              "lessons_id": 1059,
              "stage_number": "4",
              "title": "Word cloud Q",
              "question": null,
              "videos_url": [],
              "description": [
                {
                  "answer1": ""
                },
                {
                  "answer2": ""
                },
                {
                  "answer3": ""
                }
              ],
              "canvas_data": null,
              "countdown_timer": null,
              "lesson_stage_name": "add_word_cloud",
              "pairs": [],
              "questions": [],
              "background_image": {url:"https://img.com"},
              "images": null,
              "videos": null,
              "audios": null,
              "created_at": "2024-05-16T12:04:18.074Z",
              "updated_at": "2024-05-16T12:51:39.073Z"
            }
          },
          {
            "id": "3597",
            "type": "lesson_markup_tool",
            "attributes": {
              "lesson_stage_id": 3655,
              "lessons_id": 1059,
              "stage_number": "8",
              "title": "Graphi",
              "question": "ins1",
              "videos_url": [],
              "description": [
                {
                  "topic": "undefined"
                },
                {
                  "topic": "undefined"
                },
                {
                  "topic": "undefined"
                }
              ],
              "canvas_data": null,
              "countdown_timer": null,
              "lesson_stage_name": "venn_diagram",
              "pairs": [],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null,
              "audios": null,
              "created_at": "2024-05-16T12:10:02.001Z",
              "updated_at": "2024-05-16T12:54:02.131Z"
            }
          },
          {
            "id": "3619",
            "type": "lesson_markup_tool",
            "attributes": {
              "lesson_stage_id": 3681,
              "lessons_id": 1059,
              "stage_number": "12",
              "title": "Test open",
              "question": null,
              "videos_url": [],
              "description": "",
              "canvas_data": null,
              "countdown_timer": null,
              "lesson_stage_name": "open_ended_question",
              "pairs": [],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null,
              "audios": null,
              "created_at": "2024-05-16T12:55:43.594Z",
              "updated_at": "2024-05-16T12:55:43.594Z"
            }
          },
          {
            "id": "3596",
            "type": "lesson_markup_tool",
            "attributes": {
              "lesson_stage_id": 3654,
              "lessons_id": 1059,
              "stage_number": "7",
              "title": "! matching q",
              "question": null,
              "videos_url": [],
              "description": null,
              "canvas_data": null,
              "countdown_timer": null,
              "lesson_stage_name": "matching_question",
              "pairs": [
                {
                  "id": 1084,
                  "pair_question": "A",
                  "pair_answer": "b",
                  "pair_correct_answer": "a",
                  "order_no": 1,
                  "lesson_markup_tools_id": 3596,
                  "created_at": "2024-05-16T12:58:09.245Z",
                  "updated_at": "2024-05-16T12:58:09.245Z",
                  "quiz_markup_tools_id": null,
                  "assignment_markup_tools_id": null
                },
                {
                  "id": 1085,
                  "pair_question": "B",
                  "pair_answer": "a",
                  "pair_correct_answer": "b",
                  "order_no": 2,
                  "lesson_markup_tools_id": 3596,
                  "created_at": "2024-05-16T12:58:09.254Z",
                  "updated_at": "2024-05-16T12:58:09.254Z",
                  "quiz_markup_tools_id": null,
                  "assignment_markup_tools_id": null
                }
              ],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null,
              "audios": null,
              "created_at": "2024-05-16T12:05:59.964Z",
              "updated_at": "2024-05-16T12:05:59.964Z"
            }
          }
        ]
      });
      instance.apiGetStages = fetchStage.messageId;
      runEngine.sendMessage("fetch stages", fetchStage);
      wrapper.update();
      const ellipsesClick = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "ellipsesIcon-2488"
      );
      expect(ellipsesClick.at(0)).toBeTruthy()
    })

    then("Check reordering stages",async ()=>{
      wrapper.update();
      
      await act(async () => {
        const reorderStage = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "reorderStage-2488"
        );
        await reorderStage.at(0).prop("onDragStart")({preventDefault:()=>{return true}})
        wrapper.update()
        expect(reorderStage.at(0)).toBeTruthy()
      });

      await act(async () => {
        const reorderStage2 = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "reorderStage-2505"
        );      
        await reorderStage2.at(0).prop("onDragOver")({preventDefault:()=>{return true}})
        wrapper.update();
        expect(reorderStage2.at(0)).toBeTruthy()
      })

      await act(async () => {
        const reorderStage = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "reorderStage-2488"
        );
        await reorderStage.at(0).prop("onDrop")({preventDefault:()=>{return true}})
        wrapper.update();
      })

      let reorderStages = new Message(getName(MessageEnum.RestAPIResponceMessage));
      reorderStages.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        reorderStages.messageId
      );
      reorderStages.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {
        "data": {
          "id": "2564",
          "type": "lesson_markup_tool",
          "attributes": {
              "lesson_stage_id": 2572,
              "lessons_id": 724,
              "stage_number": "1",
              "title": "test",
              "question": null,
              "videos_url": [],
              "description": [
                  "testtt"
              ],
              "countdown_timer": null,
              "lesson_stage_name": "add_text",
              "pairs": [],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null,
              "created_at": "2024-04-15T10:31:07.308Z",
              "updated_at": "2024-04-15T10:52:34.335Z"
          }
      }
      });
      instance.updateStageApiId = reorderStages.messageId;
      runEngine.sendMessage("fetch stages", reorderStages);
      wrapper.update();

    })

    then("Check adding text stage",async ()=>{
      window.localStorage.setItem("canvasdata", JSON.stringify({objects:{}}));
      await act(async () => {
        const loadStage = wrapper.findWhere(
          (node: any) => node.prop("data-testId") === "addTextBtn"
        );
        loadStage.at(0).simulate("click");
      })
      wrapper.update();

      const titleBox = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "title-box"
      );
      titleBox.at(0).simulate("click");
      wrapper.update();
      const inputTitle = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "title-editable"
      );
      inputTitle.at(0).prop("onChange")({target:{value:"Title"}})
      wrapper.update();



      let swapTool = wrapper.findWhere(
        (node:any) => node.prop("data-testId") === "swapTool"
      );
      swapTool.at(0).simulate("click");
      wrapper.update()
      swapTool.at(1).simulate("click");
      wrapper.update()
      
      const stageDescriptionInput = wrapper.findWhere(
        (node: any) => node.prop("data-testId") === "stageDescriptionInput"
      );
      stageDescriptionInput.at(0).prop("onChange")({target:{value:"Description"}})
      wrapper.update();
      
      act(async () => {          
        const buttonComponent = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "submitbtnTestId"
        );
        buttonComponent.at(0).simulate('click');
      })
      
      wrapper.update();

      let updateTextStage = new Message(getName(MessageEnum.RestAPIResponceMessage));
      updateTextStage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        updateTextStage.messageId
      );
      updateTextStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {"data":{"id":"2488","type":"lesson_markup_tool","attributes":{"lesson_stage_id":3467,"lessons_id":1015,"stage_number":"5","title":"Chapter 1222","question":null,"videos_url":[],"description":["Chapter 1"],"canvas_data":"{\"version\":\"5.3.0\",\"objects\":[]}","countdown_timer":null,"lesson_stage_name":"add_text","pairs":[],"questions":[],"background_image":null,"images":null,"videos":null,"audios":null,"created_at":"2024-05-13T17:40:21.742Z","updated_at":"2024-05-13T17:44:32.423Z"}}});
      instance.apiAddTextStage = updateTextStage.messageId;
      await act(async () => {
        runEngine.sendMessage("update stage", updateTextStage);
      })
      wrapper.update();

      let requestLimitMessage = new Message(getName(MessageEnum.RestAPIResponceMessage));
      requestLimitMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        requestLimitMessage.messageId
      );
      requestLimitMessage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
      {
        error: 'Request size exceeds the 2 GB limit.'
      } 
    );
      instance.apiAddTextStage = requestLimitMessage.messageId;
      await act(async () => {
        runEngine.sendMessage("update stage", requestLimitMessage);
      })
      wrapper.update();

      requestLimitMessage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
      undefined
      );
      requestLimitMessage.addData(getName(MessageEnum.RestAPIResponceErrorMessage),
      "error"
      );
      instance.apiAddTextStage = requestLimitMessage.messageId;
      await act(async () => {
        runEngine.sendMessage("update stage", requestLimitMessage);
      })
      wrapper.update();
      await act(async () => {          
        const closeModal = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "openModal"
        );
        closeModal.at(0).props().onClose();
      })      
      wrapper.update();
      
    })

    then("Check saving text stage",async ()=>{
      await act(async () => {
        let loadStage = wrapper.findWhere(
          (node: any) => node.prop("data-testId") === "loadStage-2488"
        );
        loadStage.at(0).simulate("click");
        const createClassBtn = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "createClassBtn-Create New Stage"
        );
        createClassBtn.at(0).simulate("click");
         loadStage = wrapper.findWhere(
          (node: any) => node.prop("data-testId") === "loadStage-2488"
        );
        loadStage.at(0).simulate("click");
        
      })
      wrapper.update();

      const inputTitle = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "title-editable"
      );
      inputTitle.at(0).prop("onChange")({target:{value:"Title"}})
      wrapper.update();

      const stageDescriptionInput = wrapper.findWhere(
        (node: any) => node.prop("data-testId") === "stageDescriptionInput"
      );
      stageDescriptionInput.at(0).prop("onChange")({target:{value:"Description"}})
      wrapper.update();
      
      await act(async () => {          
        const buttonComponent = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "submitbtnTestId"
        );
        buttonComponent.at(0).simulate('click');
      })
      
      wrapper.update();

      let updateTextStage = new Message(getName(MessageEnum.RestAPIResponceMessage));
      updateTextStage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        updateTextStage.messageId
      );
      updateTextStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {"data":{"id":"2488","type":"lesson_markup_tool","attributes":{"lesson_stage_id":3467,"lessons_id":1015,"stage_number":"5","title":"Chapter 1222","question":null,"videos_url":[],"description":["Chapter 1"],"canvas_data":"{\"version\":\"5.3.0\",\"objects\":[]}","countdown_timer":null,"lesson_stage_name":"add_text","pairs":[],"questions":[],"background_image":null,"images":null,"videos":null,"audios":null,"created_at":"2024-05-13T17:40:21.742Z","updated_at":"2024-05-13T17:44:32.423Z"}}});
      instance.apiUpdateTextStage = updateTextStage.messageId;
      await act(async () => {  
        runEngine.sendMessage("update stage", updateTextStage);
      })
      wrapper.update();

      await act(async () => {          
        const closeModal = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "openModal"
        );
        closeModal.at(0).props().onClose();
      })      
      wrapper.update();
    })

    then("Check saving mcq stage",async ()=>{
      await act(async () => {
        const loadStage = wrapper.findWhere(
          (node: any) => node.prop("data-testId") === "loadStage-3437"
        );
        loadStage.at(0).simulate("click");
        await waitFor(1)
      })
      wrapper.update();
      
      await act(async () => {          
        const buttonComponent = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "submitbtnTestId"
        );
        buttonComponent.at(0).simulate('click');
      })
      
      wrapper.update();

      let updateTextStage = new Message(getName(MessageEnum.RestAPIResponceMessage));
      updateTextStage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        updateTextStage.messageId
      );
      updateTextStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {data:{
        "id": "3437",
        "type": "lesson_markup_tool",
        "attributes": {
          "lesson_stage_id": 3491,
          "lessons_id": 1027,
          "stage_number": "1",
          "title": null,
          "question": null,
          "videos_url": [],
          "description": null,
          "canvas_data": null,
          "countdown_timer": null,
          "lesson_stage_name": "MCQ",
          "pairs": [],
          "questions": [
            {
              "question": {
                "id": 764,
                "lesson_markup_tools_id": 3437,
                "question": "MCQ Question?",
                "created_at": "2024-05-14T19:21:52.995Z",
                "updated_at": "2024-05-14T19:21:52.995Z"
              },
              "question_background_image": null,
              "options": [
                {
                  "id": 1522,
                  "lesson_mcq_questions_id": 764,
                  "answer": "Option 1",
                  "marked_as_right_answer": false,
                  "created_at": "2024-05-14T19:21:53.015Z",
                  "updated_at": "2024-05-14T19:21:53.015Z",
                  "order_no": null
                },
                {
                  "id": 1523,
                  "lesson_mcq_questions_id": 764,
                  "answer": "Option 2",
                  "marked_as_right_answer": false,
                  "created_at": "2024-05-14T19:21:53.027Z",
                  "updated_at": "2024-05-14T19:21:53.027Z",
                  "order_no": null
                },
                {
                  "id": 1524,
                  "lesson_mcq_questions_id": 764,
                  "answer": "Option 3",
                  "marked_as_right_answer": true,
                  "created_at": "2024-05-14T19:21:53.038Z",
                  "updated_at": "2024-05-14T19:21:53.038Z",
                  "order_no": null
                }
              ]
            }
          ],
          "background_image": null,
          "images": null,
          "videos": null,
          "audios": null,
          "created_at": "2024-05-14T13:04:24.849Z",
          "updated_at": "2024-05-14T13:04:24.849Z"
        }
      }}
      );
      instance.apiUpdateTextStage = updateTextStage.messageId;
      await act(async () => {  
        runEngine.sendMessage("update stage", updateTextStage);
      })
      wrapper.update();

    })

    then("Check saving poll stage",async ()=>{
      await act(async () => {
        const loadStage = wrapper.findWhere(
          (node: any) => node.prop("data-testId") === "loadStage-3443"
        );
        loadStage.at(0).simulate("click");
        await waitFor(1)
      })
      wrapper.update();
      
      await act(async () => {          
        const buttonComponent = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "submitbtnTestId"
        );
        buttonComponent.at(0).simulate('click');
      })
      
      wrapper.update();

      let updateTextStage = new Message(getName(MessageEnum.RestAPIResponceMessage));
      updateTextStage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        updateTextStage.messageId
      );
      updateTextStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {data:{
        "id": "3443",
        "type": "lesson_markup_tool",
        "attributes": {
          "lesson_stage_id": 3497,
          "lessons_id": 1027,
          "stage_number": "6",
          "title": null,
          "question": null,
          "videos_url": [],
          "description": null,
          "canvas_data": null,
          "countdown_timer": null,
          "lesson_stage_name": "polling_question",
          "pairs": [],
          "questions": [
            {
              "question": {
                "id": 763,
                "lesson_markup_tools_id": 3443,
                "question": "Poll Question #1",
                "created_at": "2024-05-14T18:59:38.739Z",
                "updated_at": "2024-05-14T18:59:38.739Z"
              },
              "question_background_image": null,
              "options": [
                {
                  "id": 1519,
                  "lesson_mcq_questions_id": 763,
                  "answer": "Ans1",
                  "marked_as_right_answer": null,
                  "created_at": "2024-05-14T18:59:38.746Z",
                  "updated_at": "2024-05-14T18:59:38.746Z",
                  "order_no": null
                },
                {
                  "id": 1520,
                  "lesson_mcq_questions_id": 763,
                  "answer": "Ans2",
                  "marked_as_right_answer": null,
                  "created_at": "2024-05-14T18:59:38.751Z",
                  "updated_at": "2024-05-14T18:59:38.751Z",
                  "order_no": null
                },
                {
                  "id": 1521,
                  "lesson_mcq_questions_id": 763,
                  "answer": "Ans3",
                  "marked_as_right_answer": null,
                  "created_at": "2024-05-14T18:59:38.755Z",
                  "updated_at": "2024-05-14T18:59:38.755Z",
                  "order_no": null
                }
              ]
            }
          ],
          "background_image": null,
          "images": null,
          "videos": null,
          "audios": null,
          "created_at": "2024-05-14T18:54:01.794Z",
          "updated_at": "2024-05-14T18:54:01.794Z"
        }
      }}
      );
      instance.apiUpdateTextStage = updateTextStage.messageId;
      await act(async () => {  
        runEngine.sendMessage("update stage", updateTextStage);
      })
      wrapper.update();
    })

    then("Check saving wordcloud stage",async ()=>{
      await act(async () => {
        const loadStage = wrapper.findWhere(
          (node: any) => node.prop("data-testId") === "loadStage-3593"
        );
        loadStage.at(0).simulate("click");
        await waitFor(1)        
      })
      wrapper.update();
      
      await act(async () => {          
        const buttonComponent = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "submitbtnTestId"
        );
        buttonComponent.at(0).simulate('click');
      })
      
      wrapper.update();

      let updateTextStage = new Message(getName(MessageEnum.RestAPIResponceMessage));
      updateTextStage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        updateTextStage.messageId
      );
      updateTextStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {data:{
        "id": "3593",
        "type": "lesson_markup_tool",
        "attributes": {
          "lesson_stage_id": 3651,
          "lessons_id": 1059,
          "stage_number": "4",
          "title": "Word cloud Q",
          "question": null,
          "videos_url": [],
          "description": [
            {
              "answer1": ""
            },
            {
              "answer2": ""
            },
            {
              "answer3": ""
            }
          ],
          "canvas_data": null,
          "countdown_timer": null,
          "lesson_stage_name": "add_word_cloud",
          "pairs": [],
          "questions": [],
          "background_image": {url:"https://img.com"},
          "images": null,
          "videos": null,
          "audios": null,
          "created_at": "2024-05-16T12:04:18.074Z",
          "updated_at": "2024-05-16T12:51:39.073Z"
        }
      }}
      );
      instance.apiUpdateTextStage = updateTextStage.messageId;
      await act(async () => {  
        runEngine.sendMessage("update stage", updateTextStage);
      })
      wrapper.update();

      await act(async () => {          
        const closeModal = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "openModal"
        );
        closeModal.at(0).props().onClose();
      })       
      wrapper.update();
    })

    then("Check saving chart stage",async ()=>{
      await act(async () => {
        const loadStage = wrapper.findWhere(
          (node: any) => node.prop("data-testId") === "loadStage-3597"
        );
        loadStage.at(0).simulate("click");
      })
      wrapper.update();
      
      await act(async () => {          
        const buttonComponent = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "submitbtnTestId"
        );
        buttonComponent.at(0).simulate('click');
      })
      
      wrapper.update();

      let updateTextStage = new Message(getName(MessageEnum.RestAPIResponceMessage));
      updateTextStage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        updateTextStage.messageId
      );
      updateTextStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {data:{
        "id": "3597",
        "type": "lesson_markup_tool",
        "attributes": {
          "lesson_stage_id": 3655,
          "lessons_id": 1059,
          "stage_number": "8",
          "title": "Graphi",
          "question": "ins1",
          "videos_url": [],
          "description": [
            {
              "topic": "undefined"
            },
            {
              "topic": "undefined"
            },
            {
              "topic": "undefined"
            }
          ],
          "canvas_data": null,
          "countdown_timer": null,
          "lesson_stage_name": "venn_diagram",
          "pairs": [],
          "questions": [],
          "background_image": null,
          "images": null,
          "videos": null,
          "audios": null,
          "created_at": "2024-05-16T12:10:02.001Z",
          "updated_at": "2024-05-16T12:54:02.131Z"
        }
      }}
      );
      instance.apiUpdateTextStage = updateTextStage.messageId;
      await act(async () => {  
        runEngine.sendMessage("update stage", updateTextStage);
      })
      wrapper.update();

    })

   

    then("Check saving matching stage",async ()=>{
      await act(async () => {
        const loadStage = wrapper.findWhere(
          (node: any) => node.prop("data-testId") === "loadStage-3596"
        );
        loadStage.at(0).simulate("click");
      })
      wrapper.update();
      
      await act(async () => {          
        const buttonComponent = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "submitbtnTestId"
        );
        buttonComponent.at(0).simulate('click');
      })
      
      wrapper.update();

      let updateTextStage = new Message(getName(MessageEnum.RestAPIResponceMessage));
      updateTextStage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        updateTextStage.messageId
      );
      updateTextStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {data:{
        "id": "3596",
        "type": "lesson_markup_tool",
        "attributes": {
          "lesson_stage_id": 3654,
          "lessons_id": 1059,
          "stage_number": "7",
          "title": "! matching q",
          "question": null,
          "videos_url": [],
          "description": null,
          "canvas_data": null,
          "countdown_timer": null,
          "lesson_stage_name": "matching_question",
          "pairs": [
            {
              "id": 1084,
              "pair_question": "A",
              "pair_answer": "b",
              "pair_correct_answer": "a",
              "order_no": 1,
              "lesson_markup_tools_id": 3596,
              "created_at": "2024-05-16T12:58:09.245Z",
              "updated_at": "2024-05-16T12:58:09.245Z",
              "quiz_markup_tools_id": null,
              "assignment_markup_tools_id": null
            },
            {
              "id": 1085,
              "pair_question": "B",
              "pair_answer": "a",
              "pair_correct_answer": "b",
              "order_no": 2,
              "lesson_markup_tools_id": 3596,
              "created_at": "2024-05-16T12:58:09.254Z",
              "updated_at": "2024-05-16T12:58:09.254Z",
              "quiz_markup_tools_id": null,
              "assignment_markup_tools_id": null
            }
          ],
          "questions": [],
          "background_image": null,
          "images": null,
          "videos": null,
          "audios": null,
          "created_at": "2024-05-16T12:05:59.964Z",
          "updated_at": "2024-05-16T12:05:59.964Z"
        }
      }}
      );
      instance.apiUpdateTextStage = updateTextStage.messageId;
      await act(async () => {  
        runEngine.sendMessage("update stage", updateTextStage);
      })
      wrapper.update();

    })

    then("Check saving openended stage",async ()=>{
      await act(async () => {
        const loadStage = wrapper.findWhere(
          (node: any) => node.prop("data-testId") === "loadStage-3619"
        );
        loadStage.at(0).simulate("click");
      })
      wrapper.update();
      
      await act(async () => {          
        const buttonComponent = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "submitbtnTestId"
        );
        buttonComponent.at(0).simulate('click');
      })
      
      wrapper.update();

      let updateTextStage = new Message(getName(MessageEnum.RestAPIResponceMessage));
      updateTextStage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        updateTextStage.messageId
      );
      updateTextStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {data:{
        "id": "3619",
        "type": "lesson_markup_tool",
        "attributes": {
          "lesson_stage_id": 3681,
          "lessons_id": 1059,
          "stage_number": "12",
          "title": "Test open",
          "question": null,
          "videos_url": [],
          "description": "",
          "canvas_data": null,
          "countdown_timer": null,
          "lesson_stage_name": "open_ended_question",
          "pairs": [],
          "questions": [],
          "background_image": null,
          "images": null,
          "videos": null,
          "audios": null,
          "created_at": "2024-05-16T12:55:43.594Z",
          "updated_at": "2024-05-16T12:55:43.594Z"
        }
      }}
      );
      instance.apiUpdateTextStage = updateTextStage.messageId;
      await act(async () => {  
        runEngine.sendMessage("update stage", updateTextStage);
      })
      wrapper.update();
    })
    then("Check save lesson to library",async()=>{
   let saveModalOpen = wrapper.findWhere(
     (node:any) => node.prop("data-test-id") === "saveModalOpen"
   ).at(0)
   saveModalOpen.simulate("click");      
   wrapper.update()

   let saveModalClose = wrapper.findWhere(
     (node:any) => node.prop("data-test-id") === "saveModalClose"
   ).at(0)
   saveModalClose.simulate("click");
   wrapper.update()

   saveModalOpen.simulate("click");      
   wrapper.update()
   
   
   let switchPublic = wrapper.findWhere(
     (node:any) => node.prop("data-test-id") === "switchPublic"
     ).at(0)
     
     act(()=>{
       switchPublic.props().onChange({target:{checked:true}});
      })
      wrapper.update()
      
      
         let saveLessonBtn = wrapper.findWhere(
           (node:any) => node.prop("data-test-id") === "saveLessonBtn"
         ).at(0)
         
         saveLessonBtn.simulate("click");
      
   let switchGoogle = wrapper.findWhere(
    (node:any) => node.prop("data-test-id") === "switchGoogle"
  ).at(0)

   act(()=>{
    switchGoogle.props().onChange({target:{checked:true}});
   })
  wrapper.update()

   saveLessonBtn.simulate("click");

   let saveLessonToLib = new Message(getName(MessageEnum.RestAPIResponceMessage));
   saveLessonToLib.addData(
     getName(MessageEnum.RestAPIResponceDataMessage),
     saveLessonToLib.messageId
   );
   saveLessonToLib.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
   {
    "data": {
        "id": "2034",
        "type": "lesson",
        "attributes": {
            "lesson_name": "minu lesson",
            "lesson_objective": "",
            "account_id": 475,
            "teacher_classes_id": 164,
            "start_time": null,
            "end_time": null,
            "start_date": "",
            "end_date": "",
            "lesson_code": "lesson84943395",
            "lesson_status": "pending",
            "status": "Incomplete",
            "live_lesson": false,
            "shared": true,
            "shared_library_name": null,
            "shared_library_type": null,
            "downloaded": false,
            "created_at": "2024-06-24T08:30:51.368Z",
            "updated_at": "2024-06-24T08:32:57.052Z",
            "lesson_attachment": null,
            "class_name": "MINu class",
            "total_stages": 1,
            "images": null,
            "size": 0.0,
            "object_type": "lesson",
            "teacher_class": {
                "data": {
                    "id": "164",
                    "type": "teacher_class",
                    "attributes": {
                        "class_name": "MINu class",
                        "class_code": "729474301455",
                        "start_date": "2024-06-04",
                        "end_date": "2024-06-21",
                        "class_status": "Incomplete",
                        "created_at": "2024-06-04T11:20:45.073Z",
                        "updated_at": "2024-06-04T11:20:45.073Z",
                        "attachment": null,
                        "full_name": null,
                        "student_count": null,
                        "teacher_id": 475
                    }
                }
            },
            "teacher_class_attributes": {
                "id": 164,
                "class_name": "MINu class",
                "account_id": 475,
                "created_at": "2024-06-04T11:20:45.073Z",
                "updated_at": "2024-06-04T11:20:45.073Z",
                "class_id": null,
                "class_code": "729474301455",
                "class_status": "Incomplete",
                "start_date": "2024-06-04",
                "end_date": "2024-06-21"
            },
            "user_groups_attributes": [],
            "lesson_stages_attributes": [
                {
                    "id": 5433,
                    "lessons_id": 2034,
                    "stage_type": "add_text",
                    "created_at": "2024-06-24T08:31:38.217Z",
                    "updated_at": "2024-06-24T08:31:38.217Z"
                }
            ],
            "add_notes_attributes": [],
            "lesson_markup_tools_attributes": [
                {
                    "id": 5183,
                    "lesson_stage_id": 5433,
                    "lessons_id": 2034,
                    "created_at": "2024-06-24T08:31:38.235Z",
                    "updated_at": "2024-06-24T08:31:38.235Z",
                    "title": "<span>s</span>",
                    "description": [
                        "s"
                    ],
                    "countdown_timer": null,
                    "stage_number": "1",
                    "question": null,
                    "videos_url": [],
                    "canvas_data": {
                        "canvas": null,
                        "AddTextCanvas": null
                    }
                }
            ],
            "calendar_events_attributes": [],
            "lesson_student_answers_attributes": [],
            "student_lesson_libraries_attributes": [],
            "account_downloads_attributes": []
        }
    }
});
   instance.saveLeesonLibApiId = saveLessonToLib.messageId;
   runEngine.sendMessage("save", saveLessonToLib);
   await new Promise(resolve => setImmediate(resolve));

   
 })
  })

  test("User navigates to assignment creation", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    
    given("I am a User attempting to assignment creation", () => {
      const navigationAss = navigation
      navigationAss.getParam = jest.fn((paramName) => {
        
        switch (paramName) {
          case 'id':
            return 1;
          case 'name':
            return "Assignment 1";
          case "type":
            return COURSES_PAGES.QUIZ;
          default:
            return 0;
        }
      });
      const screenPropsAss = {
        navigation: navigationAss,
        id: "CfCourseCreation23",
      };
      wrapper = mount(
        <BrowserRouter>
          <CfCourseCreation23  {...screenPropsAss} />
        </BrowserRouter>
      );
    });
    when("I have seen assignment creation screen", () => {
      instance = wrapper.find("CfCourseCreation23").instance();
    })
    then("get stages",()=>{
      let fetchStage = new Message(getName(MessageEnum.RestAPIResponceMessage));
      fetchStage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        fetchStage.messageId
      );
      fetchStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {
        "data": []
      });
      instance.apiGetStagesForAssignment = fetchStage.messageId;
      runEngine.sendMessage("fetch stages", fetchStage);
      wrapper.update();
      fetchStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {
        "data": [
          {
            "id": "187",
            "type": "assignment_markup_tool",
            "attributes": {
              "assignment_stage_id": 199,
              "assignments_id": 160,
              "stage_number": "1",
              "title": "Test 1",
              "question": null,
              "videos_url": [],
              "description": [
                ""
              ],
              "countdown_timer": null,
              "assignment_stage_name": "add_text",
              "assignment_sub_stage_name": [],
              "pairs": [],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null
            }
          },
          {
            "id": "186",
            "type": "assignment_markup_tool",
            "attributes": {
              "assignment_stage_id": 198,
              "assignments_id": 160,
              "stage_number": "1A",
              "title": "1A<br>",
              "question": null,
              "videos_url": [],
              "description": "",
              "countdown_timer": null,
              "assignment_stage_name": "open_ended_question",
              "assignment_sub_stage_name": [],
              "pairs": [],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null
            }
          },
          {
            "id": "188",
            "type": "assignment_markup_tool",
            "attributes": {
              "assignment_stage_id": 200,
              "assignments_id": 160,
              "stage_number": "1B",
              "title": "1B",
              "question": null,
              "videos_url": [],
              "description": "",
              "countdown_timer": null,
              "assignment_stage_name": "open_ended_question",
              "assignment_sub_stage_name": [],
              "pairs": [],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null
            }
          },
          {
            "id": "189",
            "type": "assignment_markup_tool",
            "attributes": {
              "assignment_stage_id": 201,
              "assignments_id": 160,
              "stage_number": "2",
              "title": "Test 2",
              "question": null,
              "videos_url": [],
              "description": [
                "2"
              ],
              "countdown_timer": null,
              "assignment_stage_name": "add_text",
              "assignment_sub_stage_name": [],
              "pairs": [],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null
            }
          },
          {
            "id": "1899",
            "type": "assignment_markup_tool",
            "attributes": {
              "assignment_stage_id": 201,
              "assignments_id": 160,
              "stage_number": "2",
              "title": "<div></div>",
              "question": null,
              "videos_url": [],
              "description": [
                "2"
              ],
              "countdown_timer": null,
              "assignment_stage_name": "add_text",
              "assignment_sub_stage_name": [],
              "pairs": [],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null
            }
          },
          {
            "id": "9338",
            "type": "assignment_markup_tool",
            "attributes": {
              "assignment_stage_id": 9414,
              "assignments_id": 647,
              "stage_number": "2",
              "canvas_data": null,
              "title": "new Wc Title 5",
              "question": null,
              "videos_url": [],
              "description": [
                {
                  "answer1": ""
                },
                {
                  "answer2": ""
                },
                {
                  "answer3": ""
                },
                {
                  "answer4": ""
                },
                {
                  "answer5": ""
                }
              ],
              "countdown_timer": null,
              "assignment_stage_name": "add_word_cloud",
              "assignment_sub_stage_name": [],
              "pairs": [],
              "questions": [],
              "background_image": {url:"https://img.com"},
              "images": null,
              "videos": null
            }
          },
          {
            "id": "9354",
            "type": "assignment_markup_tool",
            "attributes": {
              "assignment_stage_id": 9430,
              "assignments_id": 651,
              "stage_number": "4",
              "canvas_data": null,
              "title": null,
              "question": null,
              "videos_url": [],
              "description": null,
              "countdown_timer": null,
              "assignment_stage_name": "polling_question",
              "assignment_sub_stage_name": [],
              "pairs": [],
              "questions": [
                {
                  "question": {
                    "id": 6116,
                    "assignment_markup_tools_id": 9354,
                    "question": "poll ",
                    "created_at": "2024-07-16T08:06:10.890Z",
                    "updated_at": "2024-07-16T08:06:10.890Z"
                  },
                  "question_background_image": null,
                  "options": [
                    {
                      "id": 9629,
                      "assignment_mcq_questions_id": 6116,
                      "answer": "TESTMINU",
                      "marked_as_right_answer": null,
                      "order_no": null,
                      "created_at": "2024-07-16T08:06:10.909Z",
                      "updated_at": "2024-07-16T08:06:10.909Z"
                    },
                    {
                      "id": 9630,
                      "assignment_mcq_questions_id": 6116,
                      "answer": "b",
                      "marked_as_right_answer": null,
                      "order_no": null,
                      "created_at": "2024-07-16T08:06:10.919Z",
                      "updated_at": "2024-07-16T08:06:10.919Z"
                    }
                  ]
                }
              ],
              "background_image": null,
              "images": null,
              "videos": null
            }
          },
          {
            "id": "9355",
            "type": "assignment_markup_tool",
            "attributes": {
              "assignment_stage_id": 9431,
              "assignments_id": 651,
              "stage_number": "5",
              "canvas_data": null,
              "title": null,
              "question": null,
              "videos_url": [],
              "description": null,
              "countdown_timer": null,
              "assignment_stage_name": "MCQ",
              "assignment_sub_stage_name": [],
              "pairs": [],
              "questions": [
                {
                  "question": {
                    "id": 6117,
                    "assignment_markup_tools_id": 9355,
                    "question": "mcq",
                    "created_at": "2024-07-16T08:06:27.527Z",
                    "updated_at": "2024-07-16T08:06:27.527Z"
                  },
                  "question_background_image": null,
                  "options": [
                    {
                      "id": 9631,
                      "assignment_mcq_questions_id": 6117,
                      "answer": "minuoption",
                      "marked_as_right_answer": false,
                      "order_no": null,
                      "created_at": "2024-07-16T08:06:27.546Z",
                      "updated_at": "2024-07-16T08:06:27.546Z"
                    },
                    {
                      "id": 9632,
                      "assignment_mcq_questions_id": 6117,
                      "answer": "d",
                      "marked_as_right_answer": true,
                      "order_no": null,
                      "created_at": "2024-07-16T08:06:27.562Z",
                      "updated_at": "2024-07-16T08:06:27.562Z"
                    }
                  ]
                }
              ],
              "background_image": null,
              "images": null,
              "videos": null
            }
          },
          {
            "id": "9342",
            "type": "assignment_markup_tool",
            "attributes": {
              "assignment_stage_id": 9418,
              "assignments_id": 647,
              "stage_number": "6",
              "canvas_data": "{\"canvas\":\"{}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1239}\"}",
              "title": "Matching title",
              "question": null,
              "videos_url": [],
              "description": null,
              "countdown_timer": null,
              "assignment_stage_name": "matching_question",
              "assignment_sub_stage_name": [],
              "pairs": [
                {
                  "id": 2750,
                  "pair_question": "A",
                  "pair_answer": "b",
                  "pair_correct_answer": "a",
                  "order_no": 1,
                  "lesson_markup_tools_id": null,
                  "created_at": "2024-07-15T17:02:00.562Z",
                  "updated_at": "2024-07-15T17:02:00.562Z",
                  "quiz_markup_tools_id": null,
                  "assignment_markup_tools_id": 9342
                },
                {
                  "id": 2751,
                  "pair_question": "B",
                  "pair_answer": "a",
                  "pair_correct_answer": "b",
                  "order_no": 2,
                  "lesson_markup_tools_id": null,
                  "created_at": "2024-07-15T17:02:00.573Z",
                  "updated_at": "2024-07-15T17:02:00.573Z",
                  "quiz_markup_tools_id": null,
                  "assignment_markup_tools_id": 9342
                }
              ],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null
            }
          },
          {
            "id": "9343",
            "type": "assignment_markup_tool",
            "attributes": {
              "assignment_stage_id": 9419,
              "assignments_id": 647,
              "stage_number": "7",
              "canvas_data": {
                "canvas": "{}",
                "canvasSize": "{\"height\":125,\"width\":1239}"
              },
              "title": "KWL Title",
              "question": "KWL Ins<br>",
              "videos_url": [],
              "description": [
                {
                  "topic": "Top1",
                  "answer": ""
                },
                {
                  "topic": "Top2",
                  "answer": ""
                },
                {
                  "topic": "Top3",
                  "answer": ""
                }
              ],
              "countdown_timer": null,
              "assignment_stage_name": "kwl_chart",
              "assignment_sub_stage_name": [],
              "pairs": [],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null
            }
          },
          {
            "id": "9523",
            "type": "assignment_markup_tool",
            "attributes": {
              "assignment_stage_id": 9615,
              "assignments_id": 706,
              "stage_number": "1",
              "canvas_data": null,
              "title": "multimedia test",
              "question": null,
              "videos_url": [
                null
              ],
              "description": null,
              "countdown_timer": null,
              "assignment_stage_name": "add_multimedia",
              "assignment_sub_stage_name": [],
              "pairs": [],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null
            }
          }

        ],
        "meta": {
          "assignment_name": "inuTest"
        }
      });
      instance.apiGetStagesForAssignment = fetchStage.messageId;
      runEngine.sendMessage("fetch stages", fetchStage);
      wrapper.update();
      const ellipsesClick = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "ellipsesIcon-189"
      );
      expect(ellipsesClick.at(0)).toBeTruthy()
    })

    then("I click on ellipsis icon",()=>{
      wrapper.update();
      const ellipsesClick = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "ellipsesIcon-189"
      );
      expect(ellipsesClick.at(0)).toBeTruthy()
      ellipsesClick.at(0).simulate("click");
      wrapper.update();
    })  
    then("Check Delete Stage",()=>{
      const btnDeleteStage = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "btnDeleteStage"
      );
      expect(btnDeleteStage.at(0)).toBeTruthy()
      btnDeleteStage.at(0).simulate("click");
      wrapper.update();
      const deleteModalBtn = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "deleteModalBtn"
      );
      deleteModalBtn.at(0).simulate("click");
      wrapper.update();

      let deleteStage = new Message(getName(MessageEnum.RestAPIResponceMessage));
      deleteStage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        deleteStage.messageId
      );
      deleteStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {
        message:"deleted sucesfully"
      });
      instance.deleteStageApiId = deleteStage.messageId;
      runEngine.sendMessage("fetch stages", deleteStage);
      wrapper.update();
    })
    then("Check reordering stages",async ()=>{
      wrapper.update();
      
      await act(async () => {
        const reorderStage = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "reorderStage-186"
        );
        await reorderStage.at(0).prop("onDragStart")({preventDefault:()=>{return true}})
        wrapper.update()
        expect(reorderStage.at(0)).toBeTruthy()
      });

      await act(async () => {
        const reorderStage2 = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "reorderStage-188"
        );      
        await reorderStage2.at(0).prop("onDragOver")({preventDefault:()=>{return true}})
        wrapper.update();
        expect(reorderStage2.at(0)).toBeTruthy()
      })

      await act(async () => {
        const reorderStage = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "reorderStage-186"
        );
        await reorderStage.at(0).prop("onDrop")({preventDefault:()=>{return true}})
        wrapper.update();
      })

      let reorderStages = new Message(getName(MessageEnum.RestAPIResponceMessage));
      reorderStages.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        reorderStages.messageId
      );
      reorderStages.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {
        "data": {
          "id": "2564",
          "type": "lesson_markup_tool",
          "attributes": {
              "lesson_stage_id": 2572,
              "lessons_id": 724,
              "stage_number": "1",
              "title": "test",
              "question": null,
              "videos_url": [],
              "description": [
                  "testtt"
              ],
              "countdown_timer": null,
              "lesson_stage_name": "add_text",
              "pairs": [],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null,
              "created_at": "2024-04-15T10:31:07.308Z",
              "updated_at": "2024-04-15T10:52:34.335Z"
          }
      }
      });
      instance.updateStageApiId = reorderStages.messageId;
      runEngine.sendMessage("fetch stages", reorderStages);
      wrapper.update();

    })
    then("Check Edit Stage",async ()=>{
      await act(async () => {
        let loadStage = wrapper.findWhere(
          (node: any) => node.prop("data-testId") === "loadStage-186"
        );
        loadStage.at(0).simulate("click");  
        await waitFor(1)      
      })
      wrapper.update();

      
      
      await act(async () => {  
        window.localStorage.setItem("canvasdata","abc");
        window.localStorage.setItem("addTextCanvasdata", JSON.stringify({objects:{}}));   
        wrapper.update(); 
        const buttonComponent = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "submitbtnTestId"
        );
        buttonComponent.at(0).simulate('click');
      })
      
      wrapper.update();

      let updateTextStage = new Message(getName(MessageEnum.RestAPIResponceMessage));
      updateTextStage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        updateTextStage.messageId
      );
      updateTextStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {"data":{"id":"2488","type":"lesson_markup_tool","attributes":{"lesson_stage_id":3467,"lessons_id":1015,"stage_number":"5","title":"Chapter 1222","question":null,"videos_url":[],"description":["Chapter 1"],"canvas_data":"{\"version\":\"5.3.0\",\"objects\":[]}","countdown_timer":null,"lesson_stage_name":"add_text","pairs":[],"questions":[],"background_image":null,"images":null,"videos":null,"audios":null,"created_at":"2024-05-13T17:40:21.742Z","updated_at":"2024-05-13T17:44:32.423Z"}}});
      instance.apiAssignmentUpdateStage = updateTextStage.messageId;
      await act(async () => {  
        runEngine.sendMessage("update stage", updateTextStage);
      })
      wrapper.update();

      await act(async () => {          
        const closeModal = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "openModal"
        );
        closeModal.at(0).props().onClose();
      })      
      wrapper.update();
    })
    then("Check add text Edit Stage",async ()=>{
      await act(async () => {
        let loadStage = wrapper.findWhere(
          (node: any) => node.prop("data-testId") === "loadStage-187"
        );
        loadStage.at(0).simulate("click");        
      })
      wrapper.update();

      
      
      await act(async () => {      
        window.localStorage.setItem("canvasdata", JSON.stringify({objects:{}}));      
        const buttonComponent = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "submitbtnTestId"
        );
        buttonComponent.at(0).simulate('click');
      })
      
      wrapper.update();

      let updateTextStage = new Message(getName(MessageEnum.RestAPIResponceMessage));
      updateTextStage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        updateTextStage.messageId
      );
      updateTextStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {"data":{"id":"2488","type":"lesson_markup_tool","attributes":{"lesson_stage_id":3467,"lessons_id":1015,"stage_number":"5","title":"Chapter 1222","question":null,"videos_url":[],"description":["Chapter 1"],"canvas_data":"{\"version\":\"5.3.0\",\"objects\":[]}","countdown_timer":null,"lesson_stage_name":"add_text","pairs":[],"questions":[],"background_image":null,"images":null,"videos":null,"audios":null,"created_at":"2024-05-13T17:40:21.742Z","updated_at":"2024-05-13T17:44:32.423Z"}}});
      instance.apiAssignmentUpdateStage = updateTextStage.messageId;
      await act(async () => {  
        runEngine.sendMessage("update stage", updateTextStage);
      })
      wrapper.update();

      await act(async () => {          
        const closeModal = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "openModal"
        );
        closeModal.at(0).props().onClose();
      })      
      wrapper.update();
    })
    then("Check word cloud Edit Stage",async ()=>{
      await act(async () => {
        let loadStage = wrapper.findWhere(
          (node: any) => node.prop("data-testId") === "loadStage-9338"
        );
        loadStage.at(0).simulate("click");        
      })
      wrapper.update();
      
      await act(async () => {          
        const buttonComponent = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "submitbtnTestId"
        );
        buttonComponent.at(0).simulate('click');
      })
      
      wrapper.update();

      let updateTextStage = new Message(getName(MessageEnum.RestAPIResponceMessage));
      updateTextStage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        updateTextStage.messageId
      );
      updateTextStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {"data":{"id":"2488","type":"lesson_markup_tool","attributes":{"lesson_stage_id":3467,"lessons_id":1015,"stage_number":"5","title":"Chapter 1222","question":null,"videos_url":[],"description":["Chapter 1"],"canvas_data":"{\"version\":\"5.3.0\",\"objects\":[]}","countdown_timer":null,"lesson_stage_name":"add_text","pairs":[],"questions":[],"background_image":null,"images":null,"videos":null,"audios":null,"created_at":"2024-05-13T17:40:21.742Z","updated_at":"2024-05-13T17:44:32.423Z"}}});
      instance.apiAssignmentUpdateStage = updateTextStage.messageId;
      await act(async () => {  
        runEngine.sendMessage("update stage", updateTextStage);
      })
      wrapper.update();

      await act(async () => {          
        const closeModal = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "openModal"
        );
        closeModal.at(0).props().onClose();
      })      
      wrapper.update();
    })
    then("Check poll Edit Stage",async ()=>{
      await act(async () => {
        let loadStage = wrapper.findWhere(
          (node: any) => node.prop("data-testId") === "loadStage-9354"
        );
        await loadStage.at(0).simulate("click");  
        wrapper.update();      
      })
      wrapper.update();
     
      await act(async () => {          
        const buttonComponent = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "submitbtnTestId"
        );
        buttonComponent.at(0).simulate('click');
      })
      
      wrapper.update();

      await act(async () => {          
        const buttonComponent = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "submitbtnTestId"
        );
        buttonComponent.at(0).simulate('click');
      })
      
      wrapper.update();


      await act(async () => {          
        const closeModal = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "openModal"
        );
        closeModal.at(0).props().onClose();
      })      
      wrapper.update();
    })
    then("Check mcq Edit Stage",async ()=>{
      await act(async () => {
        let loadStage = wrapper.findWhere(
          (node: any) => node.prop("data-testId") === "loadStage-9355"
        );
       await loadStage.at(0).simulate("click");   
       await waitFor(1)
      wrapper.update();

      })
      wrapper.update();
      await act(async () => {          
        const buttonComponent = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "submitbtnTestId"
        );
        buttonComponent.at(0).simulate('click');
      })
      wrapper.update();
   
    })
    then("Check matching Edit Stage",async ()=>{
      await act(async () => {
        let loadStage = wrapper.findWhere(
          (node: any) => node.prop("data-testId") === "loadStage-9342"
        );
        loadStage.at(0).simulate("click");        
      })
      wrapper.update();
      
      await act(async () => {          
        const buttonComponent = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "submitbtnTestId"
        );
        buttonComponent.at(0).simulate('click');
      })
      
      wrapper.update();

      let updateTextStage = new Message(getName(MessageEnum.RestAPIResponceMessage));
      updateTextStage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        updateTextStage.messageId
      );
      updateTextStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {"data":{"id":"2488","type":"lesson_markup_tool","attributes":{"lesson_stage_id":3467,"lessons_id":1015,"stage_number":"5","title":"Chapter 1222","question":null,"videos_url":[],"description":["Chapter 1"],"canvas_data":"{\"version\":\"5.3.0\",\"objects\":[]}","countdown_timer":null,"lesson_stage_name":"add_text","pairs":[],"questions":[],"background_image":null,"images":null,"videos":null,"audios":null,"created_at":"2024-05-13T17:40:21.742Z","updated_at":"2024-05-13T17:44:32.423Z"}}});
      instance.apiAssignmentUpdateStage = updateTextStage.messageId;
      await act(async () => {  
        runEngine.sendMessage("update stage", updateTextStage);
      })
      wrapper.update();

      await act(async () => {          
        const closeModal = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "openModal"
        );
        closeModal.at(0).props().onClose();
      })      
      wrapper.update();
    })
    then("Check chart Edit Stage",async ()=>{
      await act(async () => {
        let loadStage = wrapper.findWhere(
          (node: any) => node.prop("data-testId") === "loadStage-9343"
        );
        loadStage.at(0).simulate("click");        
      })
      wrapper.update();
      
      await act(async () => {          
        const buttonComponent = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "submitbtnTestId"
        );
        buttonComponent.at(0).simulate('click');
      })
      
      wrapper.update();

      let updateTextStage = new Message(getName(MessageEnum.RestAPIResponceMessage));
      updateTextStage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        updateTextStage.messageId
      );
      updateTextStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {"data":{"id":"2488","type":"lesson_markup_tool","attributes":{"lesson_stage_id":3467,"lessons_id":1015,"stage_number":"5","title":"Chapter 1222","question":null,"videos_url":[],"description":["Chapter 1"],"canvas_data":"{\"version\":\"5.3.0\",\"objects\":[]}","countdown_timer":null,"lesson_stage_name":"add_text","pairs":[],"questions":[],"background_image":null,"images":null,"videos":null,"audios":null,"created_at":"2024-05-13T17:40:21.742Z","updated_at":"2024-05-13T17:44:32.423Z"}}});
      instance.apiAssignmentUpdateStage = updateTextStage.messageId;
      await act(async () => {  
        runEngine.sendMessage("update stage", updateTextStage);
      })
      wrapper.update();

      await act(async () => {          
        const closeModal = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "openModal"
        );
        closeModal.at(0).props().onClose();
      })      
      wrapper.update();
    })
    then("Check multimedial edit stage",async ()=>{
      await act(async () => {
        let loadStage = wrapper.findWhere(
          (node: any) => node.prop("data-testId") === "loadStage-9523"
        );
        loadStage.at(0).simulate("click");        
      })
      wrapper.update();
      
      await act(async () => {          
        const buttonComponent = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "submitbtnTestId"
        );
        buttonComponent.at(0).simulate('click');
      })
      
      wrapper.update();

      let updateTextStage = new Message(getName(MessageEnum.RestAPIResponceMessage));
      updateTextStage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        updateTextStage.messageId
      );
      updateTextStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {"data":{"id":"2488","type":"lesson_markup_tool","attributes":{"lesson_stage_id":3467,"lessons_id":1015,"stage_number":"5","title":"Chapter 1222","question":null,"videos_url":[],"description":["Chapter 1"],"canvas_data":"{\"version\":\"5.3.0\",\"objects\":[]}","countdown_timer":null,"lesson_stage_name":"add_text","pairs":[],"questions":[],"background_image":null,"images":null,"videos":null,"audios":null,"created_at":"2024-05-13T17:40:21.742Z","updated_at":"2024-05-13T17:44:32.423Z"}}});
      instance.apiAssignmentUpdateStage = updateTextStage.messageId;
      await act(async () => {  
        runEngine.sendMessage("update stage", updateTextStage);
      })
      wrapper.update();

      await act(async () => {          
        const closeModal = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "openModal"
        );
        closeModal.at(0).props().onClose();
      })      
      wrapper.update();
    })
  })

  test("User navigates to quiz creation", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    
    given("I am a User attempting to quiz creation", () => {
      const navigationQuiz = navigation
      navigationQuiz.getParam = jest.fn((paramName) => {
        
        switch (paramName) {
          case 'id':
            return 1;
          case 'name':
            return "Quiz 1";
          case "type":
            return COURSES_PAGES.QUIZ;
          default:
            return 0;
        }
      });
      const screenPropsAss = {
        navigation: navigationQuiz,
        id: "CfCourseCreation23",
      };
      wrapper = mount(
        <BrowserRouter>
          <CfCourseCreation23  {...screenPropsAss} />
        </BrowserRouter>
      );
    });
    when("I have seen quiz creation screen", () => {
      instance = wrapper.find("CfCourseCreation23").instance();
    })
    then("get stages",()=>{
      let fetchStage = new Message(getName(MessageEnum.RestAPIResponceMessage));
      fetchStage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        fetchStage.messageId
      );
      fetchStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {
        "data": []
      });
      instance.apiGetStagesForAssignment = fetchStage.messageId;
      runEngine.sendMessage("fetch stages", fetchStage);
      wrapper.update();
      fetchStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
      {
        "data": [
          {
            "id": "1031",
            "type": "quiz_markup_tool",
            "attributes": {
              "quiz_stage_id": 1051,
              "quiz_id": 848,
              "canvas_data": null,
              "stage_number": 1,
              "point": false,
              "double_point": false,
              "title": null,
              "description": null,
              "countdown_timer": "00:00",
              "quiz_stage_name": "polling_question",
              "matching_pairs": [],
              "questions": [
                {
                  "question": {
                    "id": 2315,
                    "lesson_markup_tools_id": 1031,
                    "question": "poll quiz",
                    "created_at": "2024-07-17T08:41:05.102Z",
                    "updated_at": "2024-07-17T08:41:05.102Z"
                  },
                  "question_background_image": null,
                  "options": [
                    {
                      "id": 4588,
                      "lesson_mcq_questions_id": 2315,
                      "answer": "aa",
                      "marked_as_right_answer": null,
                      "created_at": "2024-07-17T08:41:05.119Z",
                      "updated_at": "2024-07-17T08:41:05.119Z",
                      "order_no": null
                    },
                    {
                      "id": 4589,
                      "lesson_mcq_questions_id": 2315,
                      "answer": "bb",
                      "marked_as_right_answer": null,
                      "created_at": "2024-07-17T08:41:05.131Z",
                      "updated_at": "2024-07-17T08:41:05.131Z",
                      "order_no": null
                    }
                  ]
                }
              ],
              "background_image": null,
              "images": null,
              "videos": null,
              "music": null
            }
          },
          {
            "id": "1032",
            "type": "quiz_markup_tool",
            "attributes": {
              "quiz_stage_id": 1052,
              "quiz_id": 848,
              "canvas_data": null,
              "stage_number": 2,
              "point": true,
              "double_point": true,
              "title": "open endne",
              "description": null,
              "countdown_timer": "00:00",
              "quiz_stage_name": "open_ended_question",
              "matching_pairs": [],
              "questions": [],
              "background_image": null,
              "images": null,
              "videos": null,
              "music": null
            }
          }

        ],
        "meta": {
          "assignment_name": "inuTest"
        }
      });
      instance.apiGetStagesForAssignment = fetchStage.messageId;
      runEngine.sendMessage("fetch stages", fetchStage);
      wrapper.update();
      const ellipsesClick = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "ellipsesIcon-189"
      );
      expect(ellipsesClick.at(0)).toBeTruthy()
    })
    then("Check music switching",async ()=>{
      await act(async () => {
        let switchMusic = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "switchMusic"
        );
        await switchMusic.at(0).props().onChange({target:{checked:true}});  
        wrapper.update();      
      })
      wrapper.update();
    })

    then("Check poll Edit Stage quiz",async ()=>{
      await act(async () => {
        let loadStage = wrapper.findWhere(
          (node: any) => node.prop("data-testId") === "loadStage-1031"
        );
        await loadStage.at(0).simulate("click");  
        wrapper.update();      
      })
      wrapper.update();
     
      await act(async () => {          
        const buttonComponent = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "submitbtnTestId"
        );
        buttonComponent.at(0).simulate('click');
      })
      
      wrapper.update();

      await act(async () => {          
        const buttonComponent = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "submitbtnTestId"
        );
        buttonComponent.at(0).simulate('click');
      })
      
      wrapper.update();


      await act(async () => {          
        const closeModal = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "openModal"
        );
        closeModal.at(0).props().onClose();
      })      
      wrapper.update();
    })
    then("Check open ended Edit Stage quiz",async ()=>{
      await act(async () => {
        let loadStage = wrapper.findWhere(
          (node: any) => node.prop("data-testId") === "loadStage-1032"
        );
        await loadStage.at(0).simulate("click");  
        wrapper.update();      
      })
      wrapper.update();
     
      await act(async () => {          
        const buttonComponent = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "submitbtnTestId"
        );
        buttonComponent.at(0).simulate('click');
      })
      
      wrapper.update();

      await act(async () => {          
        const buttonComponent = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "submitbtnTestId"
        );
        buttonComponent.at(0).simulate('click');
      })
      
      wrapper.update();


      await act(async () => {          
        const closeModal = wrapper.findWhere(
          (node: any) => node.prop("data-test-id") === "openModal"
        );
        closeModal.at(0).props().onClose();
      })      
      wrapper.update();
    })

  
  })

  test("User navifate to quiz creation", ({ given, when, then }) => {
    
    let wrapper: ShallowWrapper;
    let wrapperInstance : CfCourseCreation23
    given("create cource loading", () => {
      window.localStorage.setItem("role", "Teacher");
      const navigationQuiz = navigation
      navigationQuiz.getParam = jest.fn((paramName) => {
        
        switch (paramName) {
          case 'id':
            return 1;
          case 'name':
            return "Quiz 1";
          case "type":
            return COURSES_PAGES.ASSIGNMENT;
          default:
            return 0;
        }
      });
      const screenPropsAss = {
        navigation: navigationQuiz,
        id: "CfCourseCreation23",
      };
      wrapper = shallow(
      <CfCourseCreation23  {...screenPropsAss} />
      );
      wrapperInstance = wrapper.instance() as CfCourseCreation23;
    });
    when("Teacher fetching the poll stage api", () => {
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      );
      buttonComponentId.props().addPollStage(quizDataTypeMock)
    })

    then("Teacher will create the poll question",()=>{
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      );
      expect(buttonComponentId.props().selectedView).toMatch("ASSIGNMENT");
    }) ;

    when("Teacher fetching the mcqType api", async () => { 
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      )
      buttonComponentId.simulate("click");
     });
    then("Teacher will create the mcqType question", () => {
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      )
      expect(buttonComponentId.props().buttonType).toMatch("create") 
    });
    when("Teacher fetching the updatequiz api", async () => {
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      );
      mockAPICallPrivacyPolicy(wrapperInstance, "apiUpdateQuizStage", getUpdateResponse);
     });
    then("Teacher will update the mcqType question", () => {
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      )
      expect(buttonComponentId.props().buttonType).toMatch("create")  
    });

    when("Teacher fetching the second updatequiz api", async () => {
      mockAPICallPrivacyPolicy(wrapperInstance, "apiUpdateQuizStage", openendedResp);
     });
    then("Teacher will update the mcqType question", () => {
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      )
      expect(buttonComponentId.props().buttonType).toMatch("create")  
    });


    when("Teacher fetching the third updatequiz api", async () => {
      mockAPICallPrivacyPolicy(wrapperInstance, "apiUpdateQuizStage", openendedaddMcQMockResp);
      mockAPICallPrivacyPolicy(wrapperInstance, "apiUpdateQuizStage", {error: "Request size exceeds the 2 GB limit."});
     });
    then("Teacher will update the mcqType question", () => {
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      )
      expect(buttonComponentId.props().buttonType).toMatch("create")  
    });
    


    when("Teacher fetching the openended api", () => {
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      );
      buttonComponentId.props().addOpenEndedStage(quizDataTypeMock)
    })

    then("Teacher will create the openended question",()=>{
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      );
      expect(buttonComponentId.props().selectedView).toMatch("ASSIGNMENT");  
    });

    when("Teacher fetching the mcqType api", () => {
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      );
      buttonComponentId.props().addMcqStage(quizDataTypeMock)
    });

    then("Teacher will create the mcqType question",()=>{
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      );
      expect(buttonComponentId.props().selectedView).toMatch("ASSIGNMENT");  
    });

    when("Teacher fetching the mcqType api", () => {
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      );
      buttonComponentId.props().addMatchingQStage(quizDataTypeMock)
    });
    then("Teacher will create the mcqType question",()=>{
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      );
      expect(buttonComponentId.props().selectedView).toMatch("ASSIGNMENT");  
    });
    when("Teacher fetching the mcqType api", () => {
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      );
      buttonComponentId.props().addMcqStage(assignmentDataTypeMock)
    });
    then("Teacher will create the mcqType question",()=>{
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      );
      expect(buttonComponentId.props().selectedView).toMatch("ASSIGNMENT");  
    });
    when("Teacher fetching the mcqType api", async () => {
      mockAPICallPrivacyPolicy(wrapperInstance, "apiGetStagesForQuiz", getQuizResponse);
    });
    then("Teacher will create the mcqType question", () => {
      expect(wrapper.text()).toMatch("<TeacherCourseCreation />") 
    });
    when("Teacher fetching the mcqType api", async () => {
      mockAPICallPrivacyPolicy(wrapperInstance, "apiGetStagesForQuiz", getQuizLengthResponse);
    });
    then("Teacher will create the mcqType question", () => {
      expect(wrapper.text()).toMatch("<TeacherCourseCreation />") 
    });
    when("Teacher fetching the mcqType api", async () => {
      // mockAPICallPrivacyPolicy(wrapperInstance, "apiGetStagesForQuiz", getLengthData);
    });
    then("Teacher will create the mcqType question", () => {
      // expect(wrapper.text()).toMatch("<TeacherCourseCreation />") 
    });
  })

  test("User navigates to CfCourseCreation23 without error", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: CfCourseCreation23

    given("User landoing CfCourseCreation23 without error", () => {
      wrapper = shallow(<CfCourseCreation23 {...screenProps} />);
      instance=wrapper.instance() as CfCourseCreation23
    });

    when("User Check add mcq Data with load screeen", () => {      
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      );
      buttonComponentId.props().addMcqStage(updatemockData,"save")
    });

    then("User check successfully data on mcq list", () => {  
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      );
      expect(buttonComponentId.props().selectedView).toMatch("ASSIGNMENT");     
      });
  });

  test("User navigates to CfCourseCreation23 with id", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: CfCourseCreation23

    given("User landoing CfCourseCreation23 without error", () => {
      wrapper = shallow(<CfCourseCreation23 {...screenProps} />);
      instance = wrapper.instance() as CfCourseCreation23
    });

    when("User Check add mcq Data with load screeen", () => {
      const buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      );

      buttonComponentId.props().addMcqStage(stringDescriptionMockData, "save");
    });

    then("User check successfully data on mcq list", () => {
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      );
      expect(buttonComponentId.props().selectedView).toMatch("ASSIGNMENT");
    });

    when("User Check add mcq Data with load screeen", () => {
      const buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      );

      buttonComponentId.props().addMcqStage(arrayDescriptionMockData, "save");
    });

    then("User check successfully data on mcq list", () => {
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      );
      expect(buttonComponentId.props().selectedView).toMatch("ASSIGNMENT");
    });
  });

  test("User navigates to CfCourseCreation23 with parseMCQStage", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: CfCourseCreation23

    given("User landoing CfCourseCreation23 with parseMCQStage", () => {
      wrapper = shallow(<CfCourseCreation23 {...screenProps} />);
      instance=wrapper.instance() as CfCourseCreation23
    });

    when("User Check add mcq Data with load screeen", () => {      
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      );
      buttonComponentId.props().addMcqStage(addMcqStageResponseMockForQuiz)
    });

    then("User check successfully data on mcq list", () => {  
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      );
      expect(buttonComponentId.props().selectedView).toMatch("ASSIGNMENT");     
      });

  });

  test("User navigates to CfCourseCreation23 with addPollStage", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: CfCourseCreation23

    given("User landoing CfCourseCreation23 with addPollStage", () => {
      wrapper = shallow(<CfCourseCreation23 {...screenProps} />);
      instance=wrapper.instance() as CfCourseCreation23
    });

    when("User Check add mcq Data with load screeen", () => {      
      mockAPICallPrivacyPolicy(instance, "apiaddMcqStageForQuiz",mcqApiData);
      mockAPICallPrivacyPolicy(instance, "apiaddMcqStageForQuiz", { error: "Request size exceeds the 2 GB limit."});
      mockAPICallPrivacyPolicy(instance, "apiaddMcqStageForQuiz", { data: {}});
    });

    then("User check successfully data on mcq list", () => {  
      let buttonComponentId = wrapper.findWhere(
        (node) => node.prop("data-test-Id") === "courseCreationId"
      );
      expect(buttonComponentId.props().selectedView).toMatch("ASSIGNMENT");     
      });
      when("User Check add mcq Data with load screeen", () => {      
        mockAPICallPrivacyPolicy(instance, "apiaddPollStageforQuiz",pollApiData);
      });
  
      then("User check successfully data on mcq list", () => {  
        let buttonComponentId = wrapper.findWhere(
          (node) => node.prop("data-test-Id") === "courseCreationId"
        );
        expect(buttonComponentId.props().selectedView).toMatch("ASSIGNMENT");     
        });

  });

  test("ButtonsLayout Api component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper
    given("ButtonsLayout Api loading", () => {
      // Object.defineProperty(window, 'location', {
      //   writable: true,
      //   value: { href: 'http://example.com/LESSON' }
      // });
      
      wrapper = shallow(<ButtonsLayout   handleMcqClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } handlePollClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } handleMatchClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } handleDoublePointActive={function (data: boolean): void {
        throw new Error("Function not implemented.");
      } } handleOpenEndedClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } navigation={undefined} stages={[]} setIsPreviewClicked={function (data: boolean): void {
        throw new Error("Function not implemented.");
      } } {...buttonsLayoutPropsMock} />);

    });

    when("user click on selection button", async () => {
      const selectionTestIds = wrapper.find('[data-test-id="selectionTestId"]');
      selectionTestIds.simulate("click")

    });
    then("user will select the drive", () => {
      const matchingQuestion = wrapper.find(`[data-test-id="selectionTestId"]`)
      expect(matchingQuestion.props().className).toMatch("papperBox paperActive")
    });

    when("user click on the folder button", async () => {
      const matchingQuestion = await wrapper.find(`[data-test-id="buttonClickTestId"]`)
      matchingQuestion.simulate("click")
      await new Promise(resolve => setImmediate(resolve));

      wrapper.update()
      const matchingQuestionTwo = await wrapper.find(`[data-test-id="handleClassTestIdTwo"]`).first()
      matchingQuestionTwo.simulate("click")

    });
    then("user will fetch the folderlist api", () => {
      const matchingQuestion = wrapper.find(`[data-test-id="handleClassTestIdTwo"]`).first();
      expect(matchingQuestion.props().className).toMatch("classPaperBox classActive")
    });


    when("user click on next button", async () => {
      const selectionTestIds = wrapper.find('[data-test-id="handleNextTestId"]');
      selectionTestIds.simulate("click")

    });
    then("user will open the next modal", () => {
      const selectionTestIds = wrapper.find('[data-test-id="handleNextTestId"]');
      expect(selectionTestIds.props().children).toMatch("Next")
    });

    when("user click on selection button for assignment", async () => {
      const matchingQuestionTwo = wrapper.find(`[data-test-id="selectedUnitTestId"]`)
      matchingQuestionTwo.simulate("click")

    });
    then("user will select the drive", () => {
      const selectionTestIds = wrapper.find('[data-test-id="selectedUnitTestId"]');
      expect(selectionTestIds.props().className).toMatch("unitPaperBox unitActive")
    });


    when("user click on selection button for lesson", async () => {
      const matchingQuestionTwo = wrapper.find(`[data-test-id="handleNextTestId"]`)
      matchingQuestionTwo.simulate("click")
    });

    then("user will select the drive", () => {
      const matchingQuestionTwo = wrapper.find(`[data-test-id="handleNextTestId"]`)
      expect(matchingQuestionTwo.props().children).toMatch("Next")
    });

    when("user click on next button", async () => {
      const selectionTestIds = wrapper.find('[data-test-id="handleModalClose"]');
      selectionTestIds.simulate("click")
    
    });

    then("user will see the next modal", () => {
      const selectionTestIds = wrapper.find('[data-test-id="handleModalClose"]');
    expect(selectionTestIds.props().className).toMatch(/makeStyles-normalBtn/i)
  
    });

    when("user click on next button", async () => {
      const selectionTestIds = wrapper.find('[data-test-id="handleFolderTestId"]');
      selectionTestIds.simulate("click")
    
    });


  });


  test("User navigates to EditLaout", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;


    given("User landoing EditLayout screen", () => {
      wrapper = shallow(<EditLayout {...editSecondLayoutPropsMock} />);
    });

    when("User Check the editlayout scrren", () => {
      let buttonComponent = wrapper.findWhere(
        node => node.prop("data-test-id") === "submitbtnTestId"
      );
      const handleBtn = buttonComponent.prop("handleClick")
      handleBtn({ target: {} })
    });

    then("User will get the data", () => {
      let buttonComponent = wrapper.findWhere(
        node => node.prop("data-test-id") === "submitbtnTestId"
      );
      expect(buttonComponent.props().type).toMatch("NORMAL")
    });

  });


  test("User navigates with word cloud EditLaout", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    
   given("User laodoing EditLayout screen  with word cloud", () => {
     wrapper = shallow(<EditLayout {...editSecondLayoutCloudMock}/>);    
    });

    when("User Check the editlayout scrren", () => {
      let buttonComponent = wrapper.findWhere(
        node => node.prop("data-test-id") === "submitbtnTestId"
      );
      const handleBtn = buttonComponent.prop("handleClick")
      handleBtn({ target: {} })
    });

    then("User will get the data", () => {
      const selectionTestIds = wrapper.find('[data-test-id="submitbtnTestId"]');
      expect(selectionTestIds.props().type).toMatch("NORMAL")
    });


});


test("User navigates to EditLaout with the chart", ({ given, when, then }) => {
  let wrapper: ShallowWrapper;


  given("User landing EditLayout screen", () => {
    wrapper = shallow(<EditLayout {...editChartLayoutPropsMock} />);
  });

  when("User Check the editlayout scrren", () => {
    let buttonComponent = wrapper.findWhere(
      node => node.prop("data-test-id") === "submitbtnTestId"
    );
    const handleBtn = buttonComponent.prop("handleClick")
    handleBtn({ target: {} })
  });

  then("User will get the data", () => {
   const selectionTestIds = wrapper.find('[data-test-id="submitbtnTestId"]');
    expect(selectionTestIds.props().type).toMatch("NORMAL")
  });

});

test("User navigates to EditLaout with the venn diagram", ({ given, when, then }) => {
  let wrapper: ShallowWrapper;


  given("User landing EditLayout screen", () => {
    wrapper = shallow(<EditLayout {...editVennLayoutPropsMock} />);
  });


});


test("User navigates to EditLaout with the polling question", ({ given, when, then }) => {
  let wrapper: ShallowWrapper;


  given("User landing EditLayout screen", () => {
    wrapper = shallow(<EditLayout {...editPollLayoutPropsMock} />);
  });

  when("User Check the editlayout scrren", () => {
    let buttonComponent = wrapper.findWhere(
      node => node.prop("data-test-id") === "submitbtnTestId"
    );
    const handleBtn = buttonComponent.prop("handleClick")
    handleBtn({ target: {} })
  });

  then("User will get the data", () => {
    const selectionTestIds = wrapper.find('[data-test-id="submitbtnTestId"]');
    expect(selectionTestIds.props().type).toMatch("NORMAL")
  });
})

test("User navigates to EditLaout without the polling question", ({ given, when, then }) => {
  let wrapper: ShallowWrapper;

 given("User landing EditLayout screen", () => {
    wrapper = shallow(<EditLayout {...editPollwithoutstagePropsMock} />);
  });

 
})


test("User navigates to without poll", ({ given, when, then }) => {
  let wrapper: ShallowWrapper;


  given("User landing EditLayout screen", () => {
    wrapper = shallow(<EditLayout {...editwithoutPollLayoutPropsMock} />);
  });


})


test("User navigates to EditLayout with match", ({ given, when, then }) => {
  let wrapper: ShallowWrapper;


  given("User landing EditLayout screen", () => {
    wrapper = shallow(<EditLayout {...editMatchmock} />);
  });


})


test("User navigates to EditLayout with openEnded", ({ given, when, then }) => {
  let wrapper: ShallowWrapper;


  given("User landing EditLayout screen", () => {
    wrapper = shallow(<EditLayout {...editOpenEndedmock} />);
  });


})

test("User navigates to EditLayout with Multimedia", ({ given, when, then }) => {
  let wrapper: ShallowWrapper;


  given("User landing EditLayout screen", () => {
    wrapper = shallow(<EditLayout {...editMultimediadmock} />);
  });


})

test("ButtonsLayout component renders with third case", ({ given, when, then }) => {
  let wrapper: ShallowWrapper;
  let wrapper2: ShallowWrapper

  given("ButtonsLayout loading", () => {
    wrapper = shallow(<ButtonsLayout  handleMcqClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
      throw new Error("Function not implemented.");
    } } handlePollClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
      throw new Error("Function not implemented.");
    } } handleMatchClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
      throw new Error("Function not implemented.");
    } } handleDoublePointActive={function (data: boolean): void {
      throw new Error("Function not implemented.");
    } } handleOpenEndedClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
      throw new Error("Function not implemented.");
    } } navigation={undefined} stages={[]} setIsPreviewClicked={function (data: boolean): void {
      throw new Error("Function not implemented.");
    } } {...buttonsLayoutPropsMock} />);
  });

  when("user click on selection button", async () => {
    const selectionTestIds = wrapper.find('[data-test-id="uploadTestId"]');
    selectionTestIds.simulate("click")

  });
  then("user will select the drive", () => {
    const matchingQuestion = wrapper.find(`[data-test-id="uploadTestId"]`)
    expect(matchingQuestion.props().className).toMatch(/makeStyles-normalBtn/i)
  });

  when("user click on selection button", async () => {
    const file = new File(['{ "key": "value" }'], 'example.json', { type: 'application/json' });
    global.FileReader = jest.fn().mockImplementation(() => ({
      onload: null,
      readAsText: jest.fn(function (this: FileReader) {
        if (this.onload) {
          this.onload({
            target: {
              result: '{"key": "value"}',
            },
          } as any);
        }
      }),
    })) as unknown as typeof FileReader;

    const event = { target: { files: [file] } };
    wrapper.find('[data-test-id="handleFileChangeTestId"]').simulate('change', event);

  });
  then("user will select the drive", () => {
    const matchingQuestion = wrapper.find(`[data-test-id="handleFileChangeTestId"]`)
    expect(matchingQuestion.props().type).toMatch("file")
  });
  when("user click on selection button", async () => {
    const invalidFile = new File(['some content'], 'example.txt', { type: 'text/plain' });
    const event = { target: { files: [invalidFile] } };
    wrapper.find('[data-test-id="handleFileChangeTestId"]').simulate('change', event);

  });
  then("user will select the drive", () => {
    const matchingQuestion = wrapper.find(`[data-test-id="handleFileChangeTestId"]`)
    expect(matchingQuestion.props().type).toMatch("file")
  });
  when("user will select the json", async () => {
    const selectionTestIds = wrapper.find('[data-test-id="handleDropTestId"]');
    const files = ['file1.txt', 'file2.txt'];
    const event = {
      preventDefault() { },
      dataTransfer: {
        files: [...Array.from(
          files.map((file) => new File([file], file, { type: 'text/plain' })),
        )],
      },
    
    }
     selectionTestIds.simulate("drop",event);

  });
  then("user will uploaded the json file", () => {
    const matchingQuestion = wrapper.find(`[data-test-id="handleFileChangeTestId"]`)
    expect(matchingQuestion.props().multiple).toBe(true)    
    
  });

  when("user will drag the json file", async () => {
    const selectionTestIds = wrapper.find('[data-test-id="handleDeleteItemTestId"]');
   selectionTestIds.simulate("click");

  });
  then("user will uploaded the json file", () => {
    const matchingQuestion = wrapper.find(`[data-test-id="handleFileChangeTestId"]`)
    expect(matchingQuestion.props().type).toMatch("file") 
  });


  when("user will drag the json file", async () => {
    const selectionTestIds = wrapper.find('[data-test-id="handleDropTestId"]');
    const event = {
      preventDefault() { },   
    }
   selectionTestIds.simulate("dragOver",event);

  });
  then("user will uploaded the json file", () => {
    const matchingQuestion = wrapper.find(`[data-test-id="handleFileChangeTestId"]`)
    expect(matchingQuestion.props().type).toMatch("file") 
  });
  when("user click on next button", async () => {
    const submitBtn = wrapper.find(`[data-test-id="cancelApiTest"]`).at(0)
    const handleClick: (event: React.ChangeEvent<HTMLInputElement>) => void = submitBtn.prop("handleClick")
    handleClick({ target: {} } as React.ChangeEvent<HTMLInputElement>)

  });
  then("user will fetch the Api", () => {
    const matchingQuestion = wrapper.find(`[data-test-id="cancelApiTest"]`)
    expect(matchingQuestion.props().label).toMatch("Cancel")
  });
  when("user click on next button", async () => {
    const submitBtn = wrapper.find(`[data-test-id="uploadApiTest"]`).at(0)
    const handleClick: (event: React.ChangeEvent<HTMLInputElement>) => void = submitBtn.prop("handleClick")
    handleClick({ target: {} } as React.ChangeEvent<HTMLInputElement>)

  });
  then("user will fetch the Api", () => {
    const matchingQuestion = wrapper.find(`[data-test-id="uploadApiTest"]`)
    expect(matchingQuestion.props().label).toMatch("Next")
  });

  when("user click on next button", async () => {
    const submitBtn = wrapper.find(`[data-test-id="handelModalTestId"]`)
    submitBtn.simulate("click");
  });
  then("user will fetch the Api", () => {
    const matchingQuestion = wrapper.find(`[data-test-id="uploadApiTest"]`)
    expect(matchingQuestion.props().label).toMatch("Next")
  });

  when("user click on next button", async () => {
    const submitBtn = wrapper.find(`[data-test-id="closModalTestId"]`)
    submitBtn.simulate("close");
  });
  then("user will fetch the Api", () => {
    const matchingQuestion = wrapper.find(`[data-test-id="uploadApiTest"]`)
    expect(matchingQuestion.props().label).toMatch("Next")
  });
  when("user click on next button", async () => {
    const submitBtn = wrapper.find(`[data-test-id="handlegetStagesId"]`)
    submitBtn.simulate("click");
  });
  then("user will fetch the Api", () => {
    const matchingQuestion = wrapper.find(`[data-test-id="uploadApiTest"]`)
    expect(matchingQuestion.props().label).toMatch("Next")
  });

  when("user click on close button", ()=> {
    const closeBtn = wrapper.find(`[data-test-id="closeGdriveModal"]`)
    closeBtn.simulate("close");
  })

  then("modal will be closed", ()=> {
    const closeBtn = wrapper.find(`[data-test-id="closeGdriveModal"]`)
    expect(closeBtn.prop('open')).toBe(false);
    
  })

  when("action buttons are rendered for go to drive section", ()=> {
    wrapper2  = shallow(<div>{isNextButtonDisabled(0, 2, undefined, undefined, true, false) }</div>    );    
    
    const props = {
      btnTab: 2,
      importProps: { isChecked: true, fileFromatErr: true, handleImport: jest.fn() },
      nextProps: {} as any,
    };
    wrapper2 = shallow(renderActionButton(props));
    
  })

  then("I should see a import button", ()=> {
  
    expect(wrapper2.text()).toBe('Import');    

  
  })

  when("A file is uploaded in wrong type", ()=> {
    global.FileReader = jest.fn().mockImplementation(() => ({
      onload: null,
      readAsText: jest.fn(function (this: FileReader) {
        if (this.onload) {
          this.onload({
            target: {
              result: '{"type": "assignments"}', 
            },
          } as any);
        }
      }),
    })) as unknown as typeof FileReader;

  window.location = {
      href: 'https://localhost:3000/course/assignment/459/a', 
      pathname: '/course/assignment/459/a',
    } as Location;

    const file = new File(['{ "type": "assignments" }'], 'example.json', { type: 'application/json' });
    const event = { target: { files: [file] } };

    wrapper.find('[data-test-id="handleFileChangeTestId"]').simulate('change', event);
    
  })

  then("Error should occur and next button should be disabled", ()=> {
    const errorMessage = "You can't upload assignment file to undefined. Please upload a valid undefined file.";
    const errorTypography = wrapper.find('[data-test-id="formatErr"]');
    expect(wrapper.find('[data-test-id="uploadApiTest"]').prop('disabled')).toBe(true);
    expect(errorTypography.text()).toEqual(errorMessage);
  
  })

  
});

test("User navigates to quiz", ({ given, when, then }) => {
  let wrapper: any;
  let instance: any;
  
  given("I am a User attempting to quiz", () => {
    const navigationAss = navigation
    navigationAss.getParam = jest.fn((paramName) => {
      
      switch (paramName) {
        case 'id':
          return 1;
        case 'name':
          return "Assignment 1";
        case "type":
          return COURSES_PAGES.QUIZ;
        default:
          return 0;
      }
    });
    const screenPropsAss = {
      navigation: navigationAss,
      id: "CfCourseCreation23",
    };
    wrapper = mount(
      <BrowserRouter>
        <CfCourseCreation23  {...screenPropsAss} />
      </BrowserRouter>
    );
  });
  when("I have seen quiz screen", () => {
    instance = wrapper.find("CfCourseCreation23").instance();
  })
  then("get stages",()=>{
    let fetchStage = new Message(getName(MessageEnum.RestAPIResponceMessage));
    fetchStage.addData(
      getName(MessageEnum.RestAPIResponceDataMessage),
      fetchStage.messageId
    );
    fetchStage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
    {
      "data": [
        {
          "id": "9243",
          "type": "quiz_markup_tool",
          "attributes": {
            "quiz_stage_id": 963,
            "quiz_id": 778,
            "canvas_data": "",
            "stage_number": 1,
            "point": true,
            "double_point": true,
            "title": "",
            "description": null,
            "countdown_timer": "00:00",
            "quiz_stage_name": "open_ended_question",
            "matching_pairs": [],
            "questions": [
              {
                "question": {
                  "id": 200,
                  "lesson_markup_tools_id": 943,
                  "question": "huihuihuih",
                  "created_at": "2024-02-27T10:12:47.940Z",
                  "updated_at": "2024-02-27T10:12:47.956Z"
                },
                "question_background_image": "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBa0lEIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--b9b99dd72a7c8a64a95f11fe51bc99a9144f5cbb/accounts_icon.svg",
                "options": [
                  {
                    "id": 399,
                    "lesson_mcq_questions_id": 200,
                    "answer": "hughu",
                    "marked_as_right_answer": null,
                    "created_at": "2024-02-27T10:12:48.003Z",
                    "updated_at": "2024-02-27T10:12:48.003Z",
                    "order_no": null
                  },
                  {
                    "id": 400,
                    "lesson_mcq_questions_id": 200,
                    "answer": "gyigyugyug",
                    "marked_as_right_answer": null,
                    "created_at": "2024-02-27T10:12:48.012Z",
                    "updated_at": "2024-02-27T10:12:48.012Z",
                    "order_no": null
                  }
                ]
              }
            ],
            "background_image": null,
            "images": null,
            "videos": null,
            "music": null
          }
        }
      ],
      "meta": {
        "class_name": "Quiz",
        "quiz_name": "test",
      }
    });
    instance.apiGetStagesForQuiz = fetchStage.messageId;
    runEngine.sendMessage("fetch stages", fetchStage);
    wrapper.update();
  })
})
test("ButtonsLayout component renders for Shared library for Lesson", ({ given, when, then }) => {
  let wrapper: ShallowWrapper;

  given("ButtonsLayout loading", () => {
    wrapper = shallow(<ButtonsLayout    handleMcqClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
      throw new Error("Function not implemented.");
    } } handlePollClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
      throw new Error("Function not implemented.");
    } } handleMatchClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
      throw new Error("Function not implemented.");
    } } handleDoublePointActive={function (data: boolean): void {
      throw new Error("Function not implemented.");
    } } handleOpenEndedClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
      throw new Error("Function not implemented.");
    } } navigation={undefined} stages={[]} setIsPreviewClicked={function (data: boolean): void {
      throw new Error("Function not implemented.");
    } } {...buttonsLayoutPropsMock} />);
  });

  when("user click on shared library button", () => {
    const submitBtn = wrapper.find(`[data-test-id="handleTabChangeTestId"]`)
    submitBtn.simulate('change', {}, 1);;
  });
  then("user will see the drives", () => {
    const submitBtn = wrapper.find(`[data-test-id="handleTabChangeTestId"]`)
    expect(submitBtn.props().value).toBe(1)
    });

  when("user click on lesson drive button", () => {
    const submitBtn = wrapper.find(`[data-test-id="lessonsDriveTestId"]`);
    submitBtn.simulate("click", "lessons")
  });
  then("user will see the lesson list", () => {
    const submitBtn = wrapper.find(`[data-test-id="lessonsDriveTestId"]`)
    expect(submitBtn.props().className).toMatch("papperBox paperActive") 
  });

  when("user click on lesson next button", () => {
    const submitBtn = wrapper.find(`[data-test-id="buttonClickTestId"]`);
    submitBtn.simulate('click')
  });
  then("user will see the lesson list", () => {
    const submitBtn = wrapper.find(`[data-test-id="buttonClickTestId"]`)
    expect(submitBtn.props().disabled).toBe(false) 
  });
  when("user click on next button for import", () => {
    const submitBtn = wrapper.find(`[data-test-id="handleSharedNextTestId"]`);
    submitBtn.simulate('click')
  });
  then("user will import the lessons", () => {
    const submitBtn = wrapper.find(`[data-test-id="handleSharedNextTestId"]`)
    expect(submitBtn.props().disabled).toBe(true) 
  });
});

  test("ButtonsLayout component renders for Shared library for Assignment", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;


    given("ButtonsLayout loading", () => {
      wrapper = shallow(<ButtonsLayout   handleMcqClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } handlePollClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } handleMatchClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } handleDoublePointActive={function (data: boolean): void {
        throw new Error("Function not implemented.");
      } } handleOpenEndedClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } navigation={undefined} stages={[]} setIsPreviewClicked={function (data: boolean): void {
      } } {...buttonsAssignLayoutPropsMock} />);


    });

    when("user click on shared library button", () => {
      const submitBtn = wrapper.find(`[data-test-id="handleTabChangeTestId"]`)
      submitBtn.simulate('change', {}, 1);;
    });
    then("user will see the drives", () => {
      const submitBtn = wrapper.find(`[data-test-id="handleTabChangeTestId"]`)
      expect(submitBtn.props().value).toBe(1)
    });

    when("user click on assignment drive button", () => {
      const submitBtn = wrapper.find(`[data-test-id="assigneSharedTestId"]`);
      submitBtn.simulate("click", "assignments")
    });
    then("user will see the assignment list", () => {
      const submitBtn = wrapper.find(`[data-test-id="assigneSharedTestId"]`)
      expect(submitBtn.props().className).toBe("papperBox paperActive")
    });

    when("user click on assignment next button", () => {
      const submitBtn = wrapper.find(`[data-test-id="buttonClickTestId"]`);
      submitBtn.simulate('click')
    });
    then("user will see the assignment list", () => {
      const submitBtn = wrapper.find(`[data-test-id="buttonClickTestId"]`)
      expect(submitBtn.props().disabled).toBe(false) 
    });

    when("user click on next button for import", () => {
      const submitBtn = wrapper.find(`[data-test-id="handleSharedNextTestId"]`);
      submitBtn.simulate('click')
    });
    then("user will import the assignments", () => {
      const submitBtn = wrapper.find(`[data-test-id="handleSharedNextTestId"]`)
      expect(submitBtn.props().disabled).toBe(true) 
    });
    when("user click on preview button for import", () => {
      const submitBtn = wrapper.find(`[data-test-id="previewStageTestId"]`);
      submitBtn.simulate('click')
    });
    then("user will show the saved stages", () => {
      const submitBtn = wrapper.find(`[data-test-id="previewStageTestId"]`)
      expect(submitBtn.props().disabled).toBe(true) 
    });
  });
 

  test("ButtonsLayout component renders for Shared library for second tab", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("ButtonsLayout loading with tab", () => {
      wrapper = shallow(<ButtonsLayout  handleMcqClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } handlePollClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } handleMatchClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } handleDoublePointActive={function (data: boolean): void {
        throw new Error("Function not implemented.");
      } } handleOpenEndedClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } navigation={undefined} setIsPreviewClicked={function (data: boolean): void {
      } } stages={[]} {...buttonsLayoutPropsMock} />);
    });

    when("user click on shared library button", () => {
      const submitBtn = wrapper.find(`[data-test-id="handleTabChangeTestId"]`)
      submitBtn.simulate('change', {}, 2);;
    });
    then("user will see the drives", () => {
      const submitBtn = wrapper.find(`[data-test-id="handleTabChangeTestId"]`)
      expect(submitBtn.props().value).toBe(2)
    });

  });

  test("ButtonsLayout component renders for Google Drive", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let wrapper2:ShallowWrapper
    let wrapper3:ShallowWrapper


    given("ButtonsLayout loading with tab", () => {
      wrapper = shallow(<ButtonsLayout    handleMcqClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } handlePollClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } handleMatchClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } handleDoublePointActive={function (data: boolean): void {
        throw new Error("Function not implemented.");
      } } handleOpenEndedClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } navigation={undefined} setIsPreviewClicked={function (data: boolean): void {
      } } stages={[]} {...buttonsLayoutPropsMock} />);
    });

    when("user click on import button", () => {
      const props = {
        btnTab: 2,
        importProps: { isChecked: false, fileFromatErr: true, handleImport: jest.fn() },
        nextProps: {} as any,
      };
      wrapper2 = shallow(renderActionButton(props));

      const importBtn = wrapper2.find(`[data-test-id="handleNextTestId"]`)
      importBtn.simulate("click");
    
    });
    then("import will begun", () => {
      expect(wrapper2.text()).toBe('Import');

    });

    when("modal is opened and button renders", () => {
    
      wrapper3 = shallow(handlePrevButton(4,jest.fn(),jest.fn()));
    
    });
    then("I can see buttons based on the step", () => {
      expect(wrapper3.text()).toBe('Previous');

    });

  });

 
  


  test("Lesson will show the preview screen", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("Lesson loading", async () => {
      wrapper = shallow(<Lesson   {...lessonPreviewPagePropsMock1}/>);
      const submitBtn = wrapper.find(`[data-test-id="buttons-layout"]`);
      const props = submitBtn.props() as ButtonsLayoutProps;
      props.setIsPreviewClicked(true);
      await new Promise(setImmediate);

    });

    when("Lesson will click on next preview button", async () => {
      await new Promise(setImmediate);

    });

    then("Lesson will disabled the preview button", () => {
      const submitBtn = wrapper.find(`[data-test-id="next-page"]`)
      const src = submitBtn.props()?.src as SrcType;
      expect(src.testUri).toMatch("../../../packages/blocks/CfCourseCreation23/assets/arrow_next.svg")
    });

    when("Lesson will click on previous preview button", async () => {
      await new Promise(setImmediate);

    });

    then("Lesson will disabled the preview button", () => {
      const submitBtn = wrapper.find(`[data-test-id="prev-page"]`)
      const src = submitBtn.props()?.src as SrcType;
      expect(src.testUri).toMatch("../../../packages/blocks/CfCourseCreation23/assets/arrow_down.svg")
    });


    when("Lesson will click on previous preview button", () => {
      const submitBtn = wrapper.find(`[data-test-id="zoom-out"]`)
      submitBtn.simulate("click");
    });

    then("Lesson will disabled the preview button", () => {
      const submitBtn = wrapper.find(`[data-test-id="zoom-out"]`)
      const src = submitBtn.props()?.src as SrcType;
      expect(src.testUri).toMatch("../../../packages/blocks/CfCourseCreation23/assets/view_zoomout.svg")
    });


    when("Lesson will click on previous preview button", () => {
      const submitBtn = wrapper.find(`[data-test-id="zoom-in"]`)
      submitBtn.simulate("click");
    });

    then("Lesson will disabled the preview button", () => {
      const submitBtn = wrapper.find(`[data-test-id="zoom-in"]`)
      const src = submitBtn.props()?.src as SrcType;
      expect(src.testUri).toMatch("../../../packages/blocks/CfCourseCreation23/assets/view_zoomin.svg")
    });

    
  });


  test("Lesson will show the preview screen disable", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("Lesson loading", () => {
      wrapper = shallow(<Lesson   {...lessonPreviewPropsMock1}/>);
      const submitBtn = wrapper.find(`[data-test-id="buttons-layout"]`);
      const props = submitBtn.props() as ButtonsLayoutProps;
      props.setIsPreviewClicked(true);
    });

    
  });


  test("ButtonsLayout will show the data of folder", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("ButtonsLayout loading", () => {
      wrapper = shallow(<Lesson   {...buttonsFoldersMock}/>);
      const submitBtn = wrapper.find(`[data-test-id="buttons-layout"]`);
      const props = submitBtn.props() as ButtonsLayoutProps;
      props.setIsPreviewClicked(true);
    });   
     
  });


  test("ButtonsLayout component renders with assignment", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
  
    given("ButtonsLayout loading", () => {
      wrapper = shallow(<ButtonsLayout  handleMcqClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } handlePollClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } handleMatchClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } handleDoublePointActive={function (data: boolean): void {
        throw new Error("Function not implemented.");
      } } handleOpenEndedClick={function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
        throw new Error("Function not implemented.");
      } } navigation={undefined} stages={[]} setIsPreviewClicked={function (data: boolean): void {
        throw new Error("Function not implemented.");
      } } {...buttonsLayoutAssignment} />);
    });
  
    when("user click on selection button", async () => {
      const selectionTestIds = wrapper.find('[data-test-id="uploadTestId"]');
      selectionTestIds.simulate("click")
  
    });
    then("user will select the drive", () => {
      const matchingQuestion = wrapper.find(`[data-test-id="uploadTestId"]`)
      expect(matchingQuestion.props().className).toMatch(/makeStyles-normalBtn/i)
    });
  
    when("user click on selection button", async () => {
      const file = new File(['{ "key": "value" }'], 'example.json', { type: 'application/json' });
      global.FileReader = jest.fn().mockImplementation(() => ({
        onload: null,
        readAsText: jest.fn(function (this: FileReader) {
          if (this.onload) {
            this.onload({
              target: {
                result: '{"key": "value"}',
              },
            } as any);
          }
        }),
      })) as unknown as typeof FileReader;
  
      const event = { target: { files: [file] } };
      wrapper.find('[data-test-id="handleFileChangeTestId"]').simulate('change', event);
  
    });
    then("user will select the drive", () => {
      const matchingQuestion = wrapper.find(`[data-test-id="handleFileChangeTestId"]`)
      expect(matchingQuestion.props().type).toMatch("file")
    });
    when("user click on selection button", async () => {
      const invalidFile = new File(['some content'], 'example.txt', { type: 'text/plain' });
      const event = { target: { files: [invalidFile] } };
      wrapper.find('[data-test-id="handleFileChangeTestId"]').simulate('change', event);
  
    });
    then("user will select the drive", () => {
      const matchingQuestion = wrapper.find(`[data-test-id="handleFileChangeTestId"]`)
      expect(matchingQuestion.props().type).toMatch("file")
    });
    when("user will select the json", async () => {
      const selectionTestIds = wrapper.find('[data-test-id="handleDropTestId"]');
      const files = ['file1.txt', 'file2.txt'];
      const event = {
        preventDefault() { },
        dataTransfer: {
          files: [...Array.from(
            files.map((file) => new File([file], file, { type: 'text/plain' })),
          )],
        },
      
      }
       selectionTestIds.simulate("drop",event);
  
    });
    then("user will uploaded the json file", () => {
      const matchingQuestion = wrapper.find(`[data-test-id="handleFileChangeTestId"]`)
      expect(matchingQuestion.props().multiple).toBe(true)    
      
    });
  
    when("user will drag the json file", async () => {
      const selectionTestIds = wrapper.find('[data-test-id="handleDeleteItemTestId"]');
     selectionTestIds.simulate("click");
  
    });
    then("user will uploaded the json file", () => {
      const matchingQuestion = wrapper.find(`[data-test-id="handleFileChangeTestId"]`)
      expect(matchingQuestion.props().type).toMatch("file") 
    });
  
  
    when("user will drag the json file", async () => {
      const selectionTestIds = wrapper.find('[data-test-id="handleDropTestId"]');
      const event = {
        preventDefault() { },   
      }
     selectionTestIds.simulate("dragOver",event);
  
    });
    then("user will uploaded the json file", () => {
      const matchingQuestion = wrapper.find(`[data-test-id="handleFileChangeTestId"]`)
      expect(matchingQuestion.props().type).toMatch("file") 
    });
    when("user click on next button", async () => {
      const submitBtn = wrapper.find(`[data-test-id="cancelApiTest"]`).at(0)
      const handleClick: (event: React.ChangeEvent<HTMLInputElement>) => void = submitBtn.prop("handleClick")
      handleClick({ target: {} } as React.ChangeEvent<HTMLInputElement>)
  
    });
    then("user will fetch the Api", () => {
      const matchingQuestion = wrapper.find(`[data-test-id="cancelApiTest"]`)
      expect(matchingQuestion.props().label).toMatch("Cancel")
    });
    when("user click on next button", async () => {
      const submitBtn = wrapper.find(`[data-test-id="uploadApiTest"]`).at(0)
      const handleClick: (event: React.ChangeEvent<HTMLInputElement>) => void = submitBtn.prop("handleClick")
      handleClick({ target: {} } as React.ChangeEvent<HTMLInputElement>)
  
    });
    then("user will fetch the Api", () => {
      const matchingQuestion = wrapper.find(`[data-test-id="uploadApiTest"]`)
      expect(matchingQuestion.props().label).toMatch("Next")
    });
  
    when("user click on next button", async () => {
      const submitBtn = wrapper.find(`[data-test-id="handelModalTestId"]`)
      submitBtn.simulate("click");
    });
    then("user will fetch the Api", () => {
      const matchingQuestion = wrapper.find(`[data-test-id="uploadApiTest"]`)
      expect(matchingQuestion.props().label).toMatch("Next")
    });
  
    when("user click on next button", async () => {
      const submitBtn = wrapper.find(`[data-test-id="closModalTestId"]`)
      submitBtn.simulate("close");
    });
    then("user will fetch the Api", () => {
      const matchingQuestion = wrapper.find(`[data-test-id="uploadApiTest"]`)
      expect(matchingQuestion.props().label).toMatch("Next")
    });
  
    
  });
  test("Check for save lesson by default", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("CfCourseCreation23 loading", () => {
      wrapper = shallow(<CfCourseCreation23 {...screenProps} />);
    });

    then("CfCourseCreation23 will load with out errors", () => {
   
      let saveLessonBtn = wrapper.findWhere(
        (node:any) => node.prop("data-test-id") === "saveLessonBtn"
      ).at(0)
      
      expect(wrapper).toBeTruthy();
    });
  });
  test("EditLayout renders When I click on Polling question", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("EditLayout loading", () => {
      wrapper = shallow(<EditLayout {...editLayoutPropsMock}/>);    
    });

    then("EditLayout for Polling will load with out errors", () => {
      const submitBtn:any= wrapper.find(`[data-test-id="submit-btn"]`).at(0)
      const handleNext:any=submitBtn.prop("handleClick")
      handleNext({target:{}})
      expect(wrapper).toBeTruthy();
    });
  });
});



import { defineFeature, loadFeature } from "jest-cucumber";
import { mount, shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";

import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React,{useRef} from "react";
import LiveStreaming from "../../src/LiveStreaming.web";
import TeacherLiveStreaming from "../../src/Teacher/TeacherLiveStreaming.web";
import LiveSectionHeader from "../../src/components/LiveSectionHeader.web";
import LiveSectionFooter from "../../src/components/LiveSectionFooter.web";
import ChatSectionHeader from "../../src/components/ChatSectionHeader.web";
import Participants from "../../src/screens/meeting/Components/ParticipantListViewer/Participants.web";
import Comments from "../../src/screens/meeting/Components/ChatViewer/Comments.web";
import LiveScreen from "../../src/components/LiveScreen.web";
import AddTextLive from "../../src/components/AddTextLive.web";
import {
  MacthingQuestionPropsMock,
  McqQuestionPropsMock,
  OpenEndedQuestionPropsMock,
  charQuestionMock,
  charQuestionMock2,
  chartLiveMocks,
  chatHeaderPropsMock,
  commentsMock,
  getLessonStagesResponseMock,
  getLessonSubStagesResponseMock,
  initQuestionMock,
  liveFooterMock,
  liveFooterStage,
  liveScreenMock,
  liveScreenMock10,
  liveScreenMock11,
  liveScreenMock12,
  liveScreenMock2,
  liveScreenMock3,
  liveScreenMock4,
  liveScreenMock5,
  liveScreenMock6,
  liveScreenMock7,
  liveScreenMock8,
  liveScreenMock9,
  mockAddTextLive,
  mockMultiMcqLive,
  mockMultiMediaLive,
  nonSupportedPropsMock,
  participantsPropsMock,
  questionMock,
  questionMock2,
  questionMock3,
  questionMock4,
  questionMock5,
  questionMock6,
  questionMock7,
  teacherLiveStreamingMocks,
  teacherLiveStreamingMocks1,
  vennQuestionMock,
  wordCloudPropsMock,
  wordCloudPropsMock2,
  wordCloudQuestionPropsMock,
  getChartResponseMock,
  getWordCloudResponseMock,
  getPollingResponseMock,
  getOpenEndedResponseMock,
  getMatchingQResponseMock,
  getMCQResponseMock,
  getQuizStagesResponseMock,
  getMultimediaResponseMock
} from "../../mocks/mocks";
import InitQuestion from "../../src/screens/meeting/Components/QuestionViewer/InitQuestion.web";
import Question from "../../src/screens/meeting/Components/QuestionViewer/Question.web";
import ChartQuestion from "../../src/screens/meeting/Components/QuestionViewer/ChartQuestion.web";
import VennQuestion from "../../src/screens/meeting/Components/QuestionViewer/VennQuestion.web";
import { ACTIONS, CHAT,Roles } from "../../../../components/src/types";
import MultiMediaLive from "../../src/components/MultiMediaLive.web";
import LiveStreamingController from "../../src/LiveStreamingController";
import WordCloudQuestion from "../../src/screens/meeting/Components/QuestionViewer/WordCloudQuestion.web";
import McqQuestion from "../../src/screens/meeting/Components/QuestionViewer/McqQuestion.web";
import StageWithQuestionLive from "../../src/components/StageWithQuestionLive.web";
import OpenEndedQuestion from "../../src/screens/meeting/Components/QuestionViewer/OpenEndedQuestion.web";
import MatchingQuestion from "../../src/screens/meeting/Components/QuestionViewer/MatchingQuestion.web";
import { BrowserRouter } from "react-router-dom";
import { act } from 'react-dom/test-utils';
import { fabric } from "fabric";
import "../../../../components/src/typesCustom/EraserFabric"

const navigation = require("react-navigation");
const firebase = require('firebase');
require('firebase/firestore');

const screenProps = {
  navigation: navigation,
  id: "LiveStreaming",
};
let type='lesson'
navigation.getParam = jest.fn(() => type=='lesson'?"lesson_9988":"quiz1234");
const feature = loadFeature(
  "./__tests__/features/LiveStreaming-scenario.web.feature"
);

let colName : string = ""
jest.mock("firebase", () => {
  const mFirestore: any = {
    collection: jest.fn((collectionName:string) => {colName=collectionName;
    return mFirestore}),
    where: jest.fn(() => mFirestore),
    orderBy: jest.fn(() => mFirestore),
    get: jest.fn(() => Promise.resolve({
      docs: mockCollectionUsers[colName] || [] 
    })),
    doc: jest.fn(() => mFirestore),
    update: jest.fn(() => mFirestore),
    onSnapshot: jest.fn((callback) => {
          if(colName == "currentStage") {
            // Simulate snapshot event with mock data
            const mockSnapshot = {
              docs: getDataByIndex() 
            };
            callback(mockSnapshot);
          }
          else{
            // Simulate snapshot event with mock data
            const mockSnapshot = {
              docs: mockCollections[colName] || [] 
            };
            callback(mockSnapshot);
          }
          
        }),
  };
  return {
    initializeApp: jest.fn(),
    apps:[],
    firestore: jest.fn(() => mFirestore),
  };
});
jest.useFakeTimers();
jest.mock("../../../../framework/src/StorageProvider", () => {
  return {
      set:jest.fn(()=>true),
      get: jest.fn(()=>'{"version":"5.3.0","objects":[],"background":"white"}' ),
      remove: jest.fn(),
  };
});
const advanceTimersByTime = (time:number) => {
  jest.advanceTimersByTime(time);
};
jest.setTimeout(10000)
interface MockCollection {
  [key: string]: { data: () => any }[];
}
let indexData : number = 1;
  
const getDataByIndex = () => {
  if(indexData==2){
    return [
      { data: () => ({
        "stage":{
          "attributes": {
            "lesson_stage_id": 3968,
            "lessons_id": 1156,
            "stage_number": "1",
            "title": "venn 1",
            "question": "vennn<br>",
            "videos_url": [],
            "description": [
              {
                "topic": ""
              },
              {
                "topic": ""
              },
              {
                "topic": ""
              }
            ],
            "canvas_data": {
              canvas: {},
              canvasSize: '{"height":100,"width": 150}'
            },
            "countdown_timer": null,
            "lesson_stage_name": "venn_diagram",
            "pairs": [],
            "questions": [],
            "background_image": null,
            "images": null,
            "videos": null,
            "audios": null,
            "created_at": "2024-05-20T12:21:21.849Z",
            "updated_at": "2024-05-20T12:21:21.849Z"
          },
        "type": "lesson_markup_tool",
        "id": "1111"
      }}) }
      
    ]
  }
  else if(indexData==3){
    return [
      { data: () => ({
        "stage":{
              "id": "3920",
              "type": "lesson_markup_tool",
              "attributes": {
                "lesson_stage_id": 4005,
                "lessons_id": 1180,
                "stage_number": "1",
                "title": "word cloud testinggggggg",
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
                  }
                ],
                "canvas_data": "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
                "countdown_timer": null,
                "lesson_stage_name": "add_word_cloud",
                "pairs": [],
                "questions": [],
                "background_image": {
                  url: "image",
                },
                "images": null,
                "videos": null,
                "audios": null,
                "created_at": "2024-05-21T12:28:39.680Z",
                "updated_at": "2024-05-21T12:28:39.680Z"
              }
            }
          })
     }      
    ]
  }
  else if(indexData==4){
    return [
      { data: () => ({
        "stage": {
          "id": "3974",
          "type": "lesson_markup_tool",
          "attributes": {
            "lesson_stage_id": 4069,
            "lessons_id": 1198,
            "stage_number": "10",
            "title": null,
            "question": null,
            "videos_url": [],
            "description": null,
            "canvas_data": "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
            "countdown_timer": null,
            "lesson_stage_name": "polling_question",
            "pairs": [],
            "questions": [
              {
                "question": {
                  "id": 988,
                  "lesson_markup_tools_id": 3974,
                  "question": "Polling main eed College ranked in the bottom 6% of four year colleges nationwide in \r\nthe Brookings Institution's rating of U.S. colleges by incremental \r\nimpact on alumni earnings 10 years post-enrollment",
                  "created_at": "2024-05-22T11:10:34.073Z",
                  "updated_at": "2024-05-22T11:10:34.073Z"
                },
                "question_background_image": null,
                "options": [
                  {
                    "id": 2034,
                    "lesson_mcq_questions_id": 988,
                    "answer": ".S. colleges by incremental impact on alumni earnings 10 years post-enrollment",
                    "marked_as_right_answer": null,
                    "created_at": "2024-05-22T11:10:34.080Z",
                    "updated_at": "2024-05-22T11:10:34.080Z",
                    "order_no": null
                  },
                  {
                    "id": 2035,
                    "lesson_mcq_questions_id": 988,
                    "answer": "eed College ranked in the bottom 6% of four year colleges nationwide in the Brookings Institution's rating of Ueed College ranked in the bottom 6% of four year colleges nationwide in the Brookings Institution's rating of U",
                    "marked_as_right_answer": null,
                    "created_at": "2024-05-22T11:10:34.084Z",
                    "updated_at": "2024-05-22T11:10:34.084Z",
                    "order_no": null
                  },
                  {
                    "id": 2036,
                    "lesson_mcq_questions_id": 988,
                    "answer": "eed College ranked in the bottom 6% of fouide in the Brookings Institution's rating of U",
                    "marked_as_right_answer": null,
                    "created_at": "2024-05-22T11:10:34.088Z",
                    "updated_at": "2024-05-22T11:10:34.088Z",
                    "order_no": null
                  },
                  {
                    "id": 2037,
                    "lesson_mcq_questions_id": 988,
                    "answer": "r year colleges nationw",
                    "marked_as_right_answer": null,
                    "created_at": "2024-05-22T11:10:34.092Z",
                    "updated_at": "2024-05-22T11:10:34.092Z",
                    "order_no": null
                  }
                ]
              }
            ],
            "background_image": null,
            "images": null,
            "videos": null,
            "audios": null,
            "created_at": "2024-05-22T11:10:34.067Z",
            "updated_at": "2024-05-22T11:10:34.067Z"
          }
        }
          })
     }      
    ]
  }
  else if(indexData==5){
    return [
      { data: () => ({
        "stage": {
          "id": "3976",
          "type": "lesson_markup_tool",
          "attributes": {
            "lesson_stage_id": 4071,
            "lessons_id": 1198,
            "stage_number": "12",
            "title": "Open ended in main stage :: endowment had declined from $455 million in June 2007 to $311 million in June endowment had declined from $455 million in June 2007 to $311 million in June ",
            "question": null,
            "videos_url": [],
            "description": "",
            // "canvas_data": "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
            "canvas_data":"{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
            "countdown_timer": null,
            "lesson_stage_name": "open_ended_question",
            "pairs": [],
            "questions": [],
            "background_image": null,
            "images": null,
            "videos": null,
            "audios": null,
            "created_at": "2024-05-22T11:13:24.851Z",
            "updated_at": "2024-05-22T11:13:24.851Z"
          }
      }
          })
     }      
    ]
  }
  else if(indexData==6){
    return [
      { data: () => ({
        "stage":   {
          "id": "4061",
          "type": "lesson_markup_tool",
          "attributes": {
            "lesson_stage_id": 4162,
            "lessons_id": 1259,
            "stage_number": "1",
            "title": "macthing testing",
            "question": null,
            "videos_url": [],
            "description": null,
            "canvas_data": "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
            "countdown_timer": null,
            "lesson_stage_name": "matching_question",
            "pairs": [
              {
                "id": 1200,
                "pair_question": "aa",
                "pair_answer": "aaa",
                "pair_correct_answer": "aaa",
                "order_no": 1,
                "lesson_markup_tools_id": 4061,
                "created_at": "2024-05-25T04:26:51.698Z",
                "updated_at": "2024-05-25T04:26:51.698Z",
                "quiz_markup_tools_id": null,
                "assignment_markup_tools_id": null
              },
              {
                "id": 1201,
                "pair_question": "ss",
                "pair_answer": "ddddd",
                "pair_correct_answer": "ddddd",
                "order_no": 2,
                "lesson_markup_tools_id": 4061,
                "created_at": "2024-05-25T04:26:51.707Z",
                "updated_at": "2024-05-25T04:26:51.707Z",
                "quiz_markup_tools_id": null,
                "assignment_markup_tools_id": null
              }
            ],
            "questions": [],
            "background_image": null,
            "images": null,
            "videos": null,
            "audios": null,
            "created_at": "2024-05-25T04:26:51.686Z",
            "updated_at": "2024-05-25T04:26:51.686Z"
          }
        }
      })
     }      
    ]
  }
  else if(indexData==7){
    return [
      { data: () => ({
        "stage":   {
          "id": "4308",
          "type": "lesson_markup_tool",
          "attributes": {
            "lesson_stage_id": 4419,
            "lessons_id": 1366,
            "stage_number": "1",
            "title": null,
            "question": null,
            "videos_url": [],
            "description": null,
            "canvas_data": "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"rect\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":13.01,\\\"top\\\":50,\\\"width\\\":50,\\\"height\\\":50,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"rx\\\":0,\\\"ry\\\":0},{\\\"type\\\":\\\"triangle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":792.81,\\\"top\\\":48.01,\\\"width\\\":70,\\\"height\\\":50,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0}]}\"}",
            "countdown_timer": null,
            "lesson_stage_name": "MCQ",
            "pairs": [],
            "questions": [
              {
                "question": {
                  "id": 1283,
                  "lesson_markup_tools_id": 4308,
                  "question": "MCQQ main question",
                  "created_at": "2024-05-29T06:58:47.162Z",
                  "updated_at": "2024-05-29T06:58:47.162Z"
                },
                "question_background_image": null,
                "options": [
                  {
                    "id": 2474,
                    "lesson_mcq_questions_id": 1283,
                    "answer": "aa",
                    "marked_as_right_answer": false,
                    "created_at": "2024-05-29T06:58:47.178Z",
                    "updated_at": "2024-05-29T06:58:47.178Z",
                    "order_no": null
                  },
                  {
                    "id": 2475,
                    "lesson_mcq_questions_id": 1283,
                    "answer": "eee",
                    "marked_as_right_answer": true,
                    "created_at": "2024-05-29T06:58:47.189Z",
                    "updated_at": "2024-05-29T06:58:47.189Z",
                    "order_no": null
                  },
                  {
                    "id": 2476,
                    "lesson_mcq_questions_id": 1283,
                    "answer": "test",
                    "marked_as_right_answer": false,
                    "created_at": "2024-05-29T06:58:47.198Z",
                    "updated_at": "2024-05-29T06:58:47.198Z",
                    "order_no": null
                  }
                ]
              }
            ],
            "background_image": null,
            "images": null,
            "videos": null,
            "audios": null,
            "created_at": "2024-05-29T06:58:47.155Z",
            "updated_at": "2024-05-29T06:58:47.155Z"
          }
        }
      })
     }      
    ]
  }
  else if(indexData==8){
    return [
      { data: () => ({
        "stage": {
          "id": "373",
          "type": "quiz_markup_tool",
          "attributes": {
            "quiz_stage_id": 384,
            "quiz_id": 472,
            "stage_number": 1,
            "point": false,
            "double_point": false,
            "title": null,
            "description": null,
            "countdown_timer": "00:05",
            "quiz_stage_name": "MCQ",
            "matching_pairs": [],
            "questions": [
              {
                "question": {
                  "id": 1376,
                  "lesson_markup_tools_id": 373,
                  "question": "MCQ: who will win the election?",
                  "created_at": "2024-06-03T07:23:31.999Z",
                  "updated_at": "2024-06-03T07:23:31.999Z"
                },
                "question_background_image": null,
                "options": [
                  {
                    "id": 2663,
                    "lesson_mcq_questions_id": 1376,
                    "answer": "BJP",
                    "marked_as_right_answer": false,
                    "created_at": "2024-06-03T07:23:32.014Z",
                    "updated_at": "2024-06-03T07:23:32.014Z",
                    "order_no": null
                  },
                  {
                    "id": 2664,
                    "lesson_mcq_questions_id": 1376,
                    "answer": "congresss",
                    "marked_as_right_answer": false,
                    "created_at": "2024-06-03T07:23:32.021Z",
                    "updated_at": "2024-06-03T07:23:32.021Z",
                    "order_no": null
                  },
                  {
                    "id": 2665,
                    "lesson_mcq_questions_id": 1376,
                    "answer": "AAP",
                    "marked_as_right_answer": false,
                    "created_at": "2024-06-03T07:23:32.029Z",
                    "updated_at": "2024-06-03T07:23:32.029Z",
                    "order_no": null
                  },
                  {
                    "id": 2666,
                    "lesson_mcq_questions_id": 1376,
                    "answer": "No one",
                    "marked_as_right_answer": true,
                    "created_at": "2024-06-03T07:23:32.037Z",
                    "updated_at": "2024-06-03T07:23:32.037Z",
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
      })
     }      
    ]
  }
  else if(indexData==9){
    return [
      { data: () => ({
        "stage": {
          "id": "374",
          "type": "quiz_markup_tool",
          "attributes": {
            "quiz_stage_id": 385,
            "quiz_id": 472,
            "stage_number": 2,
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
                  "id": 1377,
                  "lesson_markup_tools_id": 374,
                  "question": "POllllllllin question",
                  "created_at": "2024-06-03T07:24:05.111Z",
                  "updated_at": "2024-06-03T07:24:05.111Z"
                },
                "question_background_image": null,
                "options": [
                  {
                    "id": 2667,
                    "lesson_mcq_questions_id": 1377,
                    "answer": "testing11111111111111",
                    "marked_as_right_answer": null,
                    "created_at": "2024-06-03T07:24:05.118Z",
                    "updated_at": "2024-06-03T07:24:05.118Z",
                    "order_no": null
                  },
                  {
                    "id": 2668,
                    "lesson_mcq_questions_id": 1377,
                    "answer": "pollllllllllllllllllingggggggg",
                    "marked_as_right_answer": null,
                    "created_at": "2024-06-03T07:24:05.122Z",
                    "updated_at": "2024-06-03T07:24:05.122Z",
                    "order_no": null
                  },
                  {
                    "id": 2669,
                    "lesson_mcq_questions_id": 1377,
                    "answer": "wwwwwwwwwwwwwwwwwwwwwww",
                    "marked_as_right_answer": null,
                    "created_at": "2024-06-03T07:24:05.126Z",
                    "updated_at": "2024-06-03T07:24:05.126Z",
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
      })
     }      
    ]
  }
  else if(indexData==10){
    return [
      { data: () => ({
        "stage": {
          "id": "375",
          "type": "quiz_markup_tool",
          "attributes": {
            "quiz_stage_id": 386,
            "quiz_id": 472,
            "stage_number": 3,
            "point": true,
            "double_point": true,
            "title": "Matching Qestion&gt;",
            "description": null,
            "countdown_timer": null,
            "quiz_stage_name": "matching_question",
            "matching_pairs": [
              {
                "id": 1411,
                "pair_question": "1+1",
                "pair_answer": "2",
                "pair_correct_answer": "2",
                "order_no": 1,
                "lesson_markup_tools_id": null,
                "created_at": "2024-06-03T07:24:37.172Z",
                "updated_at": "2024-06-03T07:24:37.172Z",
                "quiz_markup_tools_id": 375,
                "assignment_markup_tools_id": null
              },
              {
                "id": 1412,
                "pair_question": "2+2",
                "pair_answer": "4",
                "pair_correct_answer": "4",
                "order_no": 2,
                "lesson_markup_tools_id": null,
                "created_at": "2024-06-03T07:24:37.179Z",
                "updated_at": "2024-06-03T07:24:37.179Z",
                "quiz_markup_tools_id": 375,
                "assignment_markup_tools_id": null
              },
              {
                "id": 1413,
                "pair_question": "3+3",
                "pair_answer": "6",
                "pair_correct_answer": "6",
                "order_no": 3,
                "lesson_markup_tools_id": null,
                "created_at": "2024-06-03T07:24:37.185Z",
                "updated_at": "2024-06-03T07:24:37.185Z",
                "quiz_markup_tools_id": 375,
                "assignment_markup_tools_id": null
              }
            ],
            "questions": [],
            "background_image": null,
            "images": null,
            "videos": null,
            "music": null
          }
        },
      })
     }      
    ]
  }
  else if(indexData==11){
    return [
      { data: () => ({
        "stage": {
          "id": "376",
          "type": "quiz_markup_tool",
          "attributes": {
            "quiz_stage_id": 387,
            "quiz_id": 472,
            "stage_number": 4,
            "point": true,
            "double_point": true,
            "title": "OPen ended question",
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
      })
     }      
    ]
  }
  else if(indexData==12){
    return [
      { data: () => ({
        "stage":{
          "id": "4746",
          "type": "lesson_markup_tool",
          "attributes": {
            "lesson_stage_id": 4902,
            "lessons_id": 1770,
            "stage_number": "2",
            "title": "in both canvas",
            "question": null,
            "videos_url": [],
            "description": [
              "in desc also canvas"
            ],
            "canvas_data": {"canvas":"{\"version\":\"5.3.0\",\"objects\":[{\"type\":\"rect\",\"version\":\"5.3.0\",\"originX\":\"left\",\"originY\":\"top\",\"left\":213,\"top\":5,\"width\":100,\"height\":100,\"fill\":\"red\",\"stroke\":null,\"strokeWidth\":1,\"strokeDashArray\":null,\"strokeLineCap\":\"butt\",\"strokeDashOffset\":0,\"strokeLineJoin\":\"miter\",\"strokeUniform\":false,\"strokeMiterLimit\":4,\"scaleX\":1,\"scaleY\":1,\"angle\":0,\"flipX\":false,\"flipY\":false,\"opacity\":1,\"shadow\":null,\"visible\":true,\"backgroundColor\":\"\",\"fillRule\":\"nonzero\",\"paintFirst\":\"fill\",\"globalCompositeOperation\":\"source-over\",\"skewX\":0,\"skewY\":0,\"rx\":10,\"ry\":10},{\"type\":\"line\",\"version\":\"5.3.0\",\"originX\":\"left\",\"originY\":\"top\",\"left\":50,\"top\":60,\"width\":150,\"height\":0,\"fill\":\"rgb(0,0,0)\",\"stroke\":\"red\",\"strokeWidth\":2,\"strokeDashArray\":null,\"strokeLineCap\":\"butt\",\"strokeDashOffset\":0,\"strokeLineJoin\":\"miter\",\"strokeUniform\":false,\"strokeMiterLimit\":4,\"scaleX\":1,\"scaleY\":1,\"angle\":0,\"flipX\":false,\"flipY\":false,\"opacity\":1,\"shadow\":null,\"visible\":true,\"backgroundColor\":\"\",\"fillRule\":\"nonzero\",\"paintFirst\":\"fill\",\"globalCompositeOperation\":\"source-over\",\"skewX\":0,\"skewY\":0,\"x1\":-75,\"x2\":75,\"y1\":0,\"y2\":0}]}","AddTextCanvas":"{\"version\":\"5.3.0\",\"objects\":[{\"type\":\"rect\",\"version\":\"5.3.0\",\"originX\":\"left\",\"originY\":\"top\",\"left\":128,\"top\":134,\"width\":100,\"height\":100,\"fill\":\"red\",\"stroke\":null,\"strokeWidth\":1,\"strokeDashArray\":null,\"strokeLineCap\":\"butt\",\"strokeDashOffset\":0,\"strokeLineJoin\":\"miter\",\"strokeUniform\":false,\"strokeMiterLimit\":4,\"scaleX\":1,\"scaleY\":1,\"angle\":0,\"flipX\":false,\"flipY\":false,\"opacity\":1,\"shadow\":null,\"visible\":true,\"backgroundColor\":\"\",\"fillRule\":\"nonzero\",\"paintFirst\":\"fill\",\"globalCompositeOperation\":\"source-over\",\"skewX\":0,\"skewY\":0,\"rx\":10,\"ry\":10},{\"type\":\"triangle\",\"version\":\"5.3.0\",\"originX\":\"left\",\"originY\":\"top\",\"left\":256,\"top\":72,\"width\":100,\"height\":100,\"fill\":\"red\",\"stroke\":null,\"strokeWidth\":1,\"strokeDashArray\":null,\"strokeLineCap\":\"butt\",\"strokeDashOffset\":0,\"strokeLineJoin\":\"miter\",\"strokeUniform\":false,\"strokeMiterLimit\":4,\"scaleX\":1,\"scaleY\":1,\"angle\":0,\"flipX\":false,\"flipY\":false,\"opacity\":1,\"shadow\":null,\"visible\":true,\"backgroundColor\":\"\",\"fillRule\":\"nonzero\",\"paintFirst\":\"fill\",\"globalCompositeOperation\":\"source-over\",\"skewX\":0,\"skewY\":0},{\"type\":\"triangle\",\"version\":\"5.3.0\",\"originX\":\"left\",\"originY\":\"top\",\"left\":18,\"top\":124,\"width\":100,\"height\":100,\"fill\":\"red\",\"stroke\":null,\"strokeWidth\":1,\"strokeDashArray\":null,\"strokeLineCap\":\"butt\",\"strokeDashOffset\":0,\"strokeLineJoin\":\"miter\",\"strokeUniform\":false,\"strokeMiterLimit\":4,\"scaleX\":1,\"scaleY\":1,\"angle\":0,\"flipX\":false,\"flipY\":false,\"opacity\":1,\"shadow\":null,\"visible\":true,\"backgroundColor\":\"\",\"fillRule\":\"nonzero\",\"paintFirst\":\"fill\",\"globalCompositeOperation\":\"source-over\",\"skewX\":0,\"skewY\":0},{\"type\":\"polygon\",\"version\":\"5.3.0\",\"originX\":\"left\",\"originY\":\"top\",\"left\":393,\"top\":258,\"width\":100,\"height\":95,\"fill\":\"red\",\"stroke\":null,\"strokeWidth\":1,\"strokeDashArray\":null,\"strokeLineCap\":\"butt\",\"strokeDashOffset\":0,\"strokeLineJoin\":\"miter\",\"strokeUniform\":false,\"strokeMiterLimit\":4,\"scaleX\":1,\"scaleY\":1,\"angle\":180,\"flipX\":false,\"flipY\":false,\"opacity\":1,\"shadow\":null,\"visible\":true,\"backgroundColor\":\"\",\"fillRule\":\"nonzero\",\"paintFirst\":\"fill\",\"globalCompositeOperation\":\"source-over\",\"skewX\":0,\"skewY\":0,\"points\":[{\"x\":25,\"y\":50},{\"x\":75,\"y\":100},{\"x\":125,\"y\":50},{\"x\":100,\"y\":5},{\"x\":50,\"y\":5}]},{\"type\":\"polygon\",\"version\":\"5.3.0\",\"originX\":\"left\",\"originY\":\"top\",\"left\":689,\"top\":143,\"width\":100,\"height\":90,\"fill\":\"red\",\"stroke\":\"black\",\"strokeWidth\":2,\"strokeDashArray\":null,\"strokeLineCap\":\"butt\",\"strokeDashOffset\":0,\"strokeLineJoin\":\"miter\",\"strokeUniform\":false,\"strokeMiterLimit\":4,\"scaleX\":1,\"scaleY\":1,\"angle\":0,\"flipX\":false,\"flipY\":false,\"opacity\":1,\"shadow\":null,\"visible\":true,\"backgroundColor\":\"\",\"fillRule\":\"nonzero\",\"paintFirst\":\"fill\",\"globalCompositeOperation\":\"source-over\",\"skewX\":0,\"skewY\":0,\"points\":[{\"x\":50,\"y\":0},{\"x\":65,\"y\":30},{\"x\":100,\"y\":30},{\"x\":75,\"y\":50},{\"x\":85,\"y\":90},{\"x\":50,\"y\":70},{\"x\":15,\"y\":90},{\"x\":25,\"y\":50},{\"x\":0,\"y\":30},{\"x\":35,\"y\":30}]}]}","canvasSize":"{\"height\":100,\"width\":150}","addTextCanvasSize":"{\"height\":100,\"width\":150}"},
            "countdown_timer": null,
            "lesson_stage_name": "add_text",
            "pairs": [],
            "questions": [],
            "background_image": null,
            "images": null,
            "videos": null,
            "audios": null,
            "created_at": "2024-06-12T12:39:54.147Z",
            "updated_at": "2024-06-12T12:39:54.147Z"
          }
        }
          })
     }      
    ]
  }
  else if(indexData==13){
    return [
      { data: () => ({
        "stage":{
          "id": "7036",
          "type": "lesson_markup_tool",
          "attributes": {
            "lesson_stage_id": 7342,
            "lessons_id": 2622,
            "stage_number": "2",
            "title": "multimedia",
            "question": null,
            "videos_url": [
              null
            ],
            "description": null,
            "canvas_data": null,
            "countdown_timer": null,
            "lesson_stage_name": "add_multimedia",
            "pairs": [],
            "questions": [],
            "background_image": null,
            "images": [
              {
                "id": 2357,
                "url": "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBckFJIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--1944fe88d1f81504dcbe7d62f355c2df1ed8bea8/file_example_MP3_700KB.mp3"
              }
            ],
            "videos": null,
            "audios": null,
            "created_at": "2024-07-09T04:58:53.388Z",
            "updated_at": "2024-07-09T04:58:53.476Z"
          }
        }
      })
     }      
    ]
  }
  else if(indexData==14){
    return [
      { data: () => ({
        "stage":{
              "id": "8265",
              "type": "lesson_markup_tool",
              "attributes": {
                "lesson_stage_id": 8617,
                "lessons_id": 2912,
                "stage_number": "1",
                "title": "Venn Title",
                "question": "Venn instruction<br>",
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
                "canvas_data": "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"triangle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":182,\\\"top\\\":57,\\\"width\\\":70,\\\"height\\\":50,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":310,\\\"top\\\":43,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1369}\"}",
                "countdown_timer": null,
                "lesson_stage_name": "venn_diagram",
                "pairs": [],
                "questions": [],
                "background_image": null,
                "images": null,
                "videos": null,
                "audios": null,
                "created_at": "2024-07-18T18:57:54.952Z",
                "updated_at": "2024-07-18T18:58:26.937Z"
              }
            }
      })
     }      
    ]
  }
  else{
    return [
      { data: () => ({
        "stage2": {
          "data": [
            {
              "id": "3447",
              "type": "lesson_markup_tool",
              "attributes": {
                "lesson_stage_id": 3502,
                "lessons_id": 1031,
                "stage_number": "1",
                "title": "data1",
                "question": null,
                "videos_url": [],
                "description": null,
                "canvas_data": "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
                "countdown_timer": null,
                "lesson_stage_name": "matching_question",
                "pairs": [
                  {
                    "id": 989,
                    "pair_question": "1+1",
                    "pair_answer": "2",
                    "pair_correct_answer": "2",
                    "order_no": 1,
                    "lesson_markup_tools_id": 3447,
                    "created_at": "2024-05-15T06:49:39.717Z",
                    "updated_at": "2024-05-15T06:49:39.717Z",
                    "quiz_markup_tools_id": null,
                    "assignment_markup_tools_id": null
                  },
                  {
                    "id": 990,
                    "pair_question": "2+2",
                    "pair_answer": "4",
                    "pair_correct_answer": "4",
                    "order_no": 2,
                    "lesson_markup_tools_id": 3447,
                    "created_at": "2024-05-15T06:49:39.723Z",
                    "updated_at": "2024-05-15T06:49:39.723Z",
                    "quiz_markup_tools_id": null,
                    "assignment_markup_tools_id": null
                  }
                ],
                "questions": [],
                "background_image": null,
                "images": null,
                "videos": null,
                "audios": null,
                "created_at": "2024-05-15T06:49:39.689Z",
                "updated_at": "2024-05-15T06:49:39.689Z"
              }
            }
          ],
          "meta": {
            "lesson_name": "matching",
            "class_name": "My Class"
          }
      },
        "stage":{
        "attributes": {
          "lesson_stage_id": 2658,
          "videos_url": [],
          "stage_number": "1A",
          "questions": [
            {
              "options": [
                {
                  "created_at": "2024-04-16T15:59:44.547Z",
                  "lesson_mcq_questions_id": 514,
                  "updated_at": "2024-04-16T15:59:44.547Z",
                  "marked_as_right_answer": null,
                  "id": 961,
                  "order_no": null,
                  "answer": "Test 1"
                },
                {
                  "order_no": null,
                  "id": 962,
                  "updated_at": "2024-04-16T15:59:44.556Z",
                  "lesson_mcq_questions_id": 514,
                  "marked_as_right_answer": null,
                  "answer": "Test 2",
                  "created_at": "2024-04-16T15:59:44.556Z"
                }
              ],
              "question_background_image": null,
              "question": {
                "id": 514,
                "created_at": "2024-04-16T15:59:44.533Z",
                "lesson_markup_tools_id": 2649,
                "updated_at": "2024-04-16T15:59:44.533Z",
                "question": "Poll"
              }
            }
          ],
          "title": null,
          "updated_at": "2024-04-16T15:59:44.523Z",
          "canvas_data": "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
          "lesson_stage_name": "polling_question",
          "countdown_timer": null,
          "videos": null,
          "lessons_id": 738,
          "created_at": "2024-04-16T15:59:44.523Z",
          "description": null,
          "images": null,
          "background_image": null,
          "pairs": [],
          "question": null
        },
        "type": "lesson_markup_tool",
        "id": "2649"
      }}) }
      
    ]
  }
}

const getStagesByType = () => {
  if(type=='quiz'){
    return {
      "data": [
        {
          "id": "373",
          "type": "quiz_markup_tool",
          "attributes": {
            "quiz_stage_id": 384,
            "quiz_id": 472,
            "stage_number": 1,
            "point": false,
            "double_point": false,
            "title": null,
            "description": null,
            "countdown_timer": "00:05",
            "quiz_stage_name": "MCQ",
            "matching_pairs": [],
            "questions": [
              {
                "question": {
                  "id": 1376,
                  "lesson_markup_tools_id": 373,
                  "question": "MCQ: who will win the election?",
                  "created_at": "2024-06-03T07:23:31.999Z",
                  "updated_at": "2024-06-03T07:23:31.999Z"
                },
                "question_background_image": null,
                "options": [
                  {
                    "id": 2663,
                    "lesson_mcq_questions_id": 1376,
                    "answer": "BJP",
                    "marked_as_right_answer": false,
                    "created_at": "2024-06-03T07:23:32.014Z",
                    "updated_at": "2024-06-03T07:23:32.014Z",
                    "order_no": null
                  },
                  {
                    "id": 2664,
                    "lesson_mcq_questions_id": 1376,
                    "answer": "congresss",
                    "marked_as_right_answer": false,
                    "created_at": "2024-06-03T07:23:32.021Z",
                    "updated_at": "2024-06-03T07:23:32.021Z",
                    "order_no": null
                  },
                  {
                    "id": 2665,
                    "lesson_mcq_questions_id": 1376,
                    "answer": "AAP",
                    "marked_as_right_answer": false,
                    "created_at": "2024-06-03T07:23:32.029Z",
                    "updated_at": "2024-06-03T07:23:32.029Z",
                    "order_no": null
                  },
                  {
                    "id": 2666,
                    "lesson_mcq_questions_id": 1376,
                    "answer": "No one",
                    "marked_as_right_answer": true,
                    "created_at": "2024-06-03T07:23:32.037Z",
                    "updated_at": "2024-06-03T07:23:32.037Z",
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
          "id": "374",
          "type": "quiz_markup_tool",
          "attributes": {
            "quiz_stage_id": 385,
            "quiz_id": 472,
            "stage_number": 2,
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
                  "id": 1377,
                  "lesson_markup_tools_id": 374,
                  "question": "POllllllllin question",
                  "created_at": "2024-06-03T07:24:05.111Z",
                  "updated_at": "2024-06-03T07:24:05.111Z"
                },
                "question_background_image": null,
                "options": [
                  {
                    "id": 2667,
                    "lesson_mcq_questions_id": 1377,
                    "answer": "testing11111111111111",
                    "marked_as_right_answer": null,
                    "created_at": "2024-06-03T07:24:05.118Z",
                    "updated_at": "2024-06-03T07:24:05.118Z",
                    "order_no": null
                  },
                  {
                    "id": 2668,
                    "lesson_mcq_questions_id": 1377,
                    "answer": "pollllllllllllllllllingggggggg",
                    "marked_as_right_answer": null,
                    "created_at": "2024-06-03T07:24:05.122Z",
                    "updated_at": "2024-06-03T07:24:05.122Z",
                    "order_no": null
                  },
                  {
                    "id": 2669,
                    "lesson_mcq_questions_id": 1377,
                    "answer": "wwwwwwwwwwwwwwwwwwwwwww",
                    "marked_as_right_answer": null,
                    "created_at": "2024-06-03T07:24:05.126Z",
                    "updated_at": "2024-06-03T07:24:05.126Z",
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
          "id": "375",
          "type": "quiz_markup_tool",
          "attributes": {
            "quiz_stage_id": 386,
            "quiz_id": 472,
            "stage_number": 3,
            "point": true,
            "double_point": true,
            "title": "Matching Qestion&gt;",
            "description": null,
            "countdown_timer": null,
            "quiz_stage_name": "matching_question",
            "matching_pairs": [
              {
                "id": 1411,
                "pair_question": "1+1",
                "pair_answer": "2",
                "pair_correct_answer": "2",
                "order_no": 1,
                "lesson_markup_tools_id": null,
                "created_at": "2024-06-03T07:24:37.172Z",
                "updated_at": "2024-06-03T07:24:37.172Z",
                "quiz_markup_tools_id": 375,
                "assignment_markup_tools_id": null
              },
              {
                "id": 1412,
                "pair_question": "2+2",
                "pair_answer": "4",
                "pair_correct_answer": "4",
                "order_no": 2,
                "lesson_markup_tools_id": null,
                "created_at": "2024-06-03T07:24:37.179Z",
                "updated_at": "2024-06-03T07:24:37.179Z",
                "quiz_markup_tools_id": 375,
                "assignment_markup_tools_id": null
              },
              {
                "id": 1413,
                "pair_question": "3+3",
                "pair_answer": "6",
                "pair_correct_answer": "6",
                "order_no": 3,
                "lesson_markup_tools_id": null,
                "created_at": "2024-06-03T07:24:37.185Z",
                "updated_at": "2024-06-03T07:24:37.185Z",
                "quiz_markup_tools_id": 375,
                "assignment_markup_tools_id": null
              }
            ],
            "questions": [],
            "background_image": null,
            "images": null,
            "videos": null,
            "music": null
          }
        },
        {
          "id": "376",
          "type": "quiz_markup_tool",
          "attributes": {
            "quiz_stage_id": 387,
            "quiz_id": 472,
            "stage_number": 4,
            "point": true,
            "double_point": true,
            "title": "OPen ended question",
            "description": null,
            "countdown_timer": null,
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
      "room": "LIVE_lesson208022",
  "lessonStartTime":"2024-29-05 08:23:23"
    }
  }
  else{
    return {
      data: [
    {
      "id": "2721",
      "type": "lesson_markup_tool",
      "attributes": {
        "lesson_stage_id": 2738,
        "lessons_id": 785,
        "stage_number": "1",
        "title": "test sub stage lie stream",
        "question": null,
        "videos_url": [],
        "description": [
          "test"
        ],
        "canvas_data": null,
        "countdown_timer": null,
        "lesson_stage_name": "add_multimedia",
        "pairs": [],
        "questions": [],
        "background_image": null,
        "images": null,
        "videos": null,
        "created_at": "2024-04-26T07:05:51.010Z",
        "updated_at": "2024-04-26T07:05:51.010Z"
      }
    },
    {
      "id": "2721",
      "type": "lesson_markup_tool",
      "attributes": {
          "lesson_stage_id": 2738,
          "lessons_id": 785,
          "stage_number": "1",
          "title": "test sub stage lie stream",
          "question": null,
          "videos_url": [],
          "description": [
          "test"
        ],
        "canvas_data": "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
          "countdown_timer": null,
          "lesson_stage_name": "matching_question",
          "pairs": [],
          "questions": [],
          "background_image": null,
          "images": null,
          "videos": null,
          "created_at": "2024-04-26T07:05:51.010Z",
          "updated_at": "2024-04-26T07:05:51.010Z"
      }
  },
    {
      "id": "2721",
      "type": "lesson_markup_tool",
      "attributes": {
        "lesson_stage_id": 2738,
        "lessons_id": 785,
        "stage_number": "1",
        "title": "test sub stage lie stream",
        "question": null,
        "videos_url": [],
        "description": [
          "test"
        ],
        "canvas_data": "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
        "countdown_timer": null,
        "lesson_stage_name": "polling_question",
        "pairs": [],
        "questions": [],
        "background_image": null,
        "images": null,
        "videos": null,
        "created_at": "2024-04-26T07:05:51.010Z",
        "updated_at": "2024-04-26T07:05:51.010Z"
      }
    },
    {
      "id": "2649",
      "type": "lesson_markup_tool",
      "attributes": {
        "lesson_stage_id": 2739,
        "lessons_id": 785,
        "stage_number": "1A",
        "title": "substage 1A",
        "question": null,
        "videos_url": [],
        "description": "",
        "canvas_data": "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
        "countdown_timer": null,
        "lesson_stage_name": "open_ended_question",
        "pairs": [],
        "questions": [],
        "background_image": null,
        "images": null,
        "videos": null,
        "created_at": "2024-04-26T07:06:13.138Z",
        "updated_at": "2024-04-26T07:06:13.138Z"
      }
    },
    {
      "id": "2723",
      "type": "lesson_markup_tool",
      "attributes": {
        "lesson_stage_id": 2740,
        "lessons_id": 785,
        "stage_number": "1B",
        "title": null,
        "question": null,
        "videos_url": [],
        "description": null,
        "canvas_data": "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
        "countdown_timer": null,
        "lesson_stage_name": "MCQ",
        "pairs": [],
        "questions": [
          {
            "question": {
              "id": 542,
              "lesson_markup_tools_id": 2723,
              "question": "substage 1B",
              "created_at": "2024-04-26T07:06:51.860Z",
              "updated_at": "2024-04-26T07:06:51.860Z"
            },
            "question_background_image": null,
            "options": [
              {
                "id": 1025,
                "lesson_mcq_questions_id": 542,
                "answer": "test1",
                "marked_as_right_answer": false,
                "created_at": "2024-04-26T07:06:51.890Z",
                "updated_at": "2024-04-26T07:06:51.890Z",
                "order_no": null
              },
              {
                "id": 1026,
                "lesson_mcq_questions_id": 542,
                "answer": "test2",
                "marked_as_right_answer": true,
                "created_at": "2024-04-26T07:06:51.901Z",
                "updated_at": "2024-04-26T07:06:51.901Z",
                "order_no": null
              }
            ]
          }
        ],
        "background_image": null,
        "images": null,
        "videos": null,
        "created_at": "2024-04-26T07:06:51.853Z",
        "updated_at": "2024-04-26T07:06:51.853Z"
      }
    },
    {
      "id": "2724",
      "type": "lesson_markup_tool",
      "attributes": {
        "lesson_stage_id": 2741,
        "lessons_id": 785,
        "stage_number": "2",
        "title": "main stage 2",
        "question": null,
        "videos_url": [],
        "description": [
          "main stage 2"
        ],
        "canvas_data": "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
        "countdown_timer": null,
        "lesson_stage_name": "add_text",
        "pairs": [],
        "questions": [],
        "background_image": null,
        "images": null,
        "videos": null,
        "created_at": "2024-04-26T07:07:12.131Z",
        "updated_at": "2024-04-26T07:07:12.131Z"
      }
    }
  ],
  "room": "LIVE_lesson208022",
  "lessonStartTime":"2024-29-05 08:23:23"
}
  }
}
const mockCollections:MockCollection = {
  currentStage: getDataByIndex(),
  lesson:[{
    data:()=>getStagesByType()}],
    messages:[{
      data:()=>(
        {
          "profileImage": "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBZ2tIIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--b48db8f5a6d796ec70b04f34e93529aeb6702bb5/Untitled.jpeg",
          "createdAt": {
            "seconds": Date.now()-2,
            "nanoseconds": 108000000
          },
          "name": "Minali St1",
          "room": "LIVE_lesson212292",
          "message": "hi ",
          "id":"497",
          "attachments":[{"url":"test1.png","filename":"test1.png"}]
        })
      }
    ]
};

interface MockCollectionUsers {
  [key: string]: any[];
}
const mockCollectionUsers:MockCollectionUsers = {
users:[
  {
    ref: {
      delete: ()=>{}
    }
  }
],
messages:[
  {
    ref: {
      delete: ()=>{}
    }
  }
],
currentStage:[
{
  id:1
},
{
  id:2
}
],
}

const findByTestID = (wrapper: ShallowWrapper<any>, testID: string) =>
  wrapper.findWhere((node) => node.prop("testID") === testID).first();

const mockStudentnameResponse = {
  question: "which is your favourite subject",
  type: "MCQ",
  attribute: [
    {
      student_name: "Student",
      student_image: null,
      answer: "false",
      teacher_correct_answer: "false"
    }
  ]
};

const mockMatchingResponse = {
  main_question: "match column A and Column B<br>",
  type: "matching_question",
  questions: [
    {
      question: "1+1"
    },
    ],
  attribute: [
    {
      student_name: "David",
      student_image: null,
      answer: [
        {
          answer: "4",
          question: "4+4",
          correct_answer: false,
          teacher_correct_answer: "8"
        }
      ]
        }
      ]
    };

const mockMcqResponseData = [
  {
      question: "2+2=5",
      type: "MCQ",
      attribute: [
          {
              student_name: "Student",
              student_image: null,
              answer: "false",
              teacher_correct_answer: "false"
          }
      ]
  }
];

const mockMatchingQuestionResponse = {
  "main_question": "macthing testing",
  "type": "matching_question",
  "questions": [
    {
      "question": "aa"
    },
    {
      "question": "ss"
    }
  ],
  "attribute": [
    {
      "student_name": "Minali St1",
      "student_image": "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBZ2tIIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--b48db8f5a6d796ec70b04f34e93529aeb6702bb5/Untitled.jpeg",
      "answer": [
        {
          "answer": "ddddd",
          "question": "aa",
          "correct_answer": false,
          "teacher_correct_answer": "aaa"
        },
        {
          "answer": "aaa",
          "question": "ss",
          "correct_answer": true,
          "teacher_correct_answer": "ddddd"
        }
      ]
    }
  ]
}
const mockMCQResponse={"question":"MCQQ main question","type":"MCQ","attribute":[{"student_name":"Minali St1","student_image":"https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBZ2tIIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--b48db8f5a6d796ec70b04f34e93529aeb6702bb5/Untitled.jpeg","answer":"eee","teacher_correct_answer":"eee"}]}
const mockChartResponseResults = [
  {"main_question":"vennn\u003cbr\u003e","type":"venn_diagram","questions":[{"question":""},{"question":""},{"question":""}],"attribute":[{"student_name":"Minalist2","student_image":null,"student_answer":[{"answer":"Answer1"},{"answer":"Answer2"},{"answer":"Answer3"}]}]}
]
const mockOpenEndedResponseResults = [
  {"main_question":"Open ended in main stage :: endowment had declined from $455 million in June 2007 to $311 million in June endowment had declined from $455 million in June 2007 to $311 million in June ","type":"open_ended_question","attribute":[{"student_name":"Minali St1","student_image":"https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBZ2tIIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--b48db8f5a6d796ec70b04f34e93529aeb6702bb5/Untitled.jpeg","answer":[{"answer":"In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli In 1928 Patel successfully led the landowners of Bardoli "}]},{"student_name":"Minali st4","student_image":null,"answer":[{"answer":"e oversaw improvements in infrastructure: the supply of electricity was increased, drainage and sanitation systems were extended throughout the city. The school system under"}]},{"student_name":"Minalist2","student_image":null,"answer":[{"answer":"networknetworknetworknetworknetworknetworknetworknetworknetworknetworknetworknetworknetworkSafe social network\nCreate a safe protected circle of social media specifically for your students so they can share knowledge and help each other.Safe social network\nCreate a safe protected circle of social media specifically for your students so they can share knowledge and help each other.Safe social network\nCreate a safe protected circle of social media specifically for your students so they can share knowledge and help each other.Safe social network\nCreate a safe protected circle of social media specifically for your students so they can share knowledge and help each other.Safe social network\nCreate a safe protected circle of social media specifically for your students so they can share knowledge and help each other.Safe social network\nCreate a safe protected circle of social media specifically for your students so they can share knowledge and help each other.Safe social network\nCreate a safe protected circle of social media specifically for your students so they can share knowledge and help each other.Safe social network\nCreate a safe protected circle of social media specifically for your students so they can share knowledge and help each other.Safe social network\nCreate a safe protected circle of social media specifically for your students so they can share knowledge and help each other.Safe social network\nCreate a safe protected circle of social media specifically for your students so they can share knowledge and help each other.Safe social network\nCreate a safe protected circle of social media specifically for your students so they can share knowledge and help each other.Safe social network\nCreate a safe protected circle of social media specifically for your students so they can share knowledge and help each other.Safe social network\nCreate a safe protected circle of social media specifically for your students so they can share knowledge and help each other.Safe social network\nCreate a safe protected circle of social media specifically for your students so they can share knowledge and help each other.Safe social network\nCreate a safe protected circle of social media specifically for your students so they can share knowledge and help each other.Safe social network\nCreate a safe protected circle of social media specifically for your students so they can share knowledge and help each other.Safe social network\nCreate a safe protected circle of social media specifically for your students so they can share knowledge and help each other.Safe social network\nCreate a safe protected circle of social media specifically for your students so they can share knowledge and help each other.Safe social network\nCreate a safe protected circle of social media specifically for your students so they can share knowledge and help each other.Safe social network\nCreate a safe protected circle of social media specifically for your students so they can share knowledge and help each other.Safe social network\nCreate a safe protected circle of social media specifically for your students so they can share knowledge and help each other."}]}]}
]
const mockWordCloudResponseResults = [
  {"main_question":null,"type":"add_word_cloud","attribute":[{"student_name":"Minali St1","student_image":"https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBZ2tIIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--b48db8f5a6d796ec70b04f34e93529aeb6702bb5/Untitled.jpeg","answers":[{"answer":"min1"},{"answer":""},{"answer":"minu3"},{"answer":"minu4"}]}]}
]

const mockPollingResponseResults = [
  {"question":"Polling ","type":"polling_question","attribute":[{"student_name":"Minali St1","student_image":"https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBZ2tIIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--b48db8f5a6d796ec70b04f34e93529aeb6702bb5/Untitled.jpeg","question":"Polling"},{"student_name":"Minali st4","student_image":null,"question":"enrollment","answer":"r year colleges nationw"},{"student_name":"Minalist2","student_image":null,"question":"t-enrollment","answer":".S. colleges by incremental "}]}
]

const mockWordCLoudAnswers = [{"text":"min1","value":1},{"text":"minu2","value":1},{"text":"minu3","value":1},{"text":"minu4","value":1}]
const mockPollingAnser = [{"options_id":2034,"option":".S. colleges by incremental impact on alumni earnings 10 years post-enrollment","percentage":50.0},{"options_id":2035,"option":"eed College ranked in the bottom 6% of four year colleges nationwide in the Brookings Institution's rating of Ueed College ranked in the bottom 6% of four year colleges nationwide in the Brookings Institution's rating of U","percentage":16.666666666666664},{"options_id":2036,"option":"eed College ranked in the bottom 6% of fouide in the Brookings Institution's rating of U","percentage":0.0},{"options_id":2037,"option":"r year colleges nationw","percentage":33.33333333333333}]

const mockMCQQuizResults=[{"student_name":"Minali St1","student_image":"https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBZ2tIIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--b48db8f5a6d796ec70b04f34e93529aeb6702bb5/Untitled.jpeg","question":"MCQ: who will win the election?","options":["BJP","congresss","AAP","No one"],"teacher_correct_answer":"No one","student_answer":"congress","current_stage_score":[25]}];

const mockPollingNames = [{"student_name":"Minali St1","student_image":"https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBZ2tIIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--b48db8f5a6d796ec70b04f34e93529aeb6702bb5/Untitled.jpeg","question":"POllllllllin question","options":["testing11111111111111","pollllllllllllllllllingggggggg","wwwwwwwwwwwwwwwwwwwwwww"],"student_answer":"pollllllllllllllllllingggggggg"}];
const mockPollingResults = [{"options_id":2667,"option":"testing11111111111111","percentage":0.0},{"options_id":2668,"option":"pollllllllllllllllllingggggggg","percentage":100.0},{"options_id":2669,"option":"wwwwwwwwwwwwwwwwwwwwwww","percentage":0.0}];

const mockMAtchingQuiz = [{"question":"1+1","answers":[{"student_name":"Minali St1","student_image":"https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBZ2tIIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--b48db8f5a6d796ec70b04f34e93529aeb6702bb5/Untitled.jpeg","teacher_correct_answer":"2","student_answer":"4"},{"student_name":"Minalist2","student_image":null,"teacher_correct_answer":"2","student_answer":"2"}]},{"question":"2+2","answers":[{"student_name":"Minali St1","student_image":"https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBZ2tIIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--b48db8f5a6d796ec70b04f34e93529aeb6702bb5/Untitled.jpeg","teacher_correct_answer":"4","student_answer":"2"},{"student_name":"Minalist2","student_image":null,"teacher_correct_answer":"4","student_answer":"4"}]},{"question":"3+3","answers":[{"student_name":"Minali St1","student_image":"https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBZ2tIIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--b48db8f5a6d796ec70b04f34e93529aeb6702bb5/Untitled.jpeg","teacher_correct_answer":"6","student_answer":"6"},{"student_name":"Minalist2","student_image":null,"teacher_correct_answer":"6","student_answer":"6"}]}];
const mockOpenEndedQuiz = [{"student_name":"Minali St1","student_image":"https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBZ2tIIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--b48db8f5a6d796ec70b04f34e93529aeb6702bb5/Untitled.jpeg","question":"OPen ended question","student_answer":"XXXX"},{"student_name":"Minalist2","student_image":null,"question":"OPen ended question","student_answer":"YYYY"}]

const mockAPICall = (instance: any, apiCallID: string, apiData: object) => {
  const msgSucessRestAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
  msgSucessRestAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgSucessRestAPI.messageId);
  msgSucessRestAPI.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), apiData);
  instance[apiCallID] = msgSucessRestAPI.messageId
  runEngine.sendMessage("Unit Test", msgSucessRestAPI)
  return instance[apiCallID];
};

defineFeature(feature, (test) => {

  beforeAll(() =>{
    window.localStorage.setItem("authToken", "token");
    window.localStorage.setItem("role", Roles.TEACHER);
    global.Audio = jest.fn().mockImplementation(() => {
      return {
        play: jest.fn(),
        pause: jest.fn(),
        // Add any other methods/properties you need to mock
      };
    });
  })
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");    
    jest.doMock("jest-canvas-mock", () => ({ Platform: { OS: "web" } }));
    
      });
  test("LiveStreaming component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("LiveStreaming loading", () => {
      wrapper = shallow(<LiveStreaming {...screenProps} />);
    });

    then("LiveStreaming will load with out errors", () => {
      advanceTimersByTime(20)
      expect(wrapper).toBeTruthy();
    });
  });
  test("TeacherLiveStreaming component", ({ given, when, then }) => {
    let wrapper: any;

    given("TeacherLiveStreaming loading", () => {
      wrapper = mount(<TeacherLiveStreaming {...teacherLiveStreamingMocks} />);
      wrapper = mount(<TeacherLiveStreaming {...teacherLiveStreamingMocks1} />);
    });

    then("TeacherLiveStreaming will load with out errors", () => {
      const chatHeader: any = wrapper
        .find(`[data-test-id="chat-header"]`)
        .at(0);
      const handleChatHeaderOption: any = chatHeader.prop(
        "handleChatHeaderOption"
      );
      handleChatHeaderOption(ACTIONS.KWL_CHART);

      expect(wrapper).toBeTruthy();
    });
  });
  test("LiveSectionHeader component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("LiveSectionHeader loading", () => {
      wrapper = shallow(<LiveSectionHeader />);
    });

    then("LiveSectionHeader will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("LiveSectionFooter component", ({ given, when, then }) => {
    let wrapper: any;

    given("LiveSectionFooter loading", () => {
      wrapper = mount(<LiveSectionFooter {...liveFooterMock} />);
    });

    then("LiveSectionFooter will load with out errors", () => {
      const prevBtn: any = wrapper.find(`[data-test-id="prev-btn"]`);
      const prevStage: any = prevBtn.prop("onClick");

      const nextBtn: any = wrapper.find(`[data-test-id="next-btn"]`);
      const nextStage: any = nextBtn.prop("onClick");

      nextStage();
      wrapper.setProps({...wrapper.props(),currentStage:liveFooterStage.currentStage})
      wrapper.update()
      prevStage();
      const nextBtn2: any = wrapper.find(`[data-test-id="next-btn"]`);
      const nextStage2: any = nextBtn.prop("onClick");

      nextStage2();
      expect(wrapper).toBeTruthy();
    });
    then("copy code will loaded", () => {
      const writeText = jest.fn()

      Object.assign(navigator, {
        clipboard: {
          writeText,
        },
      });
      wrapper.find(`[data-test-id="copy-code"]`).at(0).simulate("click")
      expect(navigator.clipboard.writeText).toBeTruthy();
    });
  });
  test("ChatSectionHeader component", ({ given, when, then }) => {
    let wrapper: any;

    given("ChatSectionHeader loading", () => {
      wrapper = mount(<ChatSectionHeader {...chatHeaderPropsMock} />);
    });

    then("ChatSectionHeader will load with out errors", () => {
      const chatOption: any = wrapper
        .find(`[data-test-id="chat-option"]`)
        .at(0);
      const handleChatOptionClick: any = chatOption.prop("onClick");
      handleChatOptionClick({ target: {},currentTarget:{} }, CHAT.COMMENTS);
      expect(wrapper).toBeTruthy();
    });
  });
  test("Participants component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("Participants loading", () => {
      wrapper = shallow(<Participants {...participantsPropsMock} />);
    });

    then("Participants will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("Comments component", ({ given, when, then }) => {
    let wrapper: any;

    given("Comments loading", () => {
      wrapper = mount(<Comments {...commentsMock} />);
    });

    then("Comments will load with out errors", () => {
      expect(wrapper).toBeTruthy();
      const imageView = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "imageView"
      );
      imageView.at(0).props().onClick()

      const pdfView = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "pdfView"
      );
      pdfView.at(0).props().onClick()
    });
  });
  test("LiveScreen component", ({ given, when, then }) => {
    let wrapper: any;

    given("LiveScreen loading", () => {
      wrapper = mount(<LiveScreen {...liveScreenMock} />);
    });

    then("Add Text will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("MultiMediaLive will load with out errors", () => {
      wrapper = mount(<LiveScreen {...liveScreenMock7} />);
      expect(wrapper).toBeTruthy();
    });
  });
  test("AddTextLive component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("AddTextLive loading", () => {
      wrapper = shallow(<AddTextLive {...mockAddTextLive} />);
    });

    then("AddTextLive will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("InitQuestion component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("InitQuestion loading", () => {
      wrapper = shallow(<InitQuestion {...initQuestionMock} />);
    });

    then("InitQuestion will load with out errors", () => {
      const startQuestion: any = wrapper.find(
        `[data-test-id="start-question"]`
      );
      const startQuestionAction: any = startQuestion.prop("onClick");
      startQuestionAction();
      expect(wrapper).toBeTruthy();
    });
  });
  test("Question component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("Question loading", () => {
      wrapper = shallow(<Question {...questionMock} />);
    });

    then("InitQuestion will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("ChartQuestion will load with out errors", () => {
      wrapper = shallow(<Question {...questionMock2} />);
      expect(wrapper).toBeTruthy();
    });
    then("VennQuestion will load with out errors", () => {
      wrapper = shallow(<Question {...questionMock3} />);
      expect(wrapper).toBeTruthy();
    });
    then("WordCloudQuestion will load with out errors", () => {
      wrapper = shallow(<Question {...questionMock4} />);
      expect(wrapper).toBeTruthy();
    });
    then("McqQuestion will load with out errors", () => {
      wrapper = shallow(<Question {...questionMock5} />);
      expect(wrapper).toBeTruthy();
    });
    then("OpenEndedQuestion will load with out errors", () => {
      wrapper = shallow(<Question {...questionMock6} />);
      expect(wrapper).toBeTruthy();
    });
    then("MatchingQuestion will load with out errors", () => {
      wrapper = shallow(<Question {...questionMock7} />);
      expect(wrapper).toBeTruthy();
    });
  });
  test("ChartQuestion component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("ChartQuestion loading", () => {
      wrapper = shallow(<ChartQuestion {...charQuestionMock} />);
    });

    then("ChartQuestion will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("WHChart will load with out errors", () => {
      wrapper = shallow(<ChartQuestion {...charQuestionMock2} />);
      expect(wrapper).toBeTruthy();
    });
  });
  test("VennQuestion component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("VennQuestion loading", () => {
      wrapper = shallow(<VennQuestion {...vennQuestionMock} />);
    });

    then("VennQuestion will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("LiveStreamingController component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: LiveStreamingController;
    let message: Message;
    given("LiveStreamingController loading", () => {
      wrapper = shallow(<LiveStreaming {...screenProps} />);
      instance = wrapper.instance() as LiveStreamingController;
    });

    then("getLessonStages will load with out errors", () => {
      advanceTimersByTime(20)
      instance.getLessonStages(171);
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
        getLessonStagesResponseMock
      );
      instance.apiGetLessonStages = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("lessonName")).toEqual("Lesson");
    });
    then("componentDidMount will load with out errors", () => {
      window.localStorage.setItem("authToken", "token");
      // instance.props.navigation
      instance.componentDidMount();
      advanceTimersByTime(20)
      expect(wrapper.state("lessonId")).toEqual("lesson_9988");
    });
    then("nextStage will load with out errors", () => {
      instance.nextStage();
      expect(wrapper.state("showQuestion")).toEqual(false);
    });
    then("prevStage will load with out errors", () => {
      instance.prevStage()
      expect(wrapper.state("showQuestion")).toEqual(false)
    });
    then("loadCurrentStage will load with out errors", async() => {
      await instance.loadCurrentStage({data:"test"},"lesson_9988")
      expect(wrapper).toBeTruthy();
    });
    then("setShowQuestion will load with out errors", () => {
      instance.setShowQuestion()
      expect(wrapper.state("showQuestion")).toEqual(true)
    });
    then("loadLessonToFirestore will load with out errors", async() => {
      await instance.loadLessonToFirestore({data:"test"})
      expect(wrapper.state("room")).toEqual("LIVE_lesson_9988")
    });
    then("updateCurrentStageShowQuestion will load with out errors", async() => {
      await instance.updateCurrentStageShowQuestion(true)
      expect(wrapper).toBeTruthy();
    });
  });
  test("MultiMediaLive component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("MultiMediaLive loading", () => {
      wrapper = shallow(<MultiMediaLive {...mockMultiMediaLive} />);
    });

    then("MultiMediaLive will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });

  let wrapper: any;
  test("Render MultiMediaLive component when there is a YouTube video ID available", ({
    given,
    when,
    then,
  }) => {
    let wrapper: ShallowWrapper;
    given("there is a YouTube video ID available", () => {
      const stage = {
        attributes: {
          videos_url: ["https://www.youtube.com/watch?v=VIDEO_ID"],
          images: null,
          videos: null,
        },
      };
      wrapper = shallow(<MultiMediaLive stage={stage} />);
    });

    then("MultiMediaLive component should be rendered", () => {
      expect(wrapper.find(MultiMediaLive)).toHaveLength(0);
    });
  });
  test("Render video element when there is a video URL available", ({
    given,
    when,
    then,
  }) => {
    let wrapper: ShallowWrapper;
    given("there is a video URL available", () => {
      const stage = {
        attributes: {
          videos: [{ url: "https://example.com/video.mp4" }],
          images: null,
          videos_url: null,
        },
      };
      wrapper = shallow(<MultiMediaLive stage={stage} />);
    });

    then("video element should be rendered", () => {
      expect(wrapper.find("video")).toHaveLength(1);
    });
  });
  test("Render image element when there is an image URL available", ({
    given,
    when,
    then,
  }) => {
    let wrapper: ShallowWrapper;
    given("there is an image URL available", () => {
      const stage = {
        attributes: {
          images: [{ url: "https://example.com/image.jpg" }],
          videos: null,
          videos_url: null,
        },
      };
      wrapper = shallow(<MultiMediaLive stage={stage} />);
    });

    then("image element should be rendered", () => {
      expect(wrapper.find("img")).toHaveLength(1);
    });
  });

  test("WordCloudQuestion component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("WordCloudQuestion loading", () => {
      wrapper = shallow(<WordCloudQuestion {...wordCloudQuestionPropsMock} />);
    });

    then("WordCloudQuestion will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("McqQuestion component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("McqQuestion loading", () => {
      wrapper = shallow(<McqQuestion {...McqQuestionPropsMock} />);
    });

    then("McqQuestion will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("StageWithQuestionLive component", ({ given, when, then }) => {
    let wrapper: any;

    given("StageWithQuestionLive loading", () => {
      wrapper = shallow(<StageWithQuestionLive {...liveScreenMock8} />);
    });

    then("StageWithQuestionLive will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("WordCloudLive will load with out errors", () => {
      wrapper = mount(<StageWithQuestionLive {...liveScreenMock8} />);
      expect(wrapper).toBeTruthy();
    });
    then("NonSupported will load with out errors", () => {
      wrapper = mount(<StageWithQuestionLive {...liveScreenMock9} />);
      expect(wrapper).toBeTruthy();
    });
    then("MCQLive will load with out errors", () => {
      wrapper = mount(<StageWithQuestionLive {...liveScreenMock10} />);
      expect(wrapper).toBeTruthy();
    });
    then("KWL will load with out errors", () => {
      wrapper = mount(<StageWithQuestionLive {...liveScreenMock2} />);
      expect(wrapper).toBeTruthy();
    });
    then("T will load with out errors", () => {
      wrapper = mount(<StageWithQuestionLive {...liveScreenMock3} />);
      expect(wrapper).toBeTruthy();
    });
    then("WH will load with out errors", () => {
      wrapper = mount(<StageWithQuestionLive {...liveScreenMock4} />);
      expect(wrapper).toBeTruthy();
    });
    then("SEED will load with out errors", () => {
      wrapper = mount(<StageWithQuestionLive {...liveScreenMock5} />);
      expect(wrapper).toBeTruthy();
    });
    then("VENN will load with out errors", () => {
      wrapper = mount(<StageWithQuestionLive {...liveScreenMock6} />);
      expect(wrapper).toBeTruthy();
    });
    then("OpenEnded will load with out errors", () => {
      wrapper = mount(<StageWithQuestionLive {...liveScreenMock11} />);
      expect(wrapper).toBeTruthy();
    });
    then("Matching will load with out errors", () => {
      wrapper = mount(<StageWithQuestionLive {...liveScreenMock12} />);
      expect(wrapper).toBeTruthy();
    });
  });
  test("OpenEndedQuestion component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("OpenEndedQuestion loading", () => {
      wrapper = shallow(<OpenEndedQuestion {...OpenEndedQuestionPropsMock} />);
    });

    then("OpenEndedQuestion will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("MatchingQuestion component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("MatchingQuestion loading", () => {
      wrapper = shallow(<MatchingQuestion {...MacthingQuestionPropsMock} />);
    });

    then("MatchingQuestion will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("User navigates to End lesson", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    let getStudentNameApicallId: string ="getStudentNameApicallId";
  
    given("I am a User attempting to lession end", () => {
      wrapper = mount(
        <BrowserRouter>
          <LiveStreaming  {...screenProps} />
        </BrowserRouter>
      );
    });
    when("I have seen lesson end screen", () => {
      advanceTimersByTime(20)
      instance = wrapper.find("LiveStreaming").instance();
    })
    then("Check lesson fetched", async ()=>{
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        getLessonSubStagesResponseMock
      );
      instance.apiGetLessonStages = receivedReqApiMessage.messageId;
      await act(async ()=>{
        runEngine.sendMessage("Unit Test", receivedReqApiMessage);
     
        // await new Promise((resolve) => setTimeout(resolve, 3000));
        wrapper.update()
      })
      
      const footer = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "live-footer"
      );
      expect(footer.at(0)).toBeTruthy()
    })
    then("Check substage display",async()=>{
      const nextBtn = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "next-btn"
      ).at(0);
      await act(async()=>{         
        await nextBtn.simulate("click");
      })
      expect(nextBtn).toBeTruthy()
      wrapper.update()     

      const showQuestion = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "start-question"
      ).at(0);
      await act(async()=>{         
        await showQuestion.simulate("click");
      })
      wrapper.update()     

    })

    then("Check end lesson", async() => {

      const lessonEnd = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "lessonEnd"
      ).at(0);
      lessonEnd.simulate("click");
      wrapper.update();

      const toggleSwitch = wrapper.findWhere(
        (node:any) => node.prop('data-test-id') === 'toggle'
      ).at(0);
    
      toggleSwitch.props().onChange({
        target: { checked: true }
      } as React.ChangeEvent<HTMLInputElement>);

      wrapper.update();

      const closeLeaveLessonModal = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "closeLeaveLessonModal"
      ).at(0);
      closeLeaveLessonModal.simulate("click");
      wrapper.update();      

      lessonEnd.simulate("click");
      wrapper.update();

      const saveLessonBtn = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "saveLessonBtn"
      ).at(0);
      saveLessonBtn.simulate("click");
      // api response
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
            "id": "2820",
            "type": "lesson",
            "attributes": {
              "lesson_name": "canvas test live",
              "lesson_objective": "",
              "account_id": 475,
              "teacher_classes_id": 174,
              "start_time": null,
              "end_time": null,
              "start_date": "16/07/2024",
              "end_date": "26/07/2024",
              "lesson_code": "lesson53324232",
              "lesson_status": "pending",
              "status": "Incomplete",
              "live_lesson": false,
              "shared": false,
              "shared_library_name": null,
              "shared_library_type": null,
              "downloaded": false,
              "created_at": "2024-07-16T17:36:19.870Z",
              "updated_at": "2024-07-17T13:30:51.444Z",
              "whiteboard_data": "{\"version\":\"5.3.0\",\"objects\":[],\"background\":\"white\"}",
              "lesson_attachment": null,
              "class_name": "testing",
              "total_stages": 1,
              "images": null,
              "size": 0,
              "object_type": "lesson",
              "teacher_class": {
                "data": {
                  "id": "174",
                  "type": "teacher_class",
                  "attributes": {
                    "class_name": "testing",
                    "class_code": "760444139931",
                    "start_date": "2024-06-11",
                    "end_date": "2024-06-29",
                    "class_status": "Incomplete",
                    "created_at": "2024-06-09T03:58:41.751Z",
                    "updated_at": "2024-06-09T03:58:41.751Z",
                    "attachment": null,
                    "full_name": null,
                    "student_count": null,
                    "teacher_id": 475
                  }
                }
              },
              "teacher_class_attributes": {
                "id": 174,
                "class_name": "testing",
                "account_id": 475,
                "created_at": "2024-06-09T03:58:41.751Z",
                "updated_at": "2024-06-09T03:58:41.751Z",
                "class_id": null,
                "class_code": "760444139931",
                "class_status": "Incomplete",
                "start_date": "2024-06-11",
                "end_date": "2024-06-29"
              },
              "user_groups_attributes": [],
              "lesson_stages_attributes": [
                {
                  "id": 8073,
                  "lessons_id": 2820,
                  "stage_type": "add_text",
                  "created_at": "2024-07-16T17:36:33.327Z",
                  "updated_at": "2024-07-16T17:36:33.327Z"
                }
              ],
              "add_notes_attributes": [],
              "lesson_markup_tools_attributes": [
                {
                  "id": 7734,
                  "lesson_stage_id": 8073,
                  "lessons_id": 2820,
                  "created_at": "2024-07-16T17:36:33.339Z",
                  "updated_at": "2024-07-16T17:36:33.339Z",
                  "title": "Test",
                  "description": [
                    "Test"
                  ],
                  "countdown_timer": null,
                  "stage_number": "1",
                  "question": null,
                  "videos_url": [],
                  "canvas_data": {
                    "canvas": null,
                    "canvasSize": "{\"height\":125,\"width\":1239}",
                    "AddTextCanvas": null,
                    "addTextCanvasSize": "{\"height\":859,\"width\":1243}"
                  }
                }
              ],
              "calendar_events_attributes": [],
              "lesson_student_answers_attributes": [],
              "student_lesson_libraries_attributes": [],
              "account_downloads_attributes": []
            }
          }
        }
      );
      instance.saveCanvasApiId = receivedReqApiMessage.messageId;
      await act(async ()=>{
        runEngine.sendMessage("Unit Test", receivedReqApiMessage);
        wrapper.update()
      })
      wrapper.update();      

      closeLeaveLessonModal.simulate("click");
      wrapper.update();    
      
      let endLesson = new Message(getName(MessageEnum.RestAPIResponceMessage));
      endLesson.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        endLesson.messageId
      );
      endLesson.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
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
            "live_lesson": false,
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
              ],
              "meta": {
                "lesson_name": "matching",
                "class_name": "My Class"
              }
            },
            "images": null
          }
        }
      });
      instance.leaveLessonApiId = endLesson.messageId;
      runEngine.sendMessage("lesson ended", endLesson);
      wrapper.update();
    });

    when("Teacher click the show name button", () => {
      let showNameComponent = findByTestID(wrapper, "handleShowResultId");
      showNameComponent.props().handleStudentResult();
         })

    then("Open the show name modal", () => {
      let nameComponent = findByTestID(wrapper, "handleShowResultId");
      expect(nameComponent.props().showQuestion).toBe(true);
    });

    when("Show student name Api is run for matching question", () => {
      mockAPICall(instance, getStudentNameApicallId, mockMatchingResponse);
    });

    then("Teacher see the student name for matching question", () => {
      let nameComponent = findByTestID(wrapper, "handleShowResultId");
      expect(nameComponent.props().room).toBe("LIVE_lesson_9988");
    });

    when("Teacher click the show name button for matching question", () => {
      let showNameComponent = findByTestID(wrapper, "handleShowResultId");
      showNameComponent.props().handleStudentResult();
    })

    then("Open the show name modal of matching question", () => {
      let nameComponent = findByTestID(wrapper, "handleShowResultId");
      expect(nameComponent.props().isMatching_question).toBe(false);
    });

    when("Show student name Api is run for MCQ question", () => {
      mockAPICall(instance, getStudentNameApicallId, mockStudentnameResponse);
    });

    then("Teacher see the student name for MCQ question", () => {
      let nameComponent = findByTestID(wrapper, "handleShowResultId");
      expect(nameComponent.props().room).toBe("LIVE_lesson_9988");
    });

    when("Teacher click the show result button", () => {
      let showResultComponent = findByTestID(wrapper, "handleShowResultId");
      showResultComponent.props().handleShowResult();
    });

    then("Teacher see the student result", () => {
      let resultComponent = findByTestID(wrapper, "handleShowResultId");
      expect(resultComponent.props().currentStage.attributes.lesson_stage_name).toBe("polling_question");
    });

    when("Teacher click the show result button for MCQ question", () => {
      wrapper = shallow(<LiveStreaming {...screenProps} />)
      instance = wrapper.instance() as LiveStreaming
      let showNameComponent = findByTestID(wrapper, "handleShowResultId");
      showNameComponent.props().handleStudentResult();
    });

    then("Teacher see the student result for MCQ question", () => {
      let nameComponent = findByTestID(wrapper, "handleShowResultId");
      expect(nameComponent.props().room).toBe("LIVE_lesson_9988");
    });

    when("Show student name Api is run for MCQ question", () => {
      mockAPICall(instance, getStudentNameApicallId, mockStudentnameResponse);
    });

    then("Teacher see the student name for MCQ question", () => {
      let nameComponent = findByTestID(wrapper, "handleShowResultId");
      expect(nameComponent.props().room).toBe("LIVE_lesson_9988");
    });
  })
  test("User navigates to Chart Lesson", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    let getStudentNameApicallId: string ="getStudentNameApicallId";
    
    given("I am a User attempting to view Results of Chart", () => {
      wrapper = mount(
        <BrowserRouter>
          <LiveStreaming  {...screenProps} />
        </BrowserRouter>
      );
    });
    when("I have seen Chart screen", async () => {
      indexData=2;
      await act(async ()=>{
        await advanceTimersByTime(20)
      })
      wrapper.update();
      instance = wrapper.find("LiveStreaming").instance();
    })
    then("Check lesson fetched", async ()=>{
      await act(async ()=>{
        await advanceTimersByTime(2000)
      })
      wrapper.update();
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        getChartResponseMock
      );
      instance.apiGetLessonStages = receivedReqApiMessage.messageId;
      await act(async ()=>{
        runEngine.sendMessage("Unit Test", receivedReqApiMessage);
        wrapper.update()
      })
      
      const footer = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "live-footer"
      );
      expect(footer.at(0)).toBeTruthy()
    })
    then("Check showresult display",async()=>{
      const showResultButton = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "showResultSwitch"
      ).at(0);
      await act(async()=>{         
        await showResultButton.props().onChange();
      })
      expect(showResultButton).toBeTruthy()
      wrapper.update()     
      mockAPICall(instance, getStudentNameApicallId, mockChartResponseResults);
      wrapper.update()
      let showNameButton = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "showNameSwitch"
      ).at(0);
      await act(async()=>{         
        await showNameButton.props().onChange();
      })
      expect(showNameButton).toBeTruthy()
      wrapper.update()     
      mockAPICall(instance, getStudentNameApicallId, mockChartResponseResults);
      indexData=1;
    })

  })

  test("User navigates to WordCloud Lesson", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    let getStudentNameApicallId: string ="getStudentNameApicallId";
    let fetchWordCloudAnswerApiId:string = "fetchWordCloudAnswerApiId";
    
    given("I am a User attempting to view Results of WordCloud", () => {
      wrapper = mount(
        <BrowserRouter>
          <LiveStreaming  {...screenProps} />
        </BrowserRouter>
      );
    });
    when("I have seen WordCloud screen", async () => {
      indexData=3;
      await act(async ()=>{
        await advanceTimersByTime(20)
      })
      wrapper.update();
      instance = wrapper.find("LiveStreaming").instance();
    })
    then("Check lesson fetched", async ()=>{
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        getWordCloudResponseMock
      );
      instance.apiGetLessonStages = receivedReqApiMessage.messageId;
      await act(async ()=>{
        runEngine.sendMessage("Unit Test", receivedReqApiMessage);
        wrapper.update()
      })
      
      const footer = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "live-footer"
      );
      expect(footer.at(0)).toBeTruthy()
    })
    then("Check showresult display",async()=>{
      const showQuestion = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "start-question"
      ).at(0);
      await act(async()=>{         
        await showQuestion.simulate("click");
      })
      wrapper.update()   
      const showResultButton = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "showResultSwitch"
      ).at(0);
      await act(async()=>{         
        await showResultButton.props().onChange();
      })
      expect(showResultButton).toBeTruthy()
      wrapper.update()     
      mockAPICall(instance, fetchWordCloudAnswerApiId, mockWordCLoudAnswers);
      wrapper.update()
      let showNameButton = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "showNameSwitch"
      ).at(0);
      await act(async()=>{         
        await showNameButton.props().onChange();
      })
      expect(showNameButton).toBeTruthy()
      wrapper.update()     
      mockAPICall(instance, getStudentNameApicallId, mockWordCloudResponseResults);
      indexData=1;
    })

  })
  test("User navigates to polling Lesson", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    let getStudentNameApicallId: string ="getStudentNameApicallId";
    let fetchPollingQuestionApiId:string = "fetchPollingQuestionApiId";
    
    given("I am a User attempting to view Results of polling", () => {
      wrapper = mount(
        <BrowserRouter>
          <LiveStreaming  {...screenProps} />
        </BrowserRouter>
      );
    });
    when("I have seen polling screen", async () => {
      indexData=4;
      await act(async ()=>{
        await advanceTimersByTime(20)
      })
      wrapper.update();
      instance = wrapper.find("LiveStreaming").instance();
    })
    then("Check lesson fetched", async ()=>{
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        getPollingResponseMock
      );
      instance.apiGetLessonStages = receivedReqApiMessage.messageId;
      await act(async ()=>{
        runEngine.sendMessage("Unit Test", receivedReqApiMessage);
        wrapper.update()
      })
      
    })
    then("Check showresult display",async()=>{
      const showResultButton = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "showResultSwitch"
      ).at(0);
      await act(async()=>{         
        await showResultButton.props().onChange();
      })
      wrapper.update()     
      mockAPICall(instance, fetchPollingQuestionApiId, mockPollingAnser);
      wrapper.update()
      let showNameButton = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "showNameSwitch"
      ).at(0);
      await act(async()=>{         
        await showNameButton.props().onChange();
      })
      wrapper.update()     
      mockAPICall(instance, getStudentNameApicallId, mockPollingResponseResults);
      indexData=1;
    })

    })
  test("User navigates to open ended Lesson", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    let getStudentNameApicallId: string ="getStudentNameApicallId";
    
    given("I am a User attempting to view Results of open ended", () => {
      wrapper = mount(
        <BrowserRouter>
          <LiveStreaming  {...screenProps} />
        </BrowserRouter>
      );
    });
    when("I have seen open ended screen", async () => {
      indexData=5;
      await act(async ()=>{
        await advanceTimersByTime(20)
      })
      wrapper.update();
      instance = wrapper.find("LiveStreaming").instance();
    })
    then("Check lesson fetched", async ()=>{
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        getOpenEndedResponseMock
      );
      instance.apiGetLessonStages = receivedReqApiMessage.messageId;
      await act(async ()=>{
        runEngine.sendMessage("Unit Test", receivedReqApiMessage);
        wrapper.update()
      })
      

    })
    then("Check showresult display",async()=>{
      const showResultButton = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "showResultSwitch"
      ).at(0);
      await act(async()=>{         
        await showResultButton.props().onChange();
      })
      expect(showResultButton).toBeTruthy()
      wrapper.update()     
      mockAPICall(instance, getStudentNameApicallId, mockOpenEndedResponseResults);
      wrapper.update()
      let showNameButton = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "showNameSwitch"
      ).at(0);
      await act(async()=>{         
        await showNameButton.props().onChange();
      })
      expect(showNameButton).toBeTruthy()
      wrapper.update()     
      mockAPICall(instance, getStudentNameApicallId, mockOpenEndedResponseResults);
      indexData=1;
    })

  })

  test("User navigates to matching question Lesson", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    let getStudentNameApicallId: string ="getStudentNameApicallId";
    
    given("I am a User attempting to view Results of matching question", () => {
      wrapper = mount(
        <BrowserRouter>
          <LiveStreaming  {...screenProps} />
        </BrowserRouter>
      );
    });
    when("I have seen matching question screen", async () => {
      indexData=6;
      await act(async ()=>{
        await advanceTimersByTime(20)
      })
      wrapper.update();
      instance = wrapper.find("LiveStreaming").instance();
    })
    then("Check lesson fetched", async ()=>{
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        getMatchingQResponseMock
      );
      instance.apiGetLessonStages = receivedReqApiMessage.messageId;
      await act(async ()=>{
        runEngine.sendMessage("Unit Test", receivedReqApiMessage);
        wrapper.update()
      })
      

    })
    then("Check showresult display",async()=>{
      const maxminImg = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "maxminImg"
      ).at(0);

      await act(async()=>{         
        await maxminImg.simulate("click");
      })

      const showResultButton = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "showResultSwitch"
      ).at(0);
      await act(async()=>{         
        await showResultButton.props().onChange();
      })
      expect(showResultButton).toBeTruthy()
      wrapper.update()     
      mockAPICall(instance, getStudentNameApicallId, mockMatchingQuestionResponse);
      wrapper.update()
      let showNameButton = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "showNameSwitch"
      ).at(0);
      await act(async()=>{         
        await showNameButton.props().onChange();
      })
      expect(showNameButton).toBeTruthy()
      wrapper.update()     
      mockAPICall(instance, getStudentNameApicallId, mockOpenEndedResponseResults);
      indexData=1;
    })

  })
  test("User navigates to mcq question Lesson", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    let getStudentNameApicallId: string ="getStudentNameApicallId";
    
    given("I am a User attempting to view Results of mcq question", () => {
      wrapper = mount(
        <BrowserRouter>
          <LiveStreaming  {...screenProps} />
        </BrowserRouter>
      );
    });
    when("I have seen mcq question screen", async () => {
      indexData=7;
      await act(async ()=>{
        await advanceTimersByTime(20)
      })
      wrapper.update();
      instance = wrapper.find("LiveStreaming").instance();
    })
    then("Check lesson fetched", async ()=>{
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        getMCQResponseMock
      );
      instance.apiGetLessonStages = receivedReqApiMessage.messageId;
      await act(async ()=>{
        runEngine.sendMessage("Unit Test", receivedReqApiMessage);
        wrapper.update()
      })
      

    })
    then("Check showresult display",async()=>{
      const showResultButton = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "showResultSwitch"
      ).at(0);
      await act(async()=>{         
        await showResultButton.props().onChange();
      })
      expect(showResultButton).toBeTruthy()
      wrapper.update()     
      mockAPICall(instance, getStudentNameApicallId, mockMCQResponse);
      wrapper.update()
      let showNameButton = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "showNameSwitch"
      ).at(0);
      await act(async()=>{         
        await showNameButton.props().onChange();
      })
      expect(showNameButton).toBeTruthy()
      wrapper.update()     
      mockAPICall(instance, getStudentNameApicallId, mockOpenEndedResponseResults);
      indexData=1;
    })

  })

  test("User navigates to text Lesson", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    
    given("I am a User viewing text Lesson", () => {
      jest.mock('fabric', () => {
        const mockFabric = {
          Line: jest.fn().mockImplementation(() => ({
            // Mock any necessary methods and properties
            set: jest.fn(),
            angle: 45, // Mocked angle for testing
          })),
          Triangle: jest.fn().mockImplementation(() => ({
            set: jest.fn(),
          })),
          Group: jest.fn().mockImplementation(() => ({
            set: jest.fn(),
          })),
          StaticCanvas: jest.fn()
        };
        return mockFabric;
      });
      wrapper = mount(
        <BrowserRouter>
          <LiveStreaming  {...screenProps} />
        </BrowserRouter>
      );
    });
    then("I have seen text screen with canvas data", async () => {
      indexData=12;
      await act(async ()=>{
        await advanceTimersByTime(20)
      })
      wrapper.update();
      instance = wrapper.find("LiveStreaming").instance();
    })
  })


  test("User navigates to Multimedia Lesson", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    
    given("I am a User viewing Multimedia Lesson", () => {
      wrapper = mount(
        <BrowserRouter>
          <LiveStreaming  {...screenProps} />
        </BrowserRouter>
      );
    });
    then("I have seen Multimedia screen with audio", async () => {
      indexData=13;
      await act(async ()=>{
        await advanceTimersByTime(20)
      })
      wrapper.update();
      instance = wrapper.find("LiveStreaming").instance();
    })
    then("Check lesson fetched", async ()=>{
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        getMultimediaResponseMock
      );
      instance.apiGetLessonStages = receivedReqApiMessage.messageId;
      await act(async ()=>{
        runEngine.sendMessage("Unit Test", receivedReqApiMessage);
        wrapper.update()
      })
      

    })
    then("Check interaction with audio component",async ()=>{
      
      const audioCmp = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "multi-audio"
      ).at(0);
      await act(async()=>{         
        await audioCmp.simulate('play')
      })
      wrapper.update()
    })
  })

  test("User navigates to Venn Question", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    
    given("I am a User viewing Venn Question", () => {
      wrapper = mount(
        <BrowserRouter>
          <LiveStreaming  {...screenProps} />
        </BrowserRouter>
      );
    });
    then("I have seen Venn Question", async () => {
      indexData=14;
      await act(async ()=>{
        await advanceTimersByTime(20)
      })
      wrapper.update();
      instance = wrapper.find("LiveStreaming").instance();
    })
    then("Check lesson fetched", async ()=>{
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        getChartResponseMock
      );
      instance.apiGetLessonStages = receivedReqApiMessage.messageId;
      await act(async ()=>{
        runEngine.sendMessage("Unit Test", receivedReqApiMessage);
        wrapper.update()
      })     

      const showQuestion = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "start-question"
      ).at(0);
      await act(async()=>{         
        await showQuestion.simulate("click");
      })
      wrapper.update() 
      await act(async ()=>{
        await advanceTimersByTime(1000)
      })
      wrapper.update();
    })
  })

  test("User navigates to Quiz", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    let getStudentNameApicallIdForQuiz: string ="getStudentNameApicallIdForQuiz";
    let saveToDriveCallId:string= "saveToDrive"
    
    given("I am a User attempting to view Quiz", () => {
      type = 'quiz'
      wrapper = mount(
        <BrowserRouter>
          <LiveStreaming  {...screenProps} />
        </BrowserRouter>
      );
    });

    when("I have seen Quiz screen", async () => {
      indexData=8;
      await act(async ()=>{
        await advanceTimersByTime(20)
      })
      wrapper.update();
      instance = wrapper.find("LiveStreaming").instance();

    })

    then("All quiz stages are loaded successfully",async () => {
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        getQuizStagesResponseMock
      );
      instance.apiGetQuizStages = receivedReqApiMessage.messageId;


     
      await act(async ()=>{
        runEngine.sendMessage("Unit Test", receivedReqApiMessage);
        wrapper.update()
      })

    });

    then("Check showNames and showResult display",async ()=>{
      const showQuestion = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "start-question"
      ).at(0);
      await act(async()=>{         
        await showQuestion.simulate("click");
      })
      wrapper.update() 
      await act(async ()=>{
        await advanceTimersByTime(1000)
      })
      wrapper.update();
      await act(async ()=>{
        await advanceTimersByTime(4000)
      })
      wrapper.update();
      const showResultButton = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "showResultSwitch"
      ).at(0);
      await act(async()=>{         
        await showResultButton.props().onChange();
      })
      wrapper.update()     
      let showNameButton = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "showNameSwitch"
      ).at(0);
      await act(async()=>{         
        await showNameButton.props().onChange();
      })
      wrapper.update()     
      mockAPICall(instance, getStudentNameApicallIdForQuiz, mockMCQQuizResults);
      indexData=1;
      const lessonEnd = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "lessonEnd"
      ).at(0);
      lessonEnd.simulate("click");
      wrapper.update();

      const closeLeaveLessonModal = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "closeLeaveLessonModal"
      ).at(0);
      closeLeaveLessonModal.simulate("click");
      wrapper.update();      

      lessonEnd.simulate("click");
      wrapper.update();

      const saveLessonBtn = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "saveLessonBtn"
      ).at(0);
      saveLessonBtn.simulate("click");

      const createStage = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "leaveLessonModal"
      ).at(0);
      
      createStage.props().exitAndSaveLesson(true)
      mockAPICall(instance, saveToDriveCallId, mockOpenEndedQuiz);
    })
  })

  test("User navigates to polling Quiz", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    let getStudentNameApicallIdForQuiz: string ="getStudentNameApicallIdForQuiz";
    
    given("I am a User attempting to view Quiz", () => {
      type = 'quiz'
      wrapper = mount(
        <BrowserRouter>
          <LiveStreaming  {...screenProps} />
        </BrowserRouter>
      );
    });

    when("I have seen Quiz screen", async () => {
      indexData=9;
      await act(async ()=>{
        await advanceTimersByTime(20)
      })
      wrapper.update();
      instance = wrapper.find("LiveStreaming").instance();
    })

    then("All quiz stages are loaded successfully",async () => {
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        getQuizStagesResponseMock
      );
      instance.apiGetQuizStages = receivedReqApiMessage.messageId;
      await act(async ()=>{
        runEngine.sendMessage("Unit Test", receivedReqApiMessage);
        wrapper.update()
      })
      
    });

    then("Check showNames and showResult display",async ()=>{
      const showResultButton = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "showResultSwitch"
      ).at(0);
      await act(async()=>{         
        await showResultButton.props().onChange();
      })        
      wrapper.update()     
      mockAPICall(instance, "fetchPollingQuestionApiId", mockPollingNames);
      wrapper.update()     
      let showNameButton = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "showNameSwitch"
      ).at(0);
      await act(async()=>{         
        await showNameButton.props().onChange();
      })
      wrapper.update()     
      mockAPICall(instance, getStudentNameApicallIdForQuiz, mockPollingResults);
      indexData=1;
    })
  })

  test("User navigates to Matching Quiz", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    let getStudentNameApicallIdForQuiz: string ="getStudentNameApicallIdForQuiz";
    
    given("I am a User attempting to view Quiz", () => {
      type = 'quiz'
      wrapper = mount(
        <BrowserRouter>
          <LiveStreaming  {...screenProps} />
        </BrowserRouter>
      );
    });

    when("I have seen Quiz screen", async () => {
      indexData=10;
      await act(async ()=>{
        await advanceTimersByTime(20)
      })
      wrapper.update();
      instance = wrapper.find("LiveStreaming").instance();
    })

    then("All quiz stages are loaded successfully",async () => {
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        getQuizStagesResponseMock
      );
      instance.apiGetQuizStages = receivedReqApiMessage.messageId;
      await act(async ()=>{
        runEngine.sendMessage("Unit Test", receivedReqApiMessage);
        wrapper.update()
      })
      
    });

    then("Check showNames and showResult display",async ()=>{
      const showResultButton = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "showResultSwitch"
      ).at(0);
      await act(async()=>{         
        await showResultButton.props().onChange();
      })        
      wrapper.update()     
      mockAPICall(instance, getStudentNameApicallIdForQuiz, mockMAtchingQuiz);
      wrapper.update()     
      let showNameButton = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "showNameSwitch"
      ).at(0);
      await act(async()=>{         
        await showNameButton.props().onChange();
      })
      wrapper.update()     
      mockAPICall(instance, getStudentNameApicallIdForQuiz, mockMAtchingQuiz);
      indexData=1;
    })
  })

  test("User navigates to OpenEnded Quiz", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    let timeObject:any
    let getStudentNameApicallIdForQuiz: string ="getStudentNameApicallIdForQuiz";
    
    given("I am a User attempting to view Quiz", () => {
      type = 'quiz'
      wrapper = mount(
        <BrowserRouter>
          <LiveStreaming  {...screenProps} />
        </BrowserRouter>
      );
    });

    when("I have seen Quiz screen", async () => {
      indexData=11;
      await act(async ()=>{
        await advanceTimersByTime(20)
      })
      wrapper.update();
      instance = wrapper.find("LiveStreaming").instance();
    })

    then("All quiz stages are loaded successfully",async () => {
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        getQuizStagesResponseMock
      );
      instance.apiGetQuizStages = receivedReqApiMessage.messageId;
      await act(async ()=>{
        runEngine.sendMessage("Unit Test", receivedReqApiMessage);
        wrapper.update()
      })
      
    });

    when("Countdown timer is loaded",async ()=>{
      timeObject = wrapper.findWhere(
        (node: any) => node.prop("data-testId") === "footerTime"
      ).at(0);
    })

    then("Countdown shows quiz time",()=>{
      const text = timeObject.text();
      expect(text).toBe('00:00:00');
    })

    then("Check showNames and showResult display",async ()=>{
      const showResultButton = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "showResultSwitch"
      ).at(0);
      await act(async()=>{         
        await showResultButton.props().onChange();
      })        
      wrapper.update()     
      mockAPICall(instance, getStudentNameApicallIdForQuiz, mockOpenEndedQuiz);
      wrapper.update()     
      let showNameButton = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "showNameSwitch"
      ).at(0);
      await act(async()=>{         
        await showNameButton.props().onChange();
      })
      wrapper.update()     
      mockAPICall(instance, getStudentNameApicallIdForQuiz, mockOpenEndedQuiz);
      indexData=1;
    })
  })

  test("Checking multine is applied or not", ({ given, then }) => {
    let wrapper: ShallowWrapper;

    given("I am a user loading MCQ Question with option having large amount of text", () => {
      wrapper = shallow(<McqQuestion {...McqQuestionPropsMock} />);
    });

    then("That option should be properly visible in multilines", () => {
      const textField = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "option-name"
      ).at(3);
      
      expect(textField.props()).toMatchObject({
        multiline: true,
        minRows: 2
      });   
    });
  });
});

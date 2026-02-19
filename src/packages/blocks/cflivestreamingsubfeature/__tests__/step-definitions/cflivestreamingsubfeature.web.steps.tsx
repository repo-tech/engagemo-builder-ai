import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper, mount, ReactWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";

import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React, { useState } from "react";
import Cflivestreamingsubfeature from "../../src/Cflivestreamingsubfeature.web";
import StudentLiveStreaming from "../../src/Student/StudentLiveStreaming.web";
import StudentChatHeader from "../../src/Student/components/StudentChatHeader.web";
import StudentComments from "../../src/Student/components/StudentComments.web";
import { liveScreenMock, liveScreenMock2, liveScreenMock3, liveScreenMock4, liveScreenMock5, liveScreenMock6, liveScreenMock7, studentCommentsMock, wordCloudLiveScreenMock } from "../../mocks/mocks";
import StudentLiveScreen from "../../src/Student/components/StudentLiveScreen.web";
import StudentChartLive from "../../src/Student/components/StudentChartLive.web";
import CflivestreamingsubfeatureController from "../../src/CflivestreamingsubfeatureController";
import { BrowserRouter } from "react-router-dom";
import { Roles } from "../../../../components/src/types";
import { act } from 'react-dom/test-utils';
import { ACTIONS } from "../../../../components/src/types";
import StudentMatchingLive from "../../src/Student/components/StudentMacthingLive.web";
import StudentWordCloud from "../../src/Student/components/StudentWordCloud.web";
import "../../../../components/src/typesCustom/EraserFabric"
import firebase from "firebase";
import storage from "../../../../framework/src/StorageProvider";
const navigation = require("react-navigation");

const screenProps = {
  navigation: navigation,
  id: "Cflivestreamingsubfeature",
};

let type='lesson'
navigation.getParam = jest.fn(()=>type=='quiz'?'quiz1234':'lesson_9988')
let colName : string = ""
let index:number = 0;
jest.mock("firebase", () => {
  const mFirestore: any = {
    collection: jest.fn((collectionName:string) => {colName=collectionName;
    return mFirestore}),
    where: jest.fn(() => mFirestore),
    orderBy: jest.fn(() => mFirestore),
     get: jest.fn(() => Promise.resolve({
      docs: mockCollectionUsers[colName] || [] 
    })),
    onSnapshot: jest.fn((callback) => {
          if(colName == "currentStage") {
            index+=1
            // Simulate snapshot event with mock data
            const mockSnapshot = {
              docs: [
                { data: () => (getStageBasedOnIndex()) }
              ] 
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
}
interface MockCollection {
  [key: string]: { data: () => any }[];
}
const mockCollections:MockCollection = {
  currentStage: [
    { data: () => (getStageBasedOnIndex()) }
    
  ],
  lesson:[{
    data:()=>({data: [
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
          "lesson_stage_name": index<=1?"polling_question":(index==2?ACTIONS.OPEN_ENDED_QUESTION:ACTIONS.MCQ),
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
        "id": "2722",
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
          "lesson_stage_name": index<=1?"polling_question":(index==2?ACTIONS.OPEN_ENDED_QUESTION:ACTIONS.MCQ),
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
          "lesson_stage_name": index<=1?"polling_question":(index==2?ACTIONS.OPEN_ENDED_QUESTION:ACTIONS.MCQ),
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
                  "marked_as_right_answer": index<=5?true:false,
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
        "id": "2729",
        "type": "lesson_markup_tool",
        "attributes": {
          "lesson_stage_id": 2740,
          "lessons_id": 785,
          "stage_number": "1C",
          "title": null,
          "question": null,
          "videos_url": [],
          "description": null,
          "canvas_data": null,
          "countdown_timer": null,
          "lesson_stage_name": ACTIONS.OPEN_ENDED_QUESTION,
          "pairs": [],
          "questions": [
            {
              "question": {
                "id": 542,
                "lesson_markup_tools_id": 2729,
                "question": "substage 1c",
                "created_at": "2024-04-26T07:06:51.860Z",
                "updated_at": "2024-04-26T07:06:51.860Z"
              },
              "question_background_image": null,
              "options": [
               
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
          "lesson_stage_name": index<=1?"polling_question":(index==2?ACTIONS.OPEN_ENDED_QUESTION:ACTIONS.MCQ),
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
    isMusic: true
  })}],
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
        "attachments":[{url:"test1.png",fileName:"test1.png"}]
      })
    },
    {
      data:()=>(
      {
        "name": "Minali St1",
        "room": "LIVE_lesson212292",
        "message": "hi",
        "id":"497",
        "createdAt": {
          "seconds": Date.now()-6,
          "nanoseconds": 537000000
        },

        "attachments":[{url:"test1.png",fileName:"test1.png"}],
        "profileImage": "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBZ2tIIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--b48db8f5a6d796ec70b04f34e93529aeb6702bb5/Untitled.jpeg"
      })
    },
    {
      data:()=>(
      {
        "createdAt": {
          "seconds": Date.now()-100,
          "nanoseconds": 103000000
        },
        "profileImage": "",
        "room": "LIVE_lesson212292",
        "name": "",
        "message": "test",
        "id":"497",
        "attachments":[{url:"test1.png",fileName:"test1.png"}]
      })
    }
  ]
}

const getStageBasedOnIndex = () => {
  if(index==6){
    return {
      "stage":{
        "attributes": {
          "canvas_data": "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
          "videos": null,
          "updated_at": "2024-05-09T17:32:52.498Z",
          "stage_number": "1",
          "pairs": [
            {
              "pair_correct_answer": "4",
              "created_at": "2024-05-09T17:32:52.506Z",
              "lesson_markup_tools_id": 3393,
              "pair_question": "2+2",
              "updated_at": "2024-05-09T17:32:52.506Z",
              "quiz_markup_tools_id": null,
              "pair_answer": "4",
              "order_no": 1,
              "assignment_markup_tools_id": null,
              "id": 977
            },
            {
              "order_no": 2,
              "assignment_markup_tools_id": null,
              "pair_question": "4+4",
              "pair_answer": "8",
              "updated_at": "2024-05-09T17:32:52.511Z",
              "id": 978,
              "lesson_markup_tools_id": 3393,
              "pair_correct_answer": "4",
              "created_at": "2024-05-09T17:32:52.511Z",
              "quiz_markup_tools_id": null
            },
            {
              "order_no": 3,
              "pair_answer": "10",
              "assignment_markup_tools_id": null,
              "id": 979,
              "created_at": "2024-05-09T17:32:52.515Z",
              "pair_question": "5+5",
              "lesson_markup_tools_id": 3393,
              "updated_at": "2024-05-09T17:32:52.515Z",
              "quiz_markup_tools_id": null,
              "pair_correct_answer": "10"
            },
            {
              "pair_question": "10+10",
              "lesson_markup_tools_id": 3393,
              "pair_answer": "20",
              "order_no": 4,
              "updated_at": "2024-05-09T17:32:52.518Z",
              "quiz_markup_tools_id": null,
              "pair_correct_answer": "20",
              "created_at": "2024-05-09T17:32:52.518Z",
              "assignment_markup_tools_id": null,
              "id": 980
            }
          ],
          "lesson_stage_name": "matching_question",
          "questions": [],
          "title": "Match the sum",
          "created_at": "2024-05-09T17:32:52.498Z",
          "question": null,
          "audios": null,
          "images": null,
          "background_image": null,
          "videos_url": [],
          "countdown_timer": null,
          "lessons_id": 996,
          "lesson_stage_id": 3431,
          "description": null
        },
      "type": "lesson_markup_tool",
      "id": "2649"
    },
    "showQuestion":true,
    "showResult":true,
  }
  }
  else if(index==7){
    return {
      "stage":{
        "type": "lesson_markup_tool",
        "id": "3392",
        "attributes": {
          "audios": null,
          "videos": null,
          "lessons_id": 995,
          "questions": [
            {
              "options": [
                {
                  "updated_at": "2024-05-09T12:11:33.593Z",
                  "answer": "a",
                  "marked_as_right_answer": null,
                  "created_at": "2024-05-09T12:11:33.593Z",
                  "lesson_mcq_questions_id": 726,
                  "order_no": null,
                  "id": 1439
                },
                {
                  "id": 1440,
                  "lesson_mcq_questions_id": 726,
                  "created_at": "2024-05-09T12:11:33.599Z",
                  "updated_at": "2024-05-09T12:11:33.599Z",
                  "answer": "s",
                  "order_no": null,
                  "marked_as_right_answer": null
                },
                {
                  "order_no": null,
                  "updated_at": "2024-05-09T12:11:33.605Z",
                  "created_at": "2024-05-09T12:11:33.605Z",
                  "marked_as_right_answer": null,
                  "answer": "e",
                  "id": 1441,
                  "lesson_mcq_questions_id": 726
                },
                {
                  "marked_as_right_answer": null,
                  "order_no": null,
                  "lesson_mcq_questions_id": 726,
                  "answer": "r",
                  "updated_at": "2024-05-09T12:11:33.609Z",
                  "created_at": "2024-05-09T12:11:33.609Z",
                  "id": 1442
                },
                {
                  "order_no": null,
                  "marked_as_right_answer": null,
                  "answer": "e",
                  "updated_at": "2024-05-09T12:11:33.613Z",
                  "id": 1443,
                  "lesson_mcq_questions_id": 726,
                  "created_at": "2024-05-09T12:11:33.613Z"
                }
              ],
              "question": {
                "question": "testt",
                "updated_at": "2024-05-09T12:11:33.587Z",
                "lesson_markup_tools_id": 3392,
                "id": 726,
                "created_at": "2024-05-09T12:11:33.587Z"
              },
              "question_background_image": null
            }
          ],
          "updated_at": "2024-05-09T12:11:33.581Z",
          "countdown_timer": null,
          "videos_url": [],
          "pairs": [],
          "question": null,
          "stage_number": "1",
          "background_image": null,
          "images": null,
          "lesson_stage_id": 3430,
          "title": null,
          "lesson_stage_name": "polling_question",
          "canvas_data":"{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
          "created_at": "2024-05-09T12:11:33.581Z",
          "description": null
        }
      },
    "showQuestion":true,
    "showResult":true,
  }
  }
  else if(index==8){
    return {
      "stage":{
        "id": "3705",
        "type": "lesson_markup_tool",
        "attributes": {
          "lesson_stage_id": 3770,
          "lessons_id": 1081,
          "stage_number": "1",
          "title": "Word cloud",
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
            },
            {
              "answer6": ""
            }
          ],
          "canvas_data":  {
            canvas : "{\"version\":\"5.3.0\",\"objects\":[{\"type\":\"rect\",\"version\":\"5.3.0\",\"originX\":\"left\",\"originY\":\"top\",\"left\":213,\"top\":5,\"width\":100,\"height\":100,\"fill\":\"red\",\"stroke\":null,\"strokeWidth\":1,\"strokeDashArray\":null,\"strokeLineCap\":\"butt\",\"strokeDashOffset\":0,\"strokeLineJoin\":\"miter\",\"strokeUniform\":false,\"strokeMiterLimit\":4,\"scaleX\":1,\"scaleY\":1,\"angle\":0,\"flipX\":false,\"flipY\":false,\"opacity\":1,\"shadow\":null,\"visible\":true,\"backgroundColor\":\"\",\"fillRule\":\"nonzero\",\"paintFirst\":\"fill\",\"globalCompositeOperation\":\"source-over\",\"skewX\":0,\"skewY\":0,\"rx\":10,\"ry\":10},{\"type\":\"line\",\"version\":\"5.3.0\",\"originX\":\"left\",\"originY\":\"top\",\"left\":50,\"top\":60,\"width\":150,\"height\":0,\"fill\":\"rgb(0,0,0)\",\"stroke\":\"red\",\"strokeWidth\":2,\"strokeDashArray\":null,\"strokeLineCap\":\"butt\",\"strokeDashOffset\":0,\"strokeLineJoin\":\"miter\",\"strokeUniform\":false,\"strokeMiterLimit\":4,\"scaleX\":1,\"scaleY\":1,\"angle\":0,\"flipX\":false,\"flipY\":false,\"opacity\":1,\"shadow\":null,\"visible\":true,\"backgroundColor\":\"\",\"fillRule\":\"nonzero\",\"paintFirst\":\"fill\",\"globalCompositeOperation\":\"source-over\",\"skewX\":0,\"skewY\":0,\"x1\":-75,\"x2\":75,\"y1\":0,\"y2\":0}]}"
          },
          "countdown_timer": null,
          "lesson_stage_name": "add_word_cloud",
          "pairs": [],
          "questions": [],
          "background_image": null,
          "images": null,
          "videos": null,
          "audios": null,
          "created_at": "2024-05-17T08:10:53.060Z",
          "updated_at": "2024-05-17T08:10:53.060Z"
        }
      },
    "showQuestion":false,
    "showResult":true,
  } 
  }
  else if(index==9){
    return {
      "stage":{
        "id": "4069",
        "type": "lesson_markup_tool",
        "attributes": {
          "lesson_stage_id": 4171,
          "lessons_id": 1264,
          "stage_number": "4",
          "title": null,
          "question": null,
          "videos_url": [],
          "description": null,
          "canvas_data":"{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
          "countdown_timer": null,
          "lesson_stage_name": "MCQ",
          "pairs": [],
          "questions": [
            {
              "question": {
                "id": 1004,
                "lesson_markup_tools_id": 4069,
                "question": "mcq main",
                "created_at": "2024-05-25T09:54:09.035Z",
                "updated_at": "2024-05-25T09:54:09.035Z"
              },
              "question_background_image": null,
              "options": [
                {
                  "id": 2081,
                  "lesson_mcq_questions_id": 1004,
                  "answer": "s",
                  "marked_as_right_answer": false,
                  "created_at": "2024-05-25T09:54:09.041Z",
                  "updated_at": "2024-05-25T09:54:09.041Z",
                  "order_no": null
                },
                {
                  "id": 2082,
                  "lesson_mcq_questions_id": 1004,
                  "answer": "sa",
                  "marked_as_right_answer": true,
                  "created_at": "2024-05-25T09:54:09.048Z",
                  "updated_at": "2024-05-25T09:54:09.048Z",
                  "order_no": null
                },
                {
                  "id": 2083,
                  "lesson_mcq_questions_id": 1004,
                  "answer": "xdas",
                  "marked_as_right_answer": false,
                  "created_at": "2024-05-25T09:54:09.058Z",
                  "updated_at": "2024-05-25T09:54:09.058Z",
                  "order_no": null
                }
              ]
            }
          ],
          "background_image": null,
          "images": null,
          "videos": null,
          "audios": null,
          "created_at": "2024-05-25T09:54:09.031Z",
          "updated_at": "2024-05-25T09:54:09.031Z"
        }
      },
      "showQuestion":false,
    "showResult":true,
    }
  }
  else if(index==10){
    return {
      "stage":{
        "id": "4071",
        "type": "lesson_markup_tool",
        "attributes": {
          "lesson_stage_id": 4173,
          "lessons_id": 1264,
          "stage_number": "6",
          "title": "matching main",
          "question": null,
          "videos_url": [],
          "description": null,
          "canvas_data": "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
          "countdown_timer": null,
          "lesson_stage_name": "matching_question",
          "pairs": [
            {
              "id": 1210,
              "pair_question": "ss",
              "pair_answer": "da",
              "pair_correct_answer": "sd",
              "order_no": 1,
              "lesson_markup_tools_id": 4071,
              "created_at": "2024-05-25T09:54:51.758Z",
              "updated_at": "2024-05-25T09:54:51.758Z",
              "quiz_markup_tools_id": null,
              "assignment_markup_tools_id": null
            },
            {
              "id": 1211,
              "pair_question": "asda",
              "pair_answer": "sd",
              "pair_correct_answer": "da",
              "order_no": 2,
              "lesson_markup_tools_id": 4071,
              "created_at": "2024-05-25T09:54:51.763Z",
              "updated_at": "2024-05-25T09:54:51.763Z",
              "quiz_markup_tools_id": null,
              "assignment_markup_tools_id": null
            },
            {
              "id": 1212,
              "pair_question": "asdsq",
              "pair_answer": "DASD",
              "pair_correct_answer": "DASD",
              "order_no": 3,
              "lesson_markup_tools_id": 4071,
              "created_at": "2024-05-25T09:54:51.768Z",
              "updated_at": "2024-05-25T09:54:51.768Z",
              "quiz_markup_tools_id": null,
              "assignment_markup_tools_id": null
            }
          ],
          "questions": [],
          "background_image": null,
          "images": null,
          "videos": null,
          "audios": null,
          "created_at": "2024-05-25T09:54:51.752Z",
          "updated_at": "2024-05-25T09:54:51.752Z"
        }
      },
      "showQuestion":false,
      "showResult":false,
    }
  }
  else if(index==11){
    return {
      "stage":{
        "id": "4070",
        "type": "lesson_markup_tool",
        "attributes": {
          "lesson_stage_id": 4172,
          "lessons_id": 1264,
          "stage_number": "5",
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
                "id": 1005,
                "lesson_markup_tools_id": 4070,
                "question": "poll main",
                "created_at": "2024-05-25T09:54:27.515Z",
                "updated_at": "2024-05-25T09:54:27.515Z"
              },
              "question_background_image": null,
              "options": [
                {
                  "id": 2084,
                  "lesson_mcq_questions_id": 1005,
                  "answer": "as",
                  "marked_as_right_answer": null,
                  "created_at": "2024-05-25T09:54:27.535Z",
                  "updated_at": "2024-05-25T09:54:27.535Z",
                  "order_no": null
                },
                {
                  "id": 2085,
                  "lesson_mcq_questions_id": 1005,
                  "answer": "sad",
                  "marked_as_right_answer": null,
                  "created_at": "2024-05-25T09:54:27.546Z",
                  "updated_at": "2024-05-25T09:54:27.546Z",
                  "order_no": null
                },
                {
                  "id": 2086,
                  "lesson_mcq_questions_id": 1005,
                  "answer": "sas",
                  "marked_as_right_answer": null,
                  "created_at": "2024-05-25T09:54:27.561Z",
                  "updated_at": "2024-05-25T09:54:27.561Z",
                  "order_no": null
                }
              ]
            }
          ],
          "background_image": null,
          "images": null,
          "videos": null,
          "audios": null,
          "created_at": "2024-05-25T09:54:27.501Z",
          "updated_at": "2024-05-25T09:54:27.501Z"
        }
      },
      "showQuestion":false,
      "showResult":false,
    }
  }
  else if(index==12){
    return {
      "stage":  {
        "id": "4072",
        "type": "lesson_markup_tool",
        "attributes": {
          "lesson_stage_id": 4174,
          "lessons_id": 1264,
          "stage_number": "7",
          "title": "OPEN MAIN",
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
          "audios": null,
          "created_at": "2024-05-25T09:54:59.841Z",
          "updated_at": "2024-05-25T09:54:59.841Z"
        }
      },
      "showQuestion":false,
      "showResult":false,
    }
  }
  else if(index==13){
    return {
      "stage":    {
        "id": "4073",
        "type": "lesson_markup_tool",
        "attributes": {
          "lesson_stage_id": 4175,
          "lessons_id": 1264,
          "stage_number": "8",
          "title": "KWL chart",
          "question": "sas",
          "videos_url": [],
          "description": [
            {
              "topic": "sad",
              "answer": ""
            },
            {
              "topic": "d",
              "answer": ""
            },
            {
              "topic": "d",
              "answer": ""
            }
          ],
          "canvas_data": null,
          "countdown_timer": null,
          "lesson_stage_name": "kwl_chart",
          "pairs": [],
          "questions": [],
          "background_image": null,
          "images": null,
          "videos": null,
          "audios": null,
          "created_at": "2024-05-25T09:57:24.619Z",
          "updated_at": "2024-05-25T09:57:24.619Z"
        }
      },
      "showQuestion":false,
      "showResult":false,
    }
  }
  else if (index==14){
    return {
      "stage":  {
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
      "showQuestion":true,
      "showResult":false,
    }
  }
  else if (index==15){
    return {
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
      "showQuestion":true,
      "showResult":false,
    }
  }
  else if (index==16){
    return {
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
          "countdown_timer": null,
          "quiz_stage_name": "open_ended_question",
          "matching_pairs": [],
          "questions": [],
          "background_image": null,
          "images": null,
          "videos": null,
          "music": null
        }
      },
      "showQuestion":true,
      "showResult":false,
    }
  }
  else if(index==17){
    return {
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
      "showQuestion":true,
      "showResult":true,
    }
  }
  else if(index==18){
    return {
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
      },
      "isPlaying":true,
      "seconds":10,
    }
  }
  else if(index==19){
    return {
      "stage": {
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
          "lesson_stage_name": ACTIONS.ADD_TEXT,
          "pairs": [],
          "questions": [],
          "background_image": null,
          "images": null,
          "videos": null,
          "created_at": "2024-04-26T07:05:51.010Z",
          "updated_at": "2024-04-26T07:05:51.010Z"
        }
      },
      "showQuestion":true,
      "showResult":false,
    }
  }
  else if(index==20){
    return {
      "stage": {
        "id": "2729",
        "type": "lesson_markup_tool",
        "attributes": {
          "lesson_stage_id": 384,
          "lesson_id": 472,
          "stage_number": "1B",
          "point": false,
          "double_point": false,
          "title": null,
          "description": null,
          "countdown_timer": "00:05",
          "lesson_stage_name": "MCQ",
          "matching_pairs": [],
          "questions": [
            {
              "question": {
                "id": 1376,
                "lesson_markup_tools_id": 2729,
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
      "showQuestion":true,
      "showResult":true,
    }
  }
  else if(index==21){
    return {
      "stage":  {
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
          "lesson_stage_name": ACTIONS.MCQ,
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
                  "marked_as_right_answer": index<=5?true:false,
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
      "showQuestion":true,
      "showResult":false,
    }
  }
  else{
    return {
      "stage":{
      "attributes": {
        "lesson_stage_id": 2658,
        "videos_url": [],
        "stage_number": index<=1 || index==4?"1":"1A",
        "questions": [
          {
            "options": [
              {
                "created_at": "2024-04-16T15:59:44.547Z",
                "lesson_mcq_questions_id": 514,
                "updated_at": "2024-04-16T15:59:44.547Z",
                "marked_as_right_answer": index<=5?true:false,
                "id": 961,
                "order_no": null,
                "answer": "Test 1"
              },
              {
                "order_no": null,
                "id": 962,
                "updated_at": "2024-04-16T15:59:44.556Z",
                "lesson_mcq_questions_id": 514,
                "marked_as_right_answer": false,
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
        "lesson_stage_name": index<=1?"polling_question":(index==2?ACTIONS.OPEN_ENDED_QUESTION:ACTIONS.MCQ),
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
    },
    "showQuestion":index==4,
    "showResult":index==5 || index==7?true:false,
    }
  }
}
jest.useFakeTimers();

// Set up a helper function to advance timers by a specified amount of time
const advanceTimersByTime = (time:number) => {
  jest.advanceTimersByTime(time);
};

const scrollIntoViewMock = jest.fn();
const mockElement = { scrollIntoView: scrollIntoViewMock,getBoundingClientRect: () => ({top:10,left:100,bottom:250,right:9999}) };
document.getElementById = jest.fn().mockReturnValue(mockElement);

const feature = loadFeature(
  "./__tests__/features/cflivestreamingsubfeature-scenario.web.feature"
);

defineFeature(feature, (test) => {
  beforeAll(()=>{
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
  
    if(index>=20){
      jest.spyOn(window, 'location', 'get').mockReturnValue({
        ...window.location,
        href: 'https://example.com?guestJoined=true'
      });
    }
    else{
      jest.spyOn(window, 'location', 'get').mockReturnValue({
        ...window.location,
        href: 'https://example.com'
      });
    }
      const headers = {
        get: jest.fn().mockReturnValue('application/json'),
        append: jest.fn(),
        delete: jest.fn(),
        getSetCookie: jest.fn(),
        has: jest.fn(),
        set: jest.fn(),
        forEach: jest.fn(),
        keys: jest.fn(),
        values: jest.fn(),
        entries: jest.fn(),
        [Symbol.iterator]: jest.fn(),
      }
      global.fetch = jest.fn().mockImplementation(()=>{
        return Promise.resolve({
          ok: true,
          status: 200,
          json: () => Promise.resolve({
            value: "Testing something!",
            error:"Request size exceeds the maximum allowed size of 200 MB"
          }),
          headers: headers,
          redirected: false,
          statusText: 'OK',
          url: '',
          clone: jest.fn(),
          body: null,
          bodyUsed: false,
          text: jest.fn(),
          arrayBuffer: jest.fn(),
          blob: jest.fn(),
          formData: jest.fn(),
        })
      })
    })

  test("Cflivestreamingsubfeature component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("Cflivestreamingsubfeature loading", () => {
      wrapper = shallow(<Cflivestreamingsubfeature {...screenProps} />);
    });

    then("Cflivestreamingsubfeature will load with out errors", () => {
      advanceTimersByTime(20)
      wrapper.update()
      expect(wrapper).toBeTruthy();
    });
  });
  test("StudentLiveStreaming component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("StudentLiveStreaming loading", () => {
      wrapper = shallow(<StudentLiveStreaming />);
    });

    then("StudentLiveStreaming will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("StudentChatHeader component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("StudentChatHeader loading", () => {
      wrapper = shallow(<StudentChatHeader />);
    });

    then("StudentChatHeader will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("StudentComments component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("StudentComments loading", () => {
      wrapper = shallow(<StudentComments {...studentCommentsMock} />);
    });

    then("StudentComments will load with out errors", () => {
      expect(wrapper).toBeTruthy();
      const studentImageView = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "studentImageView"
      );
      studentImageView.at(0).props().onClick()

      const studentPdfView = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "studentPdfView"
      );
      studentPdfView.at(0).props().onClick()
    });
  });
  test("StudentLiveScreen component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("StudentLiveScreen loading", () => {
      wrapper = shallow(<StudentLiveScreen {...liveScreenMock} />);
    });
    then("StudentLiveScreen will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("StudentLiveScreen KWL_CHART will load with out errors", () => {
      wrapper = shallow(<StudentLiveScreen {...liveScreenMock2} />);
      expect(wrapper).toBeTruthy();
    });
    then("StudentLiveScreen T_CHART will load with out errors", () => {
      wrapper = shallow(<StudentLiveScreen {...liveScreenMock3} />);
      expect(wrapper).toBeTruthy();
    });
    then("StudentLiveScreen WH_CHART will load with out errors", () => {
      wrapper = shallow(<StudentLiveScreen {...liveScreenMock4} />);
      expect(wrapper).toBeTruthy();
    });
    then("StudentLiveScreen SEED_DISCUSSION will load with out errors", () => {
      wrapper = shallow(<StudentLiveScreen {...liveScreenMock5} />);
      expect(wrapper).toBeTruthy();
    });
    then("StudentLiveScreen VENN_DIAGRAM will load with out errors", () => {
      wrapper = shallow(<StudentLiveScreen {...liveScreenMock6} />);
      expect(wrapper).toBeTruthy();
    });
    
  });
  test("StudentChartLive component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("StudentChartLive loading", () => {
      wrapper = shallow(<StudentChartLive {...liveScreenMock4.currentStage} />);
    });

    then("StudentChartLive will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });

  test("CflivestreamingsubfeatureController component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: CflivestreamingsubfeatureController;
    let message: Message;
    given("CflivestreamingsubfeatureController loading", () => {
      wrapper = shallow(<Cflivestreamingsubfeature {...screenProps} />);
      instance = wrapper.instance() as CflivestreamingsubfeatureController;
      
    });

    then("initializeFirebase will load with out errors",() => {
      window.localStorage.setItem("authToken", "token");
      instance.initFirebase()
      advanceTimersByTime(10)
    });

    then("componentDidMount will load with out errors", () => {
      window.localStorage.setItem("authToken", "token");
      instance.componentDidMount()
    });
    then("addChartSubmitData will load with out errors", () => {
      const mockData= [
        {
            "question": "2+2",
            "answer": "4"
        },
        {
            "question": "3+2",
            "answer": "5"
        }]
      instance.addChartSubmitData(mockData);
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
        {error:"Request size exceeds the maximum allowed size of 200 MB"}
      );
      instance.apiSubmitAnswerForChartStage = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      instance.showSuccessMessage()
      expect(wrapper.state("success")).toEqual(true);
    });
  });

  test("User navigates to Student LiveStreaming", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    window.localStorage.setItem("authToken", "token");
    window.localStorage.setItem("role", Roles.STUDENT);
    given("I am a Student joining live lesson", async () => {
      await act(async ()=>{
        wrapper = await mount(
          <BrowserRouter>
            <Cflivestreamingsubfeature  {...screenProps} />
          </BrowserRouter>
        );
      })
      wrapper.update();
    });
    when("I have seen lesson stream screen", () => {
      instance = wrapper.find("Cflivestreamingsubfeature").instance();
    })

    then("Screen will load with out errors",async ()=>{      
      const footer = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "live-footer"
      );
      await act(async ()=>{        
        await advanceTimersByTime(10)
      })
      wrapper.update();
      expect(footer.at(0)).toBeTruthy()
    })
  });

  test("User navigates to Student LiveStreaming in substage MCQ", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    window.localStorage.setItem("authToken", "token");
    window.localStorage.setItem("role", Roles.STUDENT);
    
    given("I am a Student joining live lesson", async () => {
      await act(async ()=>{
        wrapper = await mount(
          <BrowserRouter>
            <Cflivestreamingsubfeature  {...screenProps} />
          </BrowserRouter>
        );
      })
      wrapper.update();
    });
    when("I have seen lesson stream screen", () => {
      instance = wrapper.find("Cflivestreamingsubfeature").instance();
    })

    then("Screen will load with out errors",async ()=>{      
      const footer = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "live-footer"
      );
      await act(async ()=>{
        const receivedReqApiMessage = new Message(
          getName(MessageEnum.RestAPIResponceMessage)
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceDataMessage),
          receivedReqApiMessage.messageId
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceSuccessMessage),
          {"data":{"id":"497","type":"account","attributes":{"email":"minalist1@yopmail.com","full_name":"Minali St1","activated":true,"gender":null,"date_of_birth":null,"institution":"TestINS","summary":"","school_admin":null,"grade_id":null,"course":null,"teacher_id":475,"full_phone_number":"","first_name":null,"last_name":null,"account_type":null,"country_code":null,"profile_status":"complete","role":"Student","password":"Minali@123","phone_number":null,"image":"https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBZ2tIIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--b48db8f5a6d796ec70b04f34e93529aeb6702bb5/Untitled.jpeg","date_created":"26/04/2024","student_count":3,"teacher_count":76,"classes":[{"id":"114","type":"teacher_class","attributes":{"class_name":"Math class","class_code":"002034442282","start_date":null,"end_date":null,"class_status":"pending","created_at":"2024-04-10T06:41:22.384Z","updated_at":"2024-04-10T06:41:22.384Z","attachment":null,"full_name":null,"student_count":null,"teacher_id":475}},{"id":"115","type":"teacher_class","attributes":{"class_name":"Maths","class_code":"378328258897","start_date":null,"end_date":null,"class_status":"pending","created_at":"2024-04-16T10:31:35.643Z","updated_at":"2024-04-16T10:31:35.643Z","attachment":null,"full_name":null,"student_count":null,"teacher_id":475}},{"id":"119","type":"teacher_class","attributes":{"class_name":"addData","class_code":"531639481671","start_date":null,"end_date":null,"class_status":"pending","created_at":"2024-05-10T07:29:50.711Z","updated_at":"2024-05-10T07:29:50.711Z","attachment":null,"full_name":null,"student_count":null,"teacher_id":475}},{"id":"120","type":"teacher_class","attributes":{"class_name":"test","class_code":"340732529741","start_date":null,"end_date":null,"class_status":"pending","created_at":"2024-05-14T09:53:47.584Z","updated_at":"2024-05-14T09:53:47.584Z","attachment":null,"full_name":null,"student_count":null,"teacher_id":475}}],"updated_at":"2024-05-22T10:00:03.669Z"}}}
        );
        instance.apiGetStudentDetails = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Success", receivedReqApiMessage);
      })
      await act(async ()=>{        
        await advanceTimersByTime(10)
      })
      wrapper.update();
      await act(async ()=>{
        const receivedReqApiMessage = new Message(
          getName(MessageEnum.RestAPIResponceMessage)
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceDataMessage),
          receivedReqApiMessage.messageId
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceSuccessMessage),
          [{"id":913,"lesson_id":738,"lesson_markup_tools_id":2658,"account_id":497,"question":null,"correct_answer":null,"answers":[{"answer":"Test 2","question":"Poll","correct_answer":true,"teacher_correct_answer":"Test 1"}],"created_at":"2024-05-25T10:01:29.817Z","updated_at":"2024-05-25T10:01:29.840Z"}]
        );
        instance.stageAnswerApiId = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Success", receivedReqApiMessage);
      })
      expect(footer.at(0)).toBeTruthy()
      
    })

    then("Check Comments load without error",async ()=>{
      const chatOption: any = wrapper
        .find(`[data-testId="chatOption-Ask Teacher"]`)
        .at(0);
      chatOption.simulate('click',{target:{offsetLeft:1,offsetWidth:10}});
      expect(chatOption).toBeTruthy();
      wrapper.update();
      const msgInput: any = wrapper
        .find(`[data-test-id="message"]`)
        .at(0);
      msgInput.simulate('change',{value:"Test"});
      wrapper.update();


      const attachIcon: any = wrapper
        .find(`[data-test-id="attachIcon"]`)
        .at(0);
      attachIcon.simulate('click');
      wrapper.update();

      const filesDummy = [
        {
          type:"image/",
          name:"test1.png",
          size:2048
        },
        {
          type:"application/pdf",
          name:"test2.pdf",
          size:1024*4.5
        }
      ]
      const attachFileInput: any = wrapper
        .find(`[data-test-id="attachFileInput"]`)
        .at(0);
      attachFileInput.props().onChange({target:{files:filesDummy}});
      wrapper.update();

      const chatFileClose: any = wrapper
        .find(`[data-test-id="chatFileClose-1"]`)
        .at(0);
      chatFileClose.simulate('click');
      wrapper.update();

      const openEmojiPicker: any = wrapper
        .find(`[data-test-id="openEmojiPicker"]`)
        .at(0);
      openEmojiPicker.simulate('click');
      wrapper.update();
       
      const mainPicker: any = wrapper
        .find(`[data-test-id="mainPicker"]`)
        .at(0);
        mainPicker.props().onEmojiClick({emoji:"testing"})
      wrapper.update();
      await advanceTimersByTime(0)
      msgInput.simulate('keydown',{
        key: 'Enter',
        preventDefault: jest.fn(),
      });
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
        {url:"abcd.png",error:"Request size exceeds the maximum allowed size of 200 MB"}
      );
      instance.uploadFileApiId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Success", receivedReqApiMessage);

    })

    then("Check leave lesson",()=>{
      let lessonEnd = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "lessonEnd"
      ).at(0);
      const onClick = jest.spyOn(lessonEnd.props(), "onClick");
      lessonEnd.simulate("click");
      // expect(onClick).toHaveBeenCalled();
      wrapper.update();

      const closeLeaveLessonModal = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "closeLeaveLessonModal"
      ).at(0);
      closeLeaveLessonModal.simulate("click");
      wrapper.update();

      lessonEnd = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "lessonEnd"
      ).at(0);
      lessonEnd.simulate("click");
      wrapper.update();
      
      const saveLessonBtn = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "saveLessonBtn"
      ).at(0);
      saveLessonBtn.simulate("click");
      wrapper.update();

      const toggleSwitch = wrapper.findWhere(
        (node:any) => node.prop('data-test-id') === 'toggle'
      ).at(0);
    
      toggleSwitch.props().onChange({
        target: { checked: true }
      } as React.ChangeEvent<HTMLInputElement>);

      wrapper.update();

      const createStage = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "leaveLessonModal"
      ).at(0);
      
      createStage.props().exitAndSaveLesson(true)
      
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
            "id": "128",
            "type": "student_lesson_library",
            "attributes": {
              "account_id": 515,
              "lesson": {
                "data": {
                  "id": "3171",
                  "type": "lesson",
                  "attributes": {
                    "lesson_name": "Gdrive Lesson",
                    "lesson_objective": "",
                    "account_id": 507,
                    "teacher_classes_id": 301,
                    "start_time": null,
                    "end_time": null,
                    "start_date": "06/08/2024",
                    "end_date": "31/08/2024",
                    "lesson_code": "lesson21394450",
                    "lesson_status": "pending",
                    "status": "Complete",
                    "live_lesson": true,
                    "shared": false,
                    "shared_library_name": null,
                    "shared_library_type": null,
                    "downloaded": false,
                    "created_at": "2024-08-06T12:13:26.268Z",
                    "updated_at": "2024-08-08T08:51:25.180Z",
                    "whiteboard_data": {},
                    "lesson_attachment": null,
                    "class_name": "Java Live Class",
                    "total_stages": 3,
                    "images": null,
                    "size": 0,
                    "object_type": "lesson",
                    "teacher_class": {
                      "data": {
                        "id": "301",
                        "type": "teacher_class",
                        "attributes": {
                          "class_name": "Java Live Class",
                          "class_code": "380435610111",
                          "start_date": "2024-08-01",
                          "end_date": "2024-08-31",
                          "class_status": "Incomplete",
                          "created_at": "2024-08-01T06:46:22.642Z",
                          "updated_at": "2024-08-01T06:46:22.642Z",
                          "attachment": null,
                          "full_name": null,
                          "student_count": null,
                          "teacher_id": 507
                        }
                      }
                    },
                    "teacher_class_attributes": {
                      "id": 301,
                      "class_name": "Java Live Class",
                      "account_id": 507,
                      "created_at": "2024-08-01T06:46:22.642Z",
                      "updated_at": "2024-08-01T06:46:22.642Z",
                      "class_id": null,
                      "class_code": "380435610111",
                      "class_status": "Incomplete",
                      "start_date": "2024-08-01",
                      "end_date": "2024-08-31"
                    },
                    "user_groups_attributes": [],
                    "lesson_stages_attributes": [
                      {
                        "id": 9795,
                        "lessons_id": 3171,
                        "stage_type": "MCQ",
                        "created_at": "2024-08-06T12:14:14.532Z",
                        "updated_at": "2024-08-06T12:14:14.532Z"
                      },
                      {
                        "id": 9794,
                        "lessons_id": 3171,
                        "stage_type": "open_ended_question",
                        "created_at": "2024-08-06T12:13:55.898Z",
                        "updated_at": "2024-08-06T12:13:55.898Z"
                      },
                      {
                        "id": 9793,
                        "lessons_id": 3171,
                        "stage_type": "add_text",
                        "created_at": "2024-08-06T12:13:40.842Z",
                        "updated_at": "2024-08-06T12:13:40.842Z"
                      }
                    ],
                    "add_notes_attributes": [],
                    "lesson_markup_tools_attributes": [
                      {
                        "id": 9400,
                        "lesson_stage_id": 9795,
                        "lessons_id": 3171,
                        "created_at": "2024-08-06T12:14:14.542Z",
                        "updated_at": "2024-08-06T12:14:14.542Z",
                        "title": null,
                        "description": null,
                        "countdown_timer": null,
                        "stage_number": "3",
                        "question": null,
                        "videos_url": [],
                        "canvas_data": null
                      },
                      {
                        "id": 9399,
                        "lesson_stage_id": 9794,
                        "lessons_id": 3171,
                        "created_at": "2024-08-06T12:13:55.914Z",
                        "updated_at": "2024-08-06T12:13:55.914Z",
                        "title": "Open",
                        "description": "",
                        "countdown_timer": null,
                        "stage_number": "2",
                        "question": null,
                        "videos_url": [],
                        "canvas_data": null
                      },
                      {
                        "id": 9398,
                        "lesson_stage_id": 9793,
                        "lessons_id": 3171,
                        "created_at": "2024-08-06T12:13:40.855Z",
                        "updated_at": "2024-08-06T12:13:40.855Z",
                        "title": "Text",
                        "description": [
                          "asdasdasd"
                        ],
                        "countdown_timer": null,
                        "stage_number": "1",
                        "question": null,
                        "videos_url": [],
                        "canvas_data": {
                          "canvas": null,
                          "canvasSize": null,
                          "AddTextCanvas": null,
                          "addTextCanvasSize": "{\"height\":858,\"width\":665}"
                        }
                      }
                    ],
                    "calendar_events_attributes": [],
                    "lesson_student_answers_attributes": [],
                    "student_lesson_libraries_attributes": [
                      {
                        "id": 124,
                        "account_id": 515,
                        "lesson_id": 3171,
                        "created_at": "2024-08-08T08:51:25.163Z",
                        "updated_at": "2024-08-08T08:51:25.163Z"
                      },
                      {
                        "id": 125,
                        "account_id": 515,
                        "lesson_id": 3171,
                        "created_at": "2024-08-08T08:54:58.778Z",
                        "updated_at": "2024-08-08T08:54:58.778Z"
                      },
                      {
                        "id": 126,
                        "account_id": 515,
                        "lesson_id": 3171,
                        "created_at": "2024-08-08T08:55:40.322Z",
                        "updated_at": "2024-08-08T08:55:40.322Z"
                      },
                      {
                        "id": 127,
                        "account_id": 515,
                        "lesson_id": 3171,
                        "created_at": "2024-08-08T08:56:14.447Z",
                        "updated_at": "2024-08-08T08:56:14.447Z"
                      },
                      {
                        "id": 128,
                        "account_id": 515,
                        "lesson_id": 3171,
                        "created_at": "2024-08-08T08:58:54.189Z",
                        "updated_at": "2024-08-08T08:58:54.189Z"
                      }
                    ],
                    "account_downloads_attributes": []
                  }
                }
              }
            }
          }
        }      );
      instance.createLibraryApiId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Success", receivedReqApiMessage);
      
    })
  });

  test("Student submits answer to question", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    window.localStorage.setItem("authToken", "token");
    window.localStorage.setItem("role", Roles.STUDENT);
    
    given("I am a Student joining live lesson", async () => {
      
      await act(async ()=>{
        wrapper = await mount(
          <BrowserRouter>
            <Cflivestreamingsubfeature  {...screenProps} />
          </BrowserRouter>
        );
      })
    });
    when("I have seen lesson stream screen", () => {
      instance = wrapper.find("Cflivestreamingsubfeature").instance();
    })

    then("Screen will load with out errors",async ()=>{  
      await act(async ()=>{        
        await advanceTimersByTime(10)
      })
      wrapper.update();
    })

    then("User submits answer and sees result",async ()=>{
      // trigger show result by teacher
      instance.initFirebase()
      await act(async ()=>{        
        await advanceTimersByTime(10)
      })
      wrapper.update();
    })
  });

  test("Student submits answer to Matching Question", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    window.localStorage.setItem("authToken", "token");
    window.localStorage.setItem("role", Roles.STUDENT);
    
    given("I am a Student joining live lesson", async () => {
            await act(async ()=>{
        wrapper = await mount(
          <BrowserRouter>
            <Cflivestreamingsubfeature  {...screenProps} />
          </BrowserRouter>
        );
      })
    });
    when("I have seen lesson stream screen", () => {
      instance = wrapper.find("Cflivestreamingsubfeature").instance();
    })

    then("Screen will load with out errors",async ()=>{      
      const footer = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "live-footer"
      );
      await act(async ()=>{        
        await advanceTimersByTime(10)
      })
      wrapper.update();
      expect(footer.at(0)).toBeTruthy()
      
    })
  });
  
  test("Student submits answer to Polling Question", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    window.localStorage.setItem("authToken", "token");
    window.localStorage.setItem("role", Roles.STUDENT);
    
    given("I am a Student joining live lesson", async () => {
            await act(async ()=>{
        wrapper = await mount(
          <BrowserRouter>
            <Cflivestreamingsubfeature  {...screenProps} />
          </BrowserRouter>
        );
      })
    });
    when("I have seen lesson stream screen", () => {
      instance = wrapper.find("Cflivestreamingsubfeature").instance();
    })

    then("Screen will load with out errors",async ()=>{      
      const footer = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "live-footer"
      );
      await act(async ()=>{        
        await advanceTimersByTime(10)
      })
      wrapper.update();
      expect(footer.at(0)).toBeTruthy()
    })

    then("Check results for question",()=>{
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        [{options_id:1,option:"Python",percentage:50},{options_id:1,option:"Javascript",percentage:30},{options_id:1,option:"Go",percentage:20}]
      );
      instance.pollingQuestionApiId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Success", receivedReqApiMessage);
    })
  });

  test("Student submits answer to WordCloud Question", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    window.localStorage.setItem("authToken", "token");
    window.localStorage.setItem("role", Roles.STUDENT);
    
    given("I am a Student joining live lesson", async () => {
            await act(async ()=>{
        wrapper = await mount(
          <BrowserRouter>
            <Cflivestreamingsubfeature  {...screenProps} />
          </BrowserRouter>
        );
      })
    });
    when("I have seen lesson stream screen", () => {
      instance = wrapper.find("Cflivestreamingsubfeature").instance();
    })

    then("Screen will load with out errors",async ()=>{      
      const footer = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "live-footer"
      );      
      
      wrapper.update();
      
      await act(async ()=>{        
        await advanceTimersByTime(10)
      })
      wrapper.update();
      // await act(async ()=>{
        const receivedReqApiMessage = new Message(
          getName(MessageEnum.RestAPIResponceMessage)
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceDataMessage),
          receivedReqApiMessage.messageId
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceSuccessMessage),
          {message:"Stage id is invalid"}
        );
        instance.studentAnswerApiId = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Success", receivedReqApiMessage);

        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceSuccessMessage),
          [
            {
              "id": 430,
              "lesson_id": 1081,
              "lesson_markup_tools_id": 3705,
              "account_id": 501,
              "question": null,
              "correct_answer": null,
              "answers": [
                {
                  "answer": "test"
                },
                {
                  "answer": "physics"
                },
                {
                  "answer": "mathis"
                },
                {
                  "answer": "hindi"
                },
                {
                  "answer": "sanskrit"
                },
                {
                  "answer": "bio"
                }
              ],
              "created_at": "2024-05-17T11:39:00.151Z",
              "updated_at": "2024-05-17T11:39:00.151Z"
            },
            {
              "id": 439,
              "lesson_id": 1082,
              "lesson_markup_tools_id": 3705,
              "account_id": 501,
              "question": null,
              "correct_answer": null,
              "answers": [
                {
                  "answer": "ff"
                },
                {
                  "answer": "d"
                },
                {
                  "answer": "d"
                },
                {
                  "answer": "d"
                },
                {
                  "answer": "ddd"
                },
                {
                  "answer": "d"
                }
              ],
              "created_at": "2024-05-17T12:51:57.590Z",
              "updated_at": "2024-05-17T12:51:57.590Z"
            }
          ]
        );
        instance.studentAnswerApiId = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Success", receivedReqApiMessage);
      // })

      expect(footer.at(0)).toBeTruthy()
    })
    then("student answer",async ()=>{      
        
      
      wrapper.update();
      
      await act(async ()=>{        
        await advanceTimersByTime(10)
      })
      wrapper.update();
      // await act(async ()=>{
        const receivedReqApiMessage = new Message(
          getName(MessageEnum.RestAPIResponceMessage)
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceDataMessage),
          receivedReqApiMessage.messageId
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceSuccessMessage),
          [
            {
              "id": 912,
              "lesson_id": 1264,
              "lesson_markup_tools_id": 4068,
              "account_id": 497,
              "question": null,
              "correct_answer": null,
              "answers": [
                {
                  "answer": "English"
                },
                {
                  "answer": "Maths"
                }
              ],
              "created_at": "2024-05-25T10:00:28.187Z",
              "updated_at": "2024-05-25T10:00:28.187Z"
            },
            {
              "id": 925,
              "lesson_id": 1264,
              "lesson_markup_tools_id": 4068,
              "account_id": 497,
              "question": null,
              "correct_answer": null,
              "answers": [
                {
                  "answer": "Test1"
                },
                {
                  "answer": "Test2"
                }
              ],
              "created_at": "2024-05-26T12:02:47.460Z",
              "updated_at": "2024-05-26T12:02:47.460Z"
            }
          ]
        );
        instance.stageAnswerApiId = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Success", receivedReqApiMessage);
 
    })
    then ("Get wordcloud answer",async()=>{
      let getWordcloudAnswer = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      getWordcloudAnswer.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        getWordcloudAnswer.messageId
      );
      getWordcloudAnswer.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),       
          [
            {
                "text": "maths",
                "value": 2
            },
            {
                "text": "hindi",
                "value": 1
            },
            {
                "text": "python",
                "value": 1
            },
            {
                "text": "js",
                "value": 1
            },
            {
                "text": "ruby",
                "value": 1
            },
            {
                "text": "dummy",
                "value": 1
            },
            {
                "text": "css",
                "value": 1
            },
            {
                "text": "dsa",
                "value": 1
            }
        ]
      );
      instance.wordCloudAnswerApiId = getWordcloudAnswer.messageId;
      runEngine.sendMessage("successs", getWordcloudAnswer);
    })
  });


  test("StudentMatchingLive component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let wrapper2: any
    const TestComponent = ({ practiceData }: any) => {
      const [notesData, setNotesData] = useState<any[]>([]);
      let setNotesDataMock = jest.fn(setNotesData);



      return <StudentMatchingLive {...liveScreenMock7} />;
    };

    given("StudentMatchingLive loading", () => {
      wrapper = shallow(<StudentMatchingLive {...liveScreenMock7} />);
      wrapper2 = mount(<TestComponent {...liveScreenMock7} />)
    });

    then("StudentMatchingLive will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });

    when("I drag an option", () => {

      const result = {
        "draggableId": "0",
        "type": "DEFAULT",
        "source": {
          "index": 0,
          "droppableId": "droppable"
        },
        "reason": "DROP",
        "mode": "FLUID",
        "destination": {
          "droppableId": "droppable",
          "index": 1
        },
        "combine": null
      }

      const dragItem = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "dragDropContext"
      );      

      dragItem.props().onDragEnd(result)    
    
    });

    then("I will get the pairs aligned according to dragged item", () => {      
      const element = wrapper2.find('.makeStyles-matchingBoxA-318').at(1);
      expect(element.text()).toContain('aa');
    });

  });
  test("StudentWordCloud component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("StudentWordCloud loading", () => {
      wrapper = shallow(<StudentWordCloud {...wordCloudLiveScreenMock} />);
    });

    then("StudentWordCloud will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });

  test("Student joins lesson with MCQ", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    window.localStorage.setItem("authToken", "token");
    window.localStorage.setItem("role", Roles.STUDENT);
    
    given("I am a Student joining live lesson", async () => {
      index=8;
      await act(async ()=>{
        wrapper = await mount(
          <BrowserRouter>
            <Cflivestreamingsubfeature  {...screenProps} />
          </BrowserRouter>
        );
      })
    });
    when("I have seen lesson stream screen", () => {
      instance = wrapper.find("Cflivestreamingsubfeature").instance();
    })

    then("Screen will show result and student cannot submit",async ()=>{      
      const footer = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "live-footer"
      );      
      
      wrapper.update();
      
      await act(async ()=>{        
        await advanceTimersByTime(10)
      })
      wrapper.update();
      await act(async ()=>{
        const receivedReqApiMessage = new Message(
          getName(MessageEnum.RestAPIResponceMessage)
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceDataMessage),
          receivedReqApiMessage.messageId
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceSuccessMessage),
          [{"id":913,"lesson_id":1264,"lesson_markup_tools_id":4069,"account_id":497,"question":null,"correct_answer":null,"answers":[{"answer":"sa","question":"mcq main","correct_answer":true,"teacher_correct_answer":"sa"}],"created_at":"2024-05-25T10:01:29.817Z","updated_at":"2024-05-25T10:01:29.840Z"}]
        );
        instance.stageAnswerApiId = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Success", receivedReqApiMessage);
      })

      expect(footer.at(0)).toBeTruthy()
    })
  });
  test("Student joins lesson with matching question", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    window.localStorage.setItem("authToken", "token");
    window.localStorage.setItem("role", Roles.STUDENT);
    
    given("I am a Student joining live lesson", async () => {
      index=9;
      await act(async ()=>{
        wrapper = await mount(
          <BrowserRouter>
            <Cflivestreamingsubfeature  {...screenProps} />
          </BrowserRouter>
        );
      })
    });
    when("I have seen lesson stream screen", () => {
      instance = wrapper.find("Cflivestreamingsubfeature").instance();
    })

    then("Screen will show result and student cannot submit",async ()=>{      
      const footer = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "live-footer"
      );      
      
      wrapper.update();
      
      await act(async ()=>{        
        await advanceTimersByTime(10)
      })
      wrapper.update();
      await act(async ()=>{
        const receivedReqApiMessage = new Message(
          getName(MessageEnum.RestAPIResponceMessage)
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceDataMessage),
          receivedReqApiMessage.messageId
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceSuccessMessage),
          [
            {
              "id": 915,
              "lesson_id": 1264,
              "lesson_markup_tools_id": 4071,
              "account_id": 497,
              "question": null,
              "correct_answer": null,
              "answers": [
                {
                  "answer": "sd",
                  "question": "ss",
                  "correct_answer": true,
                  "teacher_correct_answer": "sd"
                },
                {
                  "answer": "da",
                  "question": "asda",
                  "correct_answer": true,
                  "teacher_correct_answer": "da"
                },
                {
                  "answer": "DASD",
                  "question": "asdsq",
                  "correct_answer": true,
                  "teacher_correct_answer": "DASD"
                }
              ],
              "created_at": "2024-05-25T10:03:17.802Z",
              "updated_at": "2024-05-25T10:03:17.812Z"
            }
          ]
        );
        instance.stageAnswerApiId = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Success", receivedReqApiMessage);
      })

      const nextBtn = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "next-btn"
      ).at(0);
      await act(async()=>{         
        await nextBtn.simulate("click");
      })
      wrapper.update()     

      const prevBtn = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "prev-btn"
      ).at(0);
      await act(async()=>{         
        await prevBtn.simulate("click");
      })
      wrapper.update() 
    })
  });
  test("Student joins lesson with polling question", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    window.localStorage.setItem("authToken", "token");
    window.localStorage.setItem("role", Roles.STUDENT);
    
    given("I am a Student joining live lesson", async () => {
      index=10;
      await act(async ()=>{
        wrapper = await mount(
          <BrowserRouter>
            <Cflivestreamingsubfeature  {...screenProps} />
          </BrowserRouter>
        );
      })
    });
    when("I have seen lesson stream screen", () => {
      instance = wrapper.find("Cflivestreamingsubfeature").instance();
    })

    then("Screen will show result and student cannot submit",async ()=>{      
      const footer = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "live-footer"
      );      
      
      wrapper.update();
      
      await act(async ()=>{        
        await advanceTimersByTime(10)
      })
      wrapper.update();
      await act(async ()=>{
        const receivedReqApiMessage = new Message(
          getName(MessageEnum.RestAPIResponceMessage)
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceDataMessage),
          receivedReqApiMessage.messageId
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceSuccessMessage),
          [{"id":914,"lesson_id":1264,"lesson_markup_tools_id":4070,"account_id":497,"question":"poll main","correct_answer":"as","answers":null,"created_at":"2024-05-25T10:02:33.236Z","updated_at":"2024-05-25T10:02:33.236Z"},{"id":926,"lesson_id":1264,"lesson_markup_tools_id":4070,"account_id":497,"question":"poll main","correct_answer":"sas","answers":null,"created_at":"2024-05-26T12:23:07.152Z","updated_at":"2024-05-26T12:23:07.152Z"}]
        );
        instance.stageAnswerApiId = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Success", receivedReqApiMessage);
      })

      expect(footer.at(0)).toBeTruthy()
    })
  });
  test("Student joins lesson with open ended question", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    window.localStorage.setItem("authToken", "token");
    window.localStorage.setItem("role", Roles.STUDENT);
    
    given("I am a Student joining live lesson", async () => {
      index=11;
      await act(async ()=>{
        wrapper = await mount(
          <BrowserRouter>
            <Cflivestreamingsubfeature  {...screenProps} />
          </BrowserRouter>
        );
      })
    });
    when("I have seen lesson stream screen", () => {
      instance = wrapper.find("Cflivestreamingsubfeature").instance();
    })

    then("Screen will show result and student cannot submit",async ()=>{      
      const footer = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "live-footer"
      );      
      
      wrapper.update();
      
      await act(async ()=>{        
        await advanceTimersByTime(10)
      })
      wrapper.update();
      await act(async ()=>{
        const receivedReqApiMessage = new Message(
          getName(MessageEnum.RestAPIResponceMessage)
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceDataMessage),
          receivedReqApiMessage.messageId
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceSuccessMessage),
          [{"id":916,"lesson_id":1264,"lesson_markup_tools_id":4072,"account_id":497,"question":"open_ended_question","correct_answer":null,"answers":[{"answer":"OPEN ANSWER"}],"created_at":"2024-05-25T10:04:51.090Z","updated_at":"2024-05-25T10:04:51.090Z"}]
        );
        instance.stageAnswerApiId = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Success", receivedReqApiMessage);
      })

      expect(footer.at(0)).toBeTruthy()
    })
  });
  test("Student joins lesson with kwl chart", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    window.localStorage.setItem("authToken", "token");
    window.localStorage.setItem("role", Roles.STUDENT);
    
    given("I am a Student joining live lesson", async () => {
      index=12;
      await act(async ()=>{
        wrapper = await mount(
          <BrowserRouter>
            <Cflivestreamingsubfeature  {...screenProps} />
          </BrowserRouter>
        );
      })
    });
    when("I have seen lesson stream screen", () => {
      instance = wrapper.find("Cflivestreamingsubfeature").instance();
    })

    then("Screen will show result and student cannot submit",async ()=>{      
      const footer = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "live-footer"
      );      
      
      wrapper.update();
      
      await act(async ()=>{        
        await advanceTimersByTime(10)
      })
      wrapper.update();
      let clickWhiteboard = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "screen-Whiteboard"
        ).at(0);    
      clickWhiteboard.simulate("click");

      clickWhiteboard = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "screen-Lesson"
        ).at(0);    
      clickWhiteboard.simulate("click");

      const maxminImg = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "maxminImg"
      );
      await act(async()=>{         
        await maxminImg.at(0).simulate("click");
      })
      
      wrapper.update();
      await act(async ()=>{
        const receivedReqApiMessage = new Message(
          getName(MessageEnum.RestAPIResponceMessage)
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceDataMessage),
          receivedReqApiMessage.messageId
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceSuccessMessage),
          [
            {
              "id": 917,
              "lesson_id": 1264,
              "lesson_markup_tools_id": 4073,
              "account_id": 497,
              "question": null,
              "correct_answer": null,
              "answers": [
                {
                  "answer": "",
                  "question": "sad"
                },
                {
                  "answer": "",
                  "question": "d"
                },
                {
                  "answer": "",
                  "question": "d"
                }
              ],
              "created_at": "2024-05-25T10:06:19.336Z",
              "updated_at": "2024-05-25T10:06:19.336Z"
            }
          ]
        );
        instance.stageAnswerApiId = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Success", receivedReqApiMessage);
      })

      expect(footer.at(0)).toBeTruthy()
    })
  });

  test("Student joins lesson with audio lesson", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    window.localStorage.setItem("authToken", "token");
    window.localStorage.setItem("role", Roles.STUDENT);
    
    given("I am a Student joining live lesson", async () => {
      index=17;
      await act(async ()=>{
        wrapper = await mount(
          <BrowserRouter>
            <Cflivestreamingsubfeature  {...screenProps} />
          </BrowserRouter>
        );
      })
    });
    when("I have seen lesson stream screen", () => {
      instance = wrapper.find("Cflivestreamingsubfeature").instance();
    })

    then("Screen will show audio being played",async ()=>{      
      
      wrapper.update();
      
      await act(async ()=>{        
        await advanceTimersByTime(10)
      })
      wrapper.update();
    })
  });

  test("Student joins Quiz with MCQ",({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    window.localStorage.setItem("authToken", "token");
    window.localStorage.setItem("role", Roles.STUDENT);
    
    given("I am a Student joining quiz", async () => {
      index=13
      type='quiz'
      
      await act(async ()=>{
        wrapper = await mount(
          <BrowserRouter>
            <Cflivestreamingsubfeature  {...screenProps} />
          </BrowserRouter>
        );
      })
    });
    when("I have seen quiz stream screen", () => {
      instance = wrapper.find("Cflivestreamingsubfeature").instance();
    })
    
    then("Student can submit answer to Quiz",async ()=>{ 
      
      await act(async ()=>{        
        await advanceTimersByTime(40)
      })
      wrapper.update();

      await act(async ()=>{        
        await advanceTimersByTime(3000)
      })
      wrapper.update();
      const firstOption = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "option-2663"
      ).at(0);
      await act(()=>{          
        firstOption.simulate('click')  
      })
      wrapper.update();

      const submitBtn = wrapper.findWhere(
        (node: any) => node.prop("data-testID") === "submit"
      ).at(0);
      await act(()=>{          
        submitBtn.simulate('click')  
      })  
      wrapper.update();
      
      const snackBarClose = wrapper.findWhere(
        (node: any) => node.prop("data-testId") === "SnackBar"
      ).at(0);
      await act(()=>{          
        snackBarClose.props().onClose()  
      })  
      wrapper.update();
      
      await act(async ()=>{
        const receivedReqApiMessage = new Message(
          getName(MessageEnum.RestAPIResponceMessage)
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceDataMessage),
          receivedReqApiMessage.messageId
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceSuccessMessage),
          [
            {
              "question": "MCQ: who will win the election?",
              "options": [
                  "BJP",
                  "congresss",
                  "AAP",
                  "No one"
              ],
              "teacher_correct_answer": "No one",
              "student_answer": "congress"
            }
          ]
        );
        instance.stageAnswerApiId = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Success", receivedReqApiMessage);
      })

    })
  });

  test("Student joins Quiz with Polling",({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    window.localStorage.setItem("authToken", "token");
    window.localStorage.setItem("role", Roles.STUDENT);
    
    given("I am a Student joining quiz", async () => {
      index=14
      await act(async ()=>{
        wrapper = await mount(
          <BrowserRouter>
            <Cflivestreamingsubfeature  {...screenProps} />
          </BrowserRouter>
        );
      })
    });
    when("I have seen quiz stream screen", () => {
      instance = wrapper.find("Cflivestreamingsubfeature").instance();
    })
    
    then("Student can submit answer to Quiz",async ()=>{ 
      
      await act(async ()=>{        
        await advanceTimersByTime(40)
      })
      wrapper.update();

      await act(async ()=>{        
        await advanceTimersByTime(1000)
      })
      wrapper.update();
      const closeQuizModal = wrapper.findWhere(
        (node: any) => node.prop("data-testId") === "closeQuizModal"
      ).at(0);
      await act(()=>{          
        closeQuizModal.simulate('click')  
      })  
      wrapper.update();

      const firstOption = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "option-2667"
      ).at(0);
      await act(()=>{          
        firstOption.simulate('click')  
      })
      wrapper.update();

      const submitBtn = wrapper.findWhere(
        (node: any) => node.prop("data-testID") === "submit"
      ).at(0);
    
      wrapper.update();
      
      await act(async ()=>{
        const receivedReqApiMessage = new Message(
          getName(MessageEnum.RestAPIResponceMessage)
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceDataMessage),
          receivedReqApiMessage.messageId
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceSuccessMessage),
          [
            {
              "question": "POllllllllin question",
              "options": [
                  "testing11111111111111",
                  "pollllllllllllllllllingggggggg",
                  "wwwwwwwwwwwwwwwwwwwwwww"
              ],
              "student_answer": "pollllllllllllllllllingggggggg"
            }
          ]
        );
        instance.stageAnswerApiId = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Success", receivedReqApiMessage);
      })

    })

    then("Show result to Student",()=>{
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        [{options_id:2668,option:"pollllllllllllllllllingggggggg",percentage:50},{options_id:2667,option:"testing11111111111111",percentage:30},{options_id:2669,option:"wwwwwwwwwwwwwwwwwwwwwww",percentage:20}]
      );
      instance.pollingQuestionApiId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Success", receivedReqApiMessage);
    })
  });

  test("Student joins Quiz with OpenEnded",({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    window.localStorage.setItem("authToken", "token");
    window.localStorage.setItem("role", Roles.STUDENT);
    
    given("I am a Student joining quiz", async () => {
      index=15
      await act(async ()=>{
        wrapper = await mount(
          <BrowserRouter>
            <Cflivestreamingsubfeature  {...screenProps} />
          </BrowserRouter>
        );
      })
    });
    when("I have seen quiz stream screen", () => {
      instance = wrapper.find("Cflivestreamingsubfeature").instance();
    })
    
    then("Student can submit answer to Quiz",async ()=>{ 
      
      await act(async ()=>{        
        await advanceTimersByTime(40)
      })
      wrapper.update();

      const firstOption = wrapper.findWhere(
        (node: any) => node.prop("data-testId") === "openEndedText"
      ).at(0);
      await act(()=>{          
        firstOption.props().onChange({target:{value:"Test Open Ended"}}) 
      })
      wrapper.update();

      const submitBtn = wrapper.findWhere(
        (node: any) => node.prop("data-testID") === "submit"
      ).at(0);
      await act(()=>{          
        submitBtn.simulate('click')  
      })  
      wrapper.update();
      
      await act(async ()=>{
        const receivedReqApiMessage = new Message(
          getName(MessageEnum.RestAPIResponceMessage)
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceDataMessage),
          receivedReqApiMessage.messageId
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceSuccessMessage),
          [
            {
              "question": "OPen ended question",
              "student_answer": "XXXX"
          }
          ]
        );
        instance.stageAnswerApiId = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Success", receivedReqApiMessage);
      })

    })
  });

  test("Student joins Quiz with Matching",({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    window.localStorage.setItem("authToken", "token");
    window.localStorage.setItem("role", Roles.STUDENT);
    
    given("I am a Student joining quiz", async () => {
      index=16
      await act(async ()=>{
        wrapper = await mount(
          <BrowserRouter>
            <Cflivestreamingsubfeature  {...screenProps} />
          </BrowserRouter>
        );
      })
    });
    when("I have seen quiz stream screen", () => {
      instance = wrapper.find("Cflivestreamingsubfeature").instance();
    })
    
    then("Student can submit answer to Quiz",async ()=>{ 
      
      await act(async ()=>{        
        await advanceTimersByTime(40)
      })
      wrapper.update();
      await act(async ()=>{
        const receivedReqApiMessage = new Message(
          getName(MessageEnum.RestAPIResponceMessage)
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceDataMessage),
          receivedReqApiMessage.messageId
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceSuccessMessage),
          {"data":{"id":"497","type":"account","attributes":{"email":"minalist1@yopmail.com","full_name":"Minali St1","activated":true,"gender":null,"date_of_birth":null,"institution":"TestINS","summary":"","school_admin":null,"grade_id":null,"course":null,"teacher_id":475,"full_phone_number":"","first_name":null,"last_name":null,"account_type":null,"country_code":null,"profile_status":"complete","role":"Student","password":"Minali@123","phone_number":null,"image":"https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBZ2tIIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--b48db8f5a6d796ec70b04f34e93529aeb6702bb5/Untitled.jpeg","date_created":"26/04/2024","student_count":3,"teacher_count":76,"classes":[{"id":"114","type":"teacher_class","attributes":{"class_name":"Math class","class_code":"002034442282","start_date":null,"end_date":null,"class_status":"pending","created_at":"2024-04-10T06:41:22.384Z","updated_at":"2024-04-10T06:41:22.384Z","attachment":null,"full_name":null,"student_count":null,"teacher_id":475}},{"id":"115","type":"teacher_class","attributes":{"class_name":"Maths","class_code":"378328258897","start_date":null,"end_date":null,"class_status":"pending","created_at":"2024-04-16T10:31:35.643Z","updated_at":"2024-04-16T10:31:35.643Z","attachment":null,"full_name":null,"student_count":null,"teacher_id":475}},{"id":"119","type":"teacher_class","attributes":{"class_name":"addData","class_code":"531639481671","start_date":null,"end_date":null,"class_status":"pending","created_at":"2024-05-10T07:29:50.711Z","updated_at":"2024-05-10T07:29:50.711Z","attachment":null,"full_name":null,"student_count":null,"teacher_id":475}},{"id":"120","type":"teacher_class","attributes":{"class_name":"test","class_code":"340732529741","start_date":null,"end_date":null,"class_status":"pending","created_at":"2024-05-14T09:53:47.584Z","updated_at":"2024-05-14T09:53:47.584Z","attachment":null,"full_name":null,"student_count":null,"teacher_id":475}}],"updated_at":"2024-05-22T10:00:03.669Z"}}}
        );
        instance.apiGetStudentDetails = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Success", receivedReqApiMessage);
      })
      await act(async ()=>{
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
            "current_stage_score": 15,
            "total_score": 15
          }
        );
        instance.quizScoreApiId = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Success", receivedReqApiMessage);
      })
      let closeQuizModal = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "closeQuizModal"
      ).at(0);
      await act(()=>{          
        closeQuizModal.simulate('click')  
      })  
      wrapper.update();

      const submitBtn = wrapper.findWhere(
        (node: any) => node.prop("data-testID") === "submit"
      ).at(0);
      await act(()=>{          
        submitBtn.simulate('click')  
      })  
      wrapper.update();
      
      await act(async ()=>{
        const receivedReqApiMessage = new Message(
          getName(MessageEnum.RestAPIResponceMessage)
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceDataMessage),
          receivedReqApiMessage.messageId
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceSuccessMessage),
          {message:"Stage id is invalid" }
        );
        instance.stageAnswerApiId = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Success", receivedReqApiMessage);

        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceSuccessMessage),
          [
            {
              "question": "1+1",
              "teacher_correct_answer": "2",
              "student_answer": "4"
            },
            {
                "question": "2+2",
                "teacher_correct_answer": "4",
                "student_answer": "2"
            },
            {
                "question": "3+3",
                "teacher_correct_answer": "6",
                "student_answer": "6"
            }
          ]
        );
        instance.stageAnswerApiId = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Success", receivedReqApiMessage);
      })

      let quizEnd = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "lessonEnd"
      ).at(0);
      quizEnd.simulate("click");
      wrapper.update();

      closeQuizModal = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "closeQuizModal"
      ).at(0);
      await act(()=>{          
        closeQuizModal.simulate('click')  
      })  
      wrapper.update();

          
      await act(async ()=>{
        const receivedReqApiMessage = new Message(
          getName(MessageEnum.RestAPIResponceMessage)
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceDataMessage),
          receivedReqApiMessage.messageId
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceSuccessMessage),
          {error:"Request size exceeds the maximum allowed size of 200 MB"}
        );
        instance.createQuizLibraryApiId = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Success", receivedReqApiMessage);

        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceSuccessMessage),
          "success"
        );
        instance.createQuizLibraryApiId = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Success", receivedReqApiMessage);
      })

    })
  });

  test("Student joins Lesson with substage",({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    window.localStorage.setItem("authToken", "token");
    window.localStorage.setItem("role", Roles.STUDENT);
    
    given("I am a Student joining live lesson", async () => {
      index=18;
      type='lesson'
      await act(async ()=>{
        wrapper = await mount(
          <BrowserRouter>
            <Cflivestreamingsubfeature  {...screenProps} />
          </BrowserRouter>
        );
      })
    });
    when("I have seen lesson stream screen", () => {
      instance = wrapper.find("Cflivestreamingsubfeature").instance();
    })

    then("Student can navigate between substages",async ()=>{      
      
      wrapper.update();
      
      await act(async ()=>{        
        await advanceTimersByTime(10)
      })
      wrapper.update();

      const nextBtn = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "next-btn"
      ).at(0);
      await act(async()=>{         
        await nextBtn.simulate("click");
      })
      wrapper.update()     

      await act(async()=>{         
        await nextBtn.simulate("click");
      })
      wrapper.update()  

      const prevBtn = wrapper.findWhere(
        (node: any) => node.prop("data-test-id") === "prev-btn"
      ).at(0);
      await act(async()=>{         
        await prevBtn.simulate("click");
      })
      wrapper.update() 
    })
  });

  test("Student joins Lesson with substage for results", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any;
    window.localStorage.setItem("authToken", "token");
    window.localStorage.setItem("role", Roles.STUDENT);
    
    given("I am a Student joining live lesson", async () => {
      index=18;
      await act(async ()=>{
        wrapper = await mount(
          <BrowserRouter>
            <Cflivestreamingsubfeature  {...screenProps} />
          </BrowserRouter>
        );
      })
    });
    when("I have seen lesson stream screen", () => {
      instance = wrapper.find("Cflivestreamingsubfeature").instance();
    })

    then("Student moved to stage where results are shown",async ()=>{      
      
      wrapper.update();
      await act(async ()=>{
        const receivedReqApiMessage = new Message(
          getName(MessageEnum.RestAPIResponceMessage)
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceDataMessage),
          receivedReqApiMessage.messageId
        );
  
        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceSuccessMessage),
          {"data":{"id":"497","type":"account","attributes":{"email":"minalist1@yopmail.com","full_name":"Minali St1","activated":true,"gender":null,"date_of_birth":null,"institution":"TestINS","summary":"","school_admin":null,"grade_id":null,"course":null,"teacher_id":475,"full_phone_number":"","first_name":null,"last_name":null,"account_type":null,"country_code":null,"profile_status":"complete","role":"Student","password":"Minali@123","phone_number":null,"image":"https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBZ2tIIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--b48db8f5a6d796ec70b04f34e93529aeb6702bb5/Untitled.jpeg","date_created":"26/04/2024","student_count":3,"teacher_count":76,"classes":[{"id":"114","type":"teacher_class","attributes":{"class_name":"Math class","class_code":"002034442282","start_date":null,"end_date":null,"class_status":"pending","created_at":"2024-04-10T06:41:22.384Z","updated_at":"2024-04-10T06:41:22.384Z","attachment":null,"full_name":null,"student_count":null,"teacher_id":475}},{"id":"115","type":"teacher_class","attributes":{"class_name":"Maths","class_code":"378328258897","start_date":null,"end_date":null,"class_status":"pending","created_at":"2024-04-16T10:31:35.643Z","updated_at":"2024-04-16T10:31:35.643Z","attachment":null,"full_name":null,"student_count":null,"teacher_id":475}},{"id":"119","type":"teacher_class","attributes":{"class_name":"addData","class_code":"531639481671","start_date":null,"end_date":null,"class_status":"pending","created_at":"2024-05-10T07:29:50.711Z","updated_at":"2024-05-10T07:29:50.711Z","attachment":null,"full_name":null,"student_count":null,"teacher_id":475}},{"id":"120","type":"teacher_class","attributes":{"class_name":"test","class_code":"340732529741","start_date":null,"end_date":null,"class_status":"pending","created_at":"2024-05-14T09:53:47.584Z","updated_at":"2024-05-14T09:53:47.584Z","attachment":null,"full_name":null,"student_count":null,"teacher_id":475}}],"updated_at":"2024-05-22T10:00:03.669Z"}}}
        );
        instance.apiGetStudentDetails = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Success", receivedReqApiMessage);
      })
      await act(async ()=>{        
        await advanceTimersByTime(10)
      })
      wrapper.update();
      index=19;
      instance.componentDidMount()
      await act(async ()=>{        
        await advanceTimersByTime(10)
      })
      wrapper.update();
      index=20
    })
  });

  test("Guest joins Lesson",({ given, when, then })=>{
    let wrapper: any;

    given("I am a Guest joining live lesson", async () => {
      storage.set("GuestName","Guest1")
      storage.set("GuestId","ABCD")
      await act(async ()=>{
        wrapper = await mount(
          <BrowserRouter>
            <Cflivestreamingsubfeature  {...screenProps} />
          </BrowserRouter>
        );
      })
    });
    when("I have seen lesson stream screen", async () => {
      await act(async ()=>{        
        await advanceTimersByTime(10)
      })
      wrapper.update();
      const loginBtn = wrapper.findWhere(
        (node: any) => node.prop("data-testID") === "loginMCQ"
      ).at(0);
      await act(async()=>{         
        await loginBtn.simulate("click");
      })
      
    })
  })

  test("Guest URL access without joining",({given,when,then})=>{
    let wrapper: any;

    given("I am a Guest joining live lesson", async () => {
      storage.remove("GuestId","ABCD")
      await act(async ()=>{
        wrapper = await mount(
          <BrowserRouter>
            <Cflivestreamingsubfeature  {...screenProps} />
          </BrowserRouter>
        );
      })
    });
    when("I am redireted to login screen", async () => {
      await act(async ()=>{        
        await advanceTimersByTime(10)
      })
      wrapper.update();
    })
  })
});

import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";
import {apiCall} from "../../../../components/src/ApiMock.web"

import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import AssessmentTable from "../../src/AssessmentTable.web";
const navigation = require("react-navigation");

const screenProps = {
  navigation: { navigate: jest.fn() },
  id: "AssessmentTest",
};

const feature = loadFeature(
  "./__tests__/features/AssessmentTable-scenario.web.feature"
);



defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });

  test("User navigates to AssessmentTest", ({ given, when, then }) => {
    let exampleBlockA: ShallowWrapper;
    let instance: AssessmentTable;

    given("I am a User loading AssessmentTest", () => {
      exampleBlockA = shallow(<AssessmentTable {...screenProps} />);
    });

    when("I navigate to the AssessmentTest", () => {
      instance = exampleBlockA.instance() as AssessmentTable;

      const sendFeedbackSucess = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      sendFeedbackSucess.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        sendFeedbackSucess.messageId
      );
      sendFeedbackSucess.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          data: {},
          meta: {},
        }
      );
      instance.sendQuestionFeedbackApiCallId = sendFeedbackSucess.messageId;
      runEngine.sendMessage("Unit Test", sendFeedbackSucess);

      const getFeedbackSucess = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      getFeedbackSucess.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        getFeedbackSucess.messageId
      );
      getFeedbackSucess.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          data: [
            {
                attributes: {
                    description: 'hello'
                }
            },
          ],
          meta: {},
        }
      );
      instance.getQuestionFeedbackApiCallId = getFeedbackSucess.messageId;
      runEngine.sendMessage("Unit Test", getFeedbackSucess);


      apiCall(instance,"getStudentAssignmentId",datas)
    });

    then("I can enter text with out errors", () => {
        apiCall(instance,"getCountryApiId",allData)

        // MCQ
        let handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click");
        
        let btnSendFeedbackMcq = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "btnSendFeedbackMcq"
        );
        btnSendFeedbackMcq.simulate("click");

        apiCall(instance,"getCountryApiId",allData)


        // textQuestion for mcqs
        handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click");
        apiCall(instance,"getCountryApiId",allData)
        handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click");
        apiCall(instance,"getCountryApiId",allData)

        handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click");
        
        let btnAddFeedbackTextQuestion = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "btnAddFeedbackTextQuestion"
        );
        btnAddFeedbackTextQuestion.simulate("click");

        apiCall(instance,"getCountryApiId",allData)

        expect(handelNext.prop('data-test-id')).toBe('handelNext')
    });

    then("I can click next and I can go to open ended question", () => {
        let handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click");

        let btnAddFeedbackOpenEnded = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "btnAddFeedbackOpenEnded"
        );
        btnAddFeedbackOpenEnded.simulate("click");

        apiCall(instance,"getCountryApiId",allData)
        expect(handelNext.prop('data-test-id')).toBe('handelNext')
    });

    then("I can click next and I can go to add multimedia question", () => {
        let handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click");
        apiCall(instance,"getCountryApiId",allData)

        handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click");

        apiCall(instance,"getCountryApiId",allData)

        handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click");

        let btnSendFeedbackAddMultimedia = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "btnSendFeedbackAddMultimedia"
        );
        btnSendFeedbackAddMultimedia.simulate("click");

        apiCall(instance,"getCountryApiId",allData)

        expect(handelNext.prop('data-test-id')).toBe('handelNext')
    });

    then("I can click next and I can go to matching question", () => {
        let handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click");

        apiCall(instance,"getCountryApiId",allData)
        expect(handelNext.prop('data-test-id')).toBe('handelNext')
    });

    then("I can click next and I can go to kwl chart question", () => {
        
        let handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click");

        let btnSendFeedbackDragDrop = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "btnSendFeedbackDragDrop"
        );
        btnSendFeedbackDragDrop.simulate("click");
        
        apiCall(instance,"getCountryApiId",allData)
        expect(handelNext.prop('data-test-id')).toBe('handelNext')
    });

    then("I can click next and I can go to t chart question", () => {
        let handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click");
        
        let BtnSendFeedbackChartQues = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "BtnSendFeedbackChartQues"
        );
        BtnSendFeedbackChartQues.simulate("click");

        apiCall(instance,"getStudentAssignmentId",datas)
        
        apiCall(instance,"getCountryApiId",allData)
        expect(handelNext.prop('data-test-id')).toBe('handelNext')
    });

    then("I can click next and I can go to seed discussion question", () => {
        let handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click");
        apiCall(instance,"getCountryApiId",allData)
        expect(handelNext.prop('data-test-id')).toBe('handelNext')
    });

    then("I can click next and I can go to wh chart question", () => {
        let handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click");
        apiCall(instance,"getCountryApiId",allData)
        expect(handelNext.prop('data-test-id')).toBe('handelNext')
    });

    then("I can click next and I can go to ven diagram question", () => {
        let handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click");

        let btnSendFeedbackWhChart = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "btnSendFeedbackWhChart"
        );
        // btnSendFeedbackWhChart.simulate("click");
        
        apiCall(instance,"getCountryApiId",allData)
        expect(handelNext.prop('data-test-id')).toBe('handelNext')
    });
    
    then("I can click next and I can go to add word cloud question", () => {
        let handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click");

        let btnSendFeedbackVenDiagram = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "btnSendFeedbackVenDiagram"
        );
        // btnSendFeedbackVenDiagram.simulate("click");

        handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click");

        handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click");
        
        apiCall(instance,"getCountryApiId",allData)
        expect(handelNext.prop('data-test-id')).toBe('handelNext')
    });

    then("I can send the feedback for every question", () => {
        let btnSendQuestionFeedback = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'btnSendQuestionFeedback')
        btnSendQuestionFeedback.simulate('click')
    })

    then("I can open and close the alert modal", () => {
        let btnCheckFeedbackValidation = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "btnCheckFeedbackValidation"
        )
        btnCheckFeedbackValidation.simulate("click");

        let btnSaveAndContinue = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "btnSaveAndContinue"
        )
        btnSaveAndContinue.simulate("click");

        let btnSendFeedbackNow = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "btnSendFeedbackNow"
        )
        btnSendFeedbackNow.simulate("click");

        let btnCloseAlertModal = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "btnCloseAlertModal"
        )
        btnCloseAlertModal.simulate("click");
        
        expect(btnCheckFeedbackValidation.prop('data-test-id')).toBe('btnCheckFeedbackValidation')
    });

    then("I can send Main Feedback", () => {
        const getFeedbackFailed = new Message(
            getName(MessageEnum.RestAPIResponceMessage)
          );
          getFeedbackFailed.addData(
            getName(MessageEnum.RestAPIResponceDataMessage),
            getFeedbackFailed.messageId
          );
          getFeedbackFailed.addData(
            getName(MessageEnum.RestAPIResponceSuccessMessage),
            {
              message: 'Please give all the feedback',
              meta: {},
            }
          );
          instance.sendMainFeedbackApiCallId = getFeedbackFailed.messageId;
          runEngine.sendMessage("Unit Test", getFeedbackFailed);
          
        const getFeedbackSucess = new Message(
            getName(MessageEnum.RestAPIResponceMessage)
          );
          getFeedbackSucess.addData(
            getName(MessageEnum.RestAPIResponceDataMessage),
            getFeedbackSucess.messageId
          );
          getFeedbackSucess.addData(
            getName(MessageEnum.RestAPIResponceSuccessMessage),
            {
              message: 'Done',
              meta: {},
            }
          );
          instance.sendMainFeedbackApiCallId = getFeedbackSucess.messageId;
          runEngine.sendMessage("Unit Test", getFeedbackSucess);
    });

    then("I can close the success modal", () => {
        const btnCloseModal = exampleBlockA.findWhere((node)=> node.prop('data-test-id') === 'btnCloseModal');
        btnCloseModal.simulate('click');
    });

    then("I can click on done and go to assign task", () => {
        const handleDoneAfterSendFeedback = exampleBlockA.findWhere((node)=> node.prop('data-test-id') === 'handleDoneAfterSendFeedback');
        handleDoneAfterSendFeedback.simulate('click');
    });

    then("I can leave the screen with out errors", () => {
        let handelBack = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "handelBack"
        ).first();
        
        handelBack.simulate("click");
        
        let btnBack = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "btnBack"
        ).first();
        
        btnBack.simulate("click");
        expect(btnBack.prop('data-test-id')).toBe('btnBack')
    });
  });
});


const allData = {
    "data": [
        {
            "id": "463",
            "type": "assignment_markup_tool",
            'hello': 1,
            "attributes": {
                "assignment_stage_id": 491,
                "assignments_id": 340,
                "stage_number": "1",
                "title": "Hi I'm Stage 1 text (1st stage 1st created)",
                "question": null,
                "videos_url": [],
                "description": [
                    "Stage 1 Desc"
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
            "id": "464",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 492,
                "assignments_id": 340,
                "stage_number": "1",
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
                            "id": 139,
                            "assignment_markup_tools_id": 464,
                            "question": "What is square of 2? (second stage direct 2nd created) ",
                            "created_at": "2024-06-05T10:56:18.668Z",
                            "updated_at": "2024-06-05T10:56:18.668Z"
                        },
                        "question_background_image": null,
                        "options": [
                            {
                                "id": 307,
                                "assignment_mcq_questions_id": 139,
                                "answer": "1",
                                "marked_as_right_answer": false,
                                "order_no": null,
                                "created_at": "2024-06-05T10:56:18.680Z",
                                "updated_at": "2024-06-05T10:56:18.680Z"
                            },
                            {
                                "id": 308,
                                "assignment_mcq_questions_id": 139,
                                "answer": "4",
                                "marked_as_right_answer": true,
                                "order_no": null,
                                "created_at": "2024-06-05T10:56:18.689Z",
                                "updated_at": "2024-06-05T10:56:18.689Z"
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
            "id": "465",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 493,
                "assignments_id": 340,
                "stage_number": "3",
                "title": "stage 3 title (created 3 )",
                "question": null,
                "videos_url": [],
                "description": [
                    "stage 3 desc"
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
            "id": "466",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 494,
                "assignments_id": 340,
                "stage_number": "3A",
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
                            "id": 140,
                            "assignment_markup_tools_id": 466,
                            "question": "what is a? (created 4th, 3A)",
                            "created_at": "2024-06-05T10:58:31.476Z",
                            "updated_at": "2024-06-05T10:58:31.476Z"
                        },
                        "question_background_image": null,
                        "options": [
                            {
                                "id": 309,
                                "assignment_mcq_questions_id": 140,
                                "answer": "number",
                                "marked_as_right_answer": false,
                                "order_no": null,
                                "created_at": "2024-06-05T10:58:31.488Z",
                                "updated_at": "2024-06-05T10:58:31.488Z"
                            },
                            {
                                "id": 310,
                                "assignment_mcq_questions_id": 140,
                                "answer": "alphabate",
                                "marked_as_right_answer": true,
                                "order_no": null,
                                "created_at": "2024-06-05T10:58:31.498Z",
                                "updated_at": "2024-06-05T10:58:31.498Z"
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
            "id": "467",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 495,
                "assignments_id": 340,
                "stage_number": "3B",
                "title": "Hi I'm open quesiton (created 5th, 3B)",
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
            "id": "468",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 496,
                "assignments_id": 340,
                "stage_number": "4",
                "title": "hello open question (created 6th)",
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
            "id": "469",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 498,
                "assignments_id": 340,
                "stage_number": "5",
                "title": "multimedia",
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
                "images": [
                    {
                        "id": 1974,
                        "url": "asdflkjsdf"
                    }
                ],
                "videos": [{url: 'asfd'}]
            }
        },
        {
            "id": "516",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 549,
                "assignments_id": 340,
                "stage_number": "5A",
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
                            "id": 150,
                            "assignment_markup_tools_id": 516,
                            "question": "what is multimedia ",
                            "created_at": "2024-06-07T14:21:19.546Z",
                            "updated_at": "2024-06-07T14:21:19.546Z"
                        },
                        "question_background_image": null,
                        "options": [
                            {
                                "id": 336,
                                "assignment_mcq_questions_id": 150,
                                "answer": "abc",
                                "marked_as_right_answer": false,
                                "order_no": null,
                                "created_at": "2024-06-07T14:21:19.562Z",
                                "updated_at": "2024-06-07T14:21:19.562Z"
                            },
                            {
                                "id": 337,
                                "assignment_mcq_questions_id": 150,
                                "answer": "fasdf",
                                "marked_as_right_answer": true,
                                "order_no": null,
                                "created_at": "2024-06-07T14:21:19.570Z",
                                "updated_at": "2024-06-07T14:21:19.570Z"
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
            "id": "467",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 495,
                "assignments_id": 340,
                "stage_number": "5B",
                "title": "Hi I'm open quesiton (created 5th, 3B)",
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
            "id": "611",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 657,
                "assignments_id": 381,
                "stage_number": "7",
                "title": "Match the following square stage 7th create 9th",
                "question": null,
                "videos_url": [],
                "description": null,
                "countdown_timer": null,
                "assignment_stage_name": "matching_question",
                "assignment_sub_stage_name": [],
                "pairs": [
                    {
                        "id": 1707,
                        "pair_question": "1",
                        "pair_answer": "1",
                        "pair_correct_answer": "1",
                        "order_no": 1,
                        "lesson_markup_tools_id": null,
                        "created_at": "2024-06-13T05:15:56.918Z",
                        "updated_at": "2024-06-13T05:15:56.918Z",
                        "quiz_markup_tools_id": null,
                        "assignment_markup_tools_id": 611
                    },
                    {
                        "id": 1708,
                        "pair_question": "4",
                        "pair_answer": "16",
                        "pair_correct_answer": "25",
                        "order_no": 2,
                        "lesson_markup_tools_id": null,
                        "created_at": "2024-06-13T05:15:56.926Z",
                        "updated_at": "2024-06-13T05:15:56.926Z",
                        "quiz_markup_tools_id": null,
                        "assignment_markup_tools_id": 611
                    },
                    {
                        "id": 1709,
                        "pair_question": "5",
                        "pair_answer": "25",
                        "pair_correct_answer": "25",
                        "order_no": 3,
                        "lesson_markup_tools_id": null,
                        "created_at": "2024-06-13T05:15:56.931Z",
                        "updated_at": "2024-06-13T05:15:56.931Z",
                        "quiz_markup_tools_id": null,
                        "assignment_markup_tools_id": 611
                    },
                    {
                        "id": 1710,
                        "pair_question": "2",
                        "pair_answer": "4",
                        "pair_correct_answer": "4",
                        "order_no": 4,
                        "lesson_markup_tools_id": null,
                        "created_at": "2024-06-13T05:15:56.937Z",
                        "updated_at": "2024-06-13T05:15:56.937Z",
                        "quiz_markup_tools_id": null,
                        "assignment_markup_tools_id": 611
                    }
                ],
                "questions": [],
                "background_image": null,
                "images": null,
                "videos": null
            }
        },
        {
            "id": "599",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 645,
                "assignments_id": 378,
                "stage_number": "8",
                "title": "",
                "question": "Data Sceince",
                "videos_url": [],
                "description": [
                    {
                        "topic": "",
                        "answer": ""
                    },
                    {
                        "topic": "",
                        "answer": ""
                    },
                    {
                        "topic": "",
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
            "id": "607",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 653,
                "assignments_id": 381,
                "stage_number": "9",
                "title": "this is t-chart question stage 3 created 5th ",
                "question": "please do not use chatGPT<br>",
                "videos_url": [],
                "description": [
                    {
                        "topic": "what is the first law of thermodynamics",
                        "answer": ""
                    },
                    {
                        "topic": "what is the second law of thermodynamics",
                        "answer": ""
                    }
                ],
                "countdown_timer": null,
                "assignment_stage_name": "t_chart",
                "assignment_sub_stage_name": [],
                "pairs": [],
                "questions": [],
                "background_image": null,
                "images": null,
                "videos": null
            }
        },
        {
            "id": "609",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 655,
                "assignments_id": 381,
                "stage_number": "10",
                "title": "this is seed discussion ques. stage 5th created 7th",
                "question": "write something..........<br>",
                "videos_url": [],
                "description": [
                    {
                        "topic": "what is ab",
                        "answer": ""
                    },
                    {
                        "topic": "what is ac",
                        "answer": ""
                    },
                    {
                        "topic": "what is ad",
                        "answer": ""
                    },
                    {
                        "topic": "what is ae",
                        "answer": ""
                    }
                ],
                "countdown_timer": null,
                "assignment_stage_name": "seed_discussion",
                "assignment_sub_stage_name": [],
                "pairs": [],
                "questions": [],
                "background_image": null,
                "images": null,
                "videos": null
            }
        },
        {
            "id": "610",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 656,
                "assignments_id": 381,
                "stage_number": "11",
                "title": "this is WH-chart question",
                "question": "write topics here according to you<br>",
                "videos_url": [],
                "description": [
                    {
                        "topic": "what is abcd",
                        "answer": ""
                    },
                    {
                        "topic": "what is efgh",
                        "answer": ""
                    },
                    {
                        "topic": "what is jklm",
                        "answer": ""
                    },
                    {
                        "topic": "what is nopq",
                        "answer": ""
                    },
                    {
                        "topic": "what is rstu",
                        "answer": ""
                    },
                    {
                        "topic": "what is vwxyz",
                        "answer": ""
                    }
                ],
                "countdown_timer": null,
                "assignment_stage_name": "wh_chart",
                "assignment_sub_stage_name": [],
                "pairs": [],
                "questions": [],
                "background_image": null,
                "images": null,
                "videos": null
            }
        },
        {
            "id": "608",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 654,
                "assignments_id": 381,
                "stage_number": "12",
                "title": "this is vendiagram question? stage 4th create 6th",
                "question": "enter answer in diagram<br>",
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
                "countdown_timer": null,
                "assignment_stage_name": "venn_diagram",
                "assignment_sub_stage_name": [],
                "pairs": [],
                "questions": [],
                "background_image": null,
                "images": null,
                "videos": null
            }
        },
        {
            "id": "620",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 666,
                "assignments_id": 386,
                "stage_number": "2",
                "title": "what is wordcloud",
                "question": null,
                "videos_url": [],
                "description": [
                    {
                        "answer1": ""
                    },
                    {
                        "answer2": ""
                    }
                ],
                "countdown_timer": null,
                "assignment_stage_name": "add_word_cloud",
                "assignment_sub_stage_name": [],
                "pairs": [],
                "questions": [],
                "background_image": null,
                "images": null,
                "videos": null
            }
        },
        {
            "id": "620",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 9622,
                "assignments_id": 386,
                "stage_number": "13",
                "title": "",
                "question": null,
                "videos_url": [],
                "description": [
                    {
                        "answer1": ""
                    },
                    {
                        "answer2": ""
                    }
                ],
                "countdown_timer": null,
                "assignment_stage_name": "add_word_cloud",
                "assignment_sub_stage_name": [],
                "pairs": [],
                "questions": [],
                "background_image": null,
                "images": null,
                "videos": null
            }
        }, 
        {
            "id": "464",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 492,
                "assignments_id": 340,
                "stage_number": "14",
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
                            "id": 139,
                            "assignment_markup_tools_id": 464,
                            "question": "What is square of 2? (second stage direct 2nd created) ",
                            "created_at": "2024-06-05T10:56:18.668Z",
                            "updated_at": "2024-06-05T10:56:18.668Z"
                        },
                        "question_background_image": null,
                        "options": [
                            {
                                "id": 307,
                                "assignment_mcq_questions_id": 139,
                                "answer": "1",
                                "marked_as_right_answer": false,
                                "order_no": null,
                                "created_at": "2024-06-05T10:56:18.680Z",
                                "updated_at": "2024-06-05T10:56:18.680Z"
                            },
                            {
                                "id": 308,
                                "assignment_mcq_questions_id": 139,
                                "answer": "4",
                                "marked_as_right_answer": true,
                                "order_no": null,
                                "created_at": "2024-06-05T10:56:18.689Z",
                                "updated_at": "2024-06-05T10:56:18.689Z"
                            }
                        ]
                    }
                ],
                "background_image": null,
                "images": null,
                "videos": null
            }
        },     
    ],
    "meta": {
        "assignment_name": "assignment 3"
    }
}

const datas = {
	"data": [
        {
          "id": "811",
          "type": "student_answer",
          "attributes": {
            "assignment_stage_id": 645,
            "account_id": 631,
            "assignment_id": 726,
            "correct_answer": null,
            "answers": [
              {
                "answer": "1"
              },
              {
                "answer": "2"
              },
              {
                "answer": "3"
              },
              {
                "answer": "4"
              }
            ],
            "created_at": "2024-07-18T14:41:46.107Z",
            "updated_at": "2024-07-18T14:41:46.107Z"
          }
        },
        {
            "id": "811",
            "type": "student_answer",
            "attributes": {
              "assignment_stage_id": 5646,
              "account_id": 631,
              "assignment_id": 726,
              "correct_answer": null,
              "answers": [
                {
                  "answer": "1"
                },
                {
                  "answer": "2"
                },
                {
                  "answer": "3"
                },
                {
                  "answer": "4"
                }
              ],
              "created_at": "2024-07-18T14:41:46.107Z",
              "updated_at": "2024-07-18T14:41:46.107Z"
            }
        },
        {
            "id": "811",
            "type": "student_answer",
            "attributes": {
              "assignment_stage_id": 657,
              "account_id": 631,
              "assignment_id": 726,
              "correct_answer": null,
              "answers": [
                {
                  "answer": "1",
                  "question": "1",
                },
                {
                  "answer": "2"
                },
                {
                  "answer": "3"
                },
                {
                  "answer": "4"
                }
              ],
              "created_at": "2024-07-18T14:41:46.107Z",
              "updated_at": "2024-07-18T14:41:46.107Z"
            }
        },
      ]
}
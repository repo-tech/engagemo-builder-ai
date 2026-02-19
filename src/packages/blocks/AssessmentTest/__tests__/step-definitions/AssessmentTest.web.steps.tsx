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
import AssessmentTest from "../../src/AssessmentTest.web";
const navigation = require("react-navigation");

const screenProps = {
  navigation: navigation,
  id: "AssessmentTest",
};

const feature = loadFeature(
  "./__tests__/features/AssessmentTest-scenario.web.feature"
);



defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
    const mockParsedData = { key: 'mockedValue' };
        const originalJSONParse = JSON.parse;
        JSON.parse = jest.fn().mockImplementation(() => mockParsedData);
     
    

  });

  test("User navigates to AssessmentTest", ({ given, when, then }) => {
    let exampleBlockA: ShallowWrapper;
    let instance: AssessmentTest;

    given("I am a User loading AssessmentTest", () => {
      exampleBlockA = shallow(<AssessmentTest {...screenProps} />);
    });

    when("I navigate to the AssessmentTest", () => {
      instance = exampleBlockA.instance() as AssessmentTest;
    });

    then("AssessmentTest will load with out errors", () => {
      expect(exampleBlockA).toBeTruthy();
    });


    then("I can enter all data and can click on all btns", () => {
 
        apiCall(instance,"getCountryApiId",polling_question)
        let selectAnswerMcq = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "selectAnswerMcq"
        ).first();
        selectAnswerMcq.simulate("click");

        let submitAnswerMcq = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "submitAnswerMcq"
        ).first();
        submitAnswerMcq.simulate("click");

        let editDataMcq = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "editDataMcq"
        ).first();
        editDataMcq.simulate("click");
        

        apiCall(instance,"getCountryApiId",add_word_cloud)
        let wordCloudHandel = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "wordCloudHandel"
        ).first();
        wordCloudHandel.simulate("change",{target:{value:"test"}});

        let submitAnswerword = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "submitAnswerword"
        ).first();
        submitAnswerword.simulate("click");

        let editDataMcqword = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "editDataMcqword"
        ).first();
        editDataMcqword.simulate("click");
          

        apiCall(instance,"getCountryApiId",matching_question)
        let submitAnswerdrop = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "submitAnswerdrop"
        ).first();
        submitAnswerdrop.simulate("click");

        let editDataMcqsdrage = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "editDataMcqsdrage"
        ).first();
        editDataMcqsdrage.simulate("click");

        let handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click");


        apiCall(instance,"getCountryApiId",kwl_chart)
        let chartQuestionHandel = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "chartQuestionHandel"
        ).first();
        expect(chartQuestionHandel.prop('value')).toBe('');
        chartQuestionHandel.simulate("change",{target:{value: "test"}});

        let submitAnswerChart = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "submitAnswerChart"
        ).first();
        submitAnswerChart.simulate("click");

        let editDataChart = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "editDataChart"
        ).first();
        editDataChart.simulate("click");


        apiCall(instance,"getCountryApiId",t_chart)
        apiCall(instance,"getCountryApiId",seed_discussion)
        apiCall(instance,"getCountryApiId",wh_chart)

        let chartQuestionHandelSec = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "chartQuestionHandelSec"
        ).first();
        chartQuestionHandelSec.simulate("change",{target:{value:"test"}});

        let submitAnswerwhChart = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "submitAnswerwhChart"
        ).first();
        submitAnswerwhChart.simulate("click");

        let editDataWhChart = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "editDataWhChart"
        ).first();
        editDataWhChart.simulate("click");

        apiCall(instance,"getCountryApiId",open_ended_question)

        
        let handelOpenEnded = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelOpenEnded"
        ).first();
        handelOpenEnded.simulate("change",{target:{value:"test"}});

        let submitAnsweropenended = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "submitAnsweropenended"
        ).first();
        submitAnsweropenended.simulate("click");

        let editDataOpenEnded = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "editDataOpenEnded"
        ).first();
        editDataOpenEnded.simulate("click");


        apiCall(instance,"getCountryApiId",add_multimediaImageNull) 
        apiCall(instance,"getCountryApiId",add_multimediaVideosNull)
        apiCall(instance,"getCountryApiId",add_multimedia)
        apiCall(instance,"getCountryApiId",venn_diagram)

        let chartQuestionHandelvennDiagram = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "chartQuestionHandelvennDiagram"
        ).first();
        chartQuestionHandelvennDiagram.simulate("change",{target:{value:"test"}});

        let submitAnswervenn_diagram = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "submitAnswervenn_diagram"
        ).first();
        submitAnswervenn_diagram.simulate("click");

        let editDataVenn = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "editDataVenn"
        ).first();
        editDataVenn.simulate("click");

        expect(editDataVenn.prop('data-test-id')).toBe('editDataVenn')
    });

    then("I can click next and i go next quetion", () => {
        
        let handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click");

        handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click");
        
        const mulData = {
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
                        "stage_number": "2",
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
                }
            ],
            "meta": {
                "assignment_name": "assignment 3"
            }
        }
        apiCall(instance,"getCountryApiId",mulData)


        handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click"); 

        apiCall(instance,"getCountryApiId",mulData)


        handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click"); 

        apiCall(instance,"getCountryApiId",mulData)


        handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click"); 

        apiCall(instance,"getCountryApiId",mulData)
        

        let selectAnswer = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "selectAnswer"
        ).first();
        selectAnswer.simulate("click");
        
        let submitAnswer = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "submitAnswer"
        ).first();
        submitAnswer.simulate("click");

        let editData = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "editData"
        ).first();
        editData.simulate("click");

        handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click"); 
        
        apiCall(instance,"getCountryApiId",mulData)


        handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click"); 

        apiCall(instance,"getCountryApiId",mulData)


        handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click"); 

        apiCall(instance,"getCountryApiId",mulData)


        handelNext = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "handelNext"
        ).first();
        handelNext.simulate("click"); 

        apiCall(instance,"getCountryApiId",mulData)
        
        let selectAnswerMultimedia = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "selectAnswerMultimedia"
        ).first();
        selectAnswerMultimedia.simulate("click");

        let submitAnswerMultimedia = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "submitAnswerMultimedia"
        ).first();
        submitAnswerMultimedia.simulate("click");

        const postSubmitSucess = new Message(
            getName(MessageEnum.RestAPIResponceMessage)
          );
          postSubmitSucess.addData(
            getName(MessageEnum.RestAPIResponceDataMessage),
            postSubmitSucess.messageId
          );
          postSubmitSucess.addData(
            getName(MessageEnum.RestAPIResponceSuccessMessage),
            {
              data: {id: '1'},
              meta: {},
            }
          );
          instance.submitPostApiId = postSubmitSucess.messageId;
          runEngine.sendMessage("Unit Test", postSubmitSucess);


          const createLibraryAssignmentRequest = new Message(
            getName(MessageEnum.RestAPIResponceMessage)
          );
          createLibraryAssignmentRequest.addData(
            getName(MessageEnum.RestAPIResponceDataMessage),
            createLibraryAssignmentRequest.messageId
          );
          createLibraryAssignmentRequest.addData(
            getName(MessageEnum.RestAPIResponceSuccessMessage),
            {
              error: 'Request size exceeds the maximum allowed size of 200 MB',
            }
          );
          instance.createLibraryAssignmentApiCallId = createLibraryAssignmentRequest.messageId;
          runEngine.sendMessage("Unit Test", createLibraryAssignmentRequest);
          

        let btnCloseModal = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "btnCloseModal"
        );
        btnCloseModal.simulate("click");

        expect(submitAnswerMultimedia.prop('data-test-id')).toBe('submitAnswerMultimedia')
    });

    then("I can mark assignment as completed", () => {
        let btnMarkAsCompleted = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "btnMarkAsCompleted"
        );
        btnMarkAsCompleted.simulate("click");

        expect(btnMarkAsCompleted.prop('data-test-id')).toBe('btnMarkAsCompleted')
    });

    then("I can leave the screen with out errors", () => {
        let btnBack = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "btnBack"
        );
        btnBack.simulate("click");

      instance.componentWillUnmount();
      expect(exampleBlockA).toBeTruthy();
    });
  });


  test("User navigates to AssessmentTests", ({ given, when, then }) => {
    let exampleBlockA: ShallowWrapper;
    let instance: AssessmentTest;

    given("I am a User loading AssessmentTests", () => {
      exampleBlockA = shallow(<AssessmentTest {...screenProps} />);
    });

    when("I navigate to the AssessmentTests", () => {
      instance = exampleBlockA.instance() as AssessmentTest;
    });

    then("AssessmentTests will load with out errors", () => {
      expect(exampleBlockA).toBeTruthy();
    });

    then("I can enter all data and can click on all btns", () => {
        apiCall(instance,"getCountryApiId", allDatas)

        let submitAnswerMcq = exampleBlockA.findWhere(
            (node) => node.prop("data-test-id") === "submitAnswerMcq"
        ).first();
        submitAnswerMcq.simulate("click");
        expect(submitAnswerMcq.prop('data-test-id')).toBe('submitAnswerMcq')
    });

    then("I can leave the screen with out errors", () => {
        instance.componentWillUnmount();
        expect(exampleBlockA).toBeTruthy();
    });
  });
});

const allDatas = {
    "data": [
        {
            "id": "4521",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 654,
                "assignments_id": 6454,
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
    ],
    "meta": {
        "assignment_name": "assignment 3"
    }
}

const polling_question = {
    "data": [
        {
            "id": "288",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 303,
                "assignments_id": 247,
                "stage_number": "1A",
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
                            "id": 75,
                            "assignment_markup_tools_id": 288,
                            "question": "Who won world cup?",
                            "created_at": "2024-05-15T11:19:17.787Z",
                            "updated_at": "2024-05-15T11:19:17.787Z"
                        },
                        "question_background_image": null,
                        "options": [
                            {
                                "id": 142,
                                "assignment_mcq_questions_id": 75,
                                "answer": "Aus",
                                "marked_as_right_answer": null,
                                "order_no": null,
                                "created_at": "2024-05-15T11:19:17.802Z",
                                "updated_at": "2024-05-15T11:19:17.802Z"
                            },
                            {
                                "id": 143,
                                "assignment_mcq_questions_id": 75,
                                "answer": "Ind",
                                "marked_as_right_answer": null,
                                "order_no": null,
                                "created_at": "2024-05-15T11:19:17.813Z",
                                "updated_at": "2024-05-15T11:19:17.813Z"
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
        "assignment_name": "English Assignment"
    }
}

const add_word_cloud = {
    "data": [
        {
            "id": "286",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 301,
                "assignments_id": 247,
                "stage_number": "8",
                "title": "Word cloud for english",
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
    ],
    "meta": {
        "assignment_name": "English Assignment"
    }
}

const matching_question = {
    "data": [
        {
            "id": "289",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 304,
                "assignments_id": 247,
                "stage_number": "11",
                "title": "Make option with match",
                "question": null,
                "videos_url": [],
                "description": null,
                "countdown_timer": null,
                "assignment_stage_name": "matching_question",
                "assignment_sub_stage_name": [],
                "pairs": [
                    {
                        "id": 999,
                        "pair_question": "1",
                        "pair_answer": "Q3",
                        "pair_correct_answer": "Q1",
                        "order_no": 1,
                        "lesson_markup_tools_id": null,
                        "created_at": "2024-05-15T11:20:10.049Z",
                        "updated_at": "2024-05-15T11:20:10.049Z",
                        "quiz_markup_tools_id": null,
                        "assignment_markup_tools_id": 289
                    },
                    {
                        "id": 1000,
                        "pair_question": "2",
                        "pair_answer": "Q1",
                        "pair_correct_answer": "Q2",
                        "order_no": 2,
                        "lesson_markup_tools_id": null,
                        "created_at": "2024-05-15T11:20:10.058Z",
                        "updated_at": "2024-05-15T11:20:10.058Z",
                        "quiz_markup_tools_id": null,
                        "assignment_markup_tools_id": 289
                    },
                    {
                        "id": 1001,
                        "pair_question": "3",
                        "pair_answer": "Q2",
                        "pair_correct_answer": "Q3",
                        "order_no": 3,
                        "lesson_markup_tools_id": null,
                        "created_at": "2024-05-15T11:20:10.064Z",
                        "updated_at": "2024-05-15T11:20:10.064Z",
                        "quiz_markup_tools_id": null,
                        "assignment_markup_tools_id": 289
                    }
                ],
                "questions": [],
                "background_image": null,
                "images": null,
                "videos": null
            }
        },
    ],
    "meta": {
        "assignment_name": "English Assignment"
    }
}

const kwl_chart = {
    "data": [
        {
            "id": "281",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 296,
                "assignments_id": 247,
                "stage_number": "3",
                "title": "This is for English test",
                "question": "Who is poet of first cheptor?<br>",
                "videos_url": [],
                "description": [
                    {
                        "topic": "Crestopher",
                        "answer": ""
                    },
                    {
                        "topic": "Smith",
                        "answer": ""
                    },
                    {
                        "topic": "John",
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
    ],
    "meta": {
        "assignment_name": "English Assignment"
    }
}

const t_chart = {
    "data": [
        {
            "id": "282",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 297,
                "assignments_id": 247,
                "stage_number": "4",
                "title": "Test for english",
                "question": "Who is writer of monkey pow ?<br>",
                "videos_url": [],
                "description": [
                    {
                        "topic": "Charls",
                        "answer": ""
                    },
                    {
                        "topic": "Josh",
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
    ],
    "meta": {
        "assignment_name": "English Assignment"
    }
}

const seed_discussion = {
    "data": [
        {
            "id": "284",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 299,
                "assignments_id": 247,
                "stage_number": "6",
                "title": "Test for Third type English<br>",
                "question": "Who is the actor?<br>",
                "videos_url": [],
                "description": [
                    {
                        "topic": "Salman",
                        "answer": ""
                    },
                    {
                        "topic": "Malhar",
                        "answer": ""
                    },
                    {
                        "topic": "Shahrukh",
                        "answer": ""
                    },
                    {
                        "topic": "John",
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
    ],
    "meta": {
        "assignment_name": "English Assignment"
    }
}

const wh_chart = {
    "data": [
        {
            "id": "285",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 300,
                "assignments_id": 247,
                "stage_number": "7",
                "title": "Last test of Graphic ",
                "question": "Can you tell me what 2+ 2?<br>",
                "videos_url": [],
                "description": [
                    {
                        "topic": "1",
                        "answer": ""
                    },
                    {
                        "topic": "2",
                        "answer": ""
                    },
                    {
                        "topic": "3",
                        "answer": ""
                    },
                    {
                        "topic": "5",
                        "answer": ""
                    },
                    {
                        "topic": "4",
                        "answer": ""
                    },
                    {
                        "topic": "6",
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
    ],
    "meta": {
        "assignment_name": "English Assignment"
    }
}

const open_ended_question = {
    "data": [
        {
            "id": "279",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 294,
                "assignments_id": 247,
                "stage_number": "2A",
                "title": "Second assignment",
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
    ],
    "meta": {
        "assignment_name": "English Assignment"
    }
}

const add_multimedia = {
    "data": [
        {
            "id": "310",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 328,
                "assignments_id": 247,
                "stage_number": "2",
                "title": "Second title",
                "question": null,
                "videos_url": [
                    "https://youtu.be/22bLNq6iCjU?si=SWQebBxMPwTdfRgVyoutube.com"
                ],
                "description": null,
                "countdown_timer": null,
                "assignment_stage_name": "add_multimedia",
                "assignment_sub_stage_name": [],
                "pairs": [],
                "questions": [],
                "background_image": null,
                "images": [{url: 'http'}],
                "videos": null
            }
        },
    ],
    "meta": {
        "assignment_name": "English Assignment"
    }
}

const add_multimediaImageNull = {
    "data": [
        {
            "id": "310",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 328,
                "assignments_id": 247,
                "stage_number": "2",
                "title": "Second title",
                "question": null,
                "videos_url": [
                    "https://yo.be/22bLNq6iCjU?si=SWQebBxMPwTdfRgV"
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
        },
    ],
    "meta": {
        "assignment_name": "English Assignment"
    }
}

const add_multimediaVideosNull = {
    "data": [
        {
            "id": "310",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 328,
                "assignments_id": 247,
                "stage_number": "2",
                "title": "Second title",
                "question": null,
                "videos_url": null,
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
        },
    ],
    "meta": {
        "assignment_name": "English Assignment"
    }
}

const venn_diagram = {
    "data": [
        {
            "id": "283",
            "type": "assignment_markup_tool",
            "attributes": {
                "assignment_stage_id": 298,
                "assignments_id": 247,
                "stage_number": "5",
                "title": "Test for English",
                "question": "What is radius of circal<br>",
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
    ],
    "meta": {
        "assignment_name": "English Assignment"
    }
}


import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";
import { apiCall } from "../../../../components/src/ApiMock.web"

import MessageEnum, {
    getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import AssessmentQuizTeacher from "../../src/pages/AssessmentQuizTeacher.web";
const navigation = require("react-navigation");

const screenProps = {
    navigation: navigation,
    id: "AssessmentQuizTeacher",
};

const feature = loadFeature(
    "./__tests__/features/AssessmentQuizTeacher-scenario.web.feature"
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

    test("User navigates to AssessmentQuizTeacher", ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: AssessmentQuizTeacher;

        given("I am a User loading AssessmentQuizTeacher", () => {
            exampleBlockA = shallow(<AssessmentQuizTeacher {...screenProps} />);
        });

        when("I navigate to the AssessmentQuizTeacher", () => {
            instance = exampleBlockA.instance() as AssessmentQuizTeacher;
        });

        then("AssessmentQuizTeacher will load with out errors", () => {
            expect(exampleBlockA).toBeTruthy();
        });

        then("I can get the Quiz data", () => {
            apiCall(instance, "getQuizDataApiCallId", allData)
            apiCall(instance, "getQuizAnswersDataApiCallId", [
                {
                    id: 1,
                    answers: [
                        {
                            student_answer: '5',
                            teacher_correct_answer: '5'
                        }
                    ]
                }
            ])
        });

        then("I can click on send feedback and can write the feedback", () => {
            const BtnSendFeedbackOpenEnded = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'BtnSendFeedbackOpenEnded')
            BtnSendFeedbackOpenEnded.simulate('click');

            const handelFeedbackWrite = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'handelFeedbackWrite')
            handelFeedbackWrite.simulate('change', { target: { value: 'some' } });
        });

        then("I can click on next and select the anser for mcq", () => {
            let handelNext = exampleBlockA.findWhere(
                (node) => node.prop("data-test-id") === "handelNext"
            ).first();
            handelNext.simulate("click");

            apiCall(instance, "getQuizDataApiCallId", allData)
        });

        then("I can click on send feedback and can write the feedback for mcq", () => {
            const BtnSendFeedbackMcqAndPolling = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'BtnSendFeedbackMcqAndPolling')
            BtnSendFeedbackMcqAndPolling.simulate('click');
        });

        then("I can click on next and can submit the answer for matching question", () => {
            let handelNext = exampleBlockA.findWhere(
                (node) => node.prop("data-test-id") === "handelNext"
            ).first();
            handelNext.simulate("click");

            handelNext = exampleBlockA.findWhere(
                (node) => node.prop("data-test-id") === "handelNext"
            ).first();
            handelNext.simulate("click");

            apiCall(instance, "getQuizDataApiCallId", allData)
            
            const BtnSendFeedbackMatchingQuestion = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'BtnSendFeedbackMatchingQuestion')
            BtnSendFeedbackMatchingQuestion.simulate('click');
        });

        then("I can click on send feedback and can write the feedback for matching", () => {
            const BtnSendFeedbackMatchingQuestion = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'BtnSendFeedbackMatchingQuestion')
            BtnSendFeedbackMatchingQuestion.simulate('click');
        });

        then("I can get the Quiz Answers", () => {
            const successRequestMsg = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            successRequestMsg.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                successRequestMsg.messageId
            );
            successRequestMsg.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: [
                        { id: 1 }
                    ]
                }
            );
            instance.getQuizAnswersDataApiCallId = successRequestMsg.messageId;
            runEngine.sendMessage("Unit Test", successRequestMsg);
        });

        then("I can get the Feedback", () => {
            const successRequestMsg = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            successRequestMsg.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                successRequestMsg.messageId
            );
            successRequestMsg.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: [
                        {
                            id: 1,
                            attributes: {
                                description: 'something.'
                            },
                        }
                    ]
                }
            );
            instance.getQuestionFeedbackApiCallId = successRequestMsg.messageId;
            runEngine.sendMessage("Unit Test", successRequestMsg);
        });

        then("I can submit the Feedback", () => {
            const successRequestMsg = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            successRequestMsg.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                successRequestMsg.messageId
            );
            successRequestMsg.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: [
                        {
                            id: 1,
                        }
                    ]
                }
            );
            instance.sendQuestionFeedbackApiCallId = successRequestMsg.messageId;
            runEngine.sendMessage("Unit Test", successRequestMsg);
        });

        then("I can click and send the feedback", () => {
            const btnSendQuestionFeedback = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'btnSendQuestionFeedback')
            btnSendQuestionFeedback.simulate('click');


            const successRequestMsg = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            successRequestMsg.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                successRequestMsg.messageId
            );
            successRequestMsg.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    message: "Done"
                }
            );
            instance.sendOverallFeedbackApiCallId = successRequestMsg.messageId;
            runEngine.sendMessage("Unit Test", successRequestMsg);

            const requestFailureMsg = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            requestFailureMsg.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                requestFailureMsg.messageId
            );
            requestFailureMsg.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    message: "Please give all the feedback"
                }
            );
            instance.sendOverallFeedbackApiCallId = requestFailureMsg.messageId;
            runEngine.sendMessage("Unit Test", requestFailureMsg);

            const sendOverAllFeedback = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'sendOverAllFeedback')
            sendOverAllFeedback.simulate('click');

            const BtnsendOverallDirect = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'BtnsendOverallDirect')
            BtnsendOverallDirect.simulate('click');
        });

        then("I can close the modal", () => {
            const handleClose = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'handleClose')
            handleClose.simulate('click');
        });

        then("I can leave the screen with out errors", () => {
            instance.componentWillUnmount();
            expect(exampleBlockA).toBeTruthy();
        });
    });
});

const allData = {
    data: {
        attributes: {
            quiz_status: 'pending',
            status: 'incomplete',
            quiz_markup_tools: {
                data: [
                    {
                        "id": "947",
                        "type": "quiz_markup_tool",
                        "attributes": {
                            "quiz_stage_id": 967,
                            "quiz_id": 792,
                            "canvas_data": null,
                            "stage_number": 1,
                            "point": true,
                            "double_point": true,
                            "title": "Hi this is open ended question",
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
                    },
                    {
                        "id": "948",
                        "type": "quiz_markup_tool",
                        "attributes": {
                            "quiz_stage_id": 968,
                            "quiz_id": 792,
                            "canvas_data": null,
                            "stage_number": 2,
                            "point": false,
                            "double_point": false,
                            "title": null,
                            "description": null,
                            "countdown_timer": "00:00",
                            "quiz_stage_name": "MCQ",
                            "matching_pairs": [],
                            "questions": [
                                {
                                    "question": {
                                        "id": 2174,
                                        "lesson_markup_tools_id": 948,
                                        "question": "what is 5 + 15?",
                                        "created_at": "2024-07-09T12:48:53.381Z",
                                        "updated_at": "2024-07-09T12:48:53.381Z"
                                    },
                                    "question_background_image": null,
                                    "options": [
                                        {
                                            "id": 4278,
                                            "lesson_mcq_questions_id": 2174,
                                            "answer": "50",
                                            "marked_as_right_answer": false,
                                            "created_at": "2024-07-09T12:48:53.395Z",
                                            "updated_at": "2024-07-09T12:48:53.395Z",
                                            "order_no": null
                                        },
                                        {
                                            "id": 4279,
                                            "lesson_mcq_questions_id": 2174,
                                            "answer": "30",
                                            "marked_as_right_answer": false,
                                            "created_at": "2024-07-09T12:48:53.404Z",
                                            "updated_at": "2024-07-09T12:48:53.404Z",
                                            "order_no": null
                                        },
                                        {
                                            "id": 4280,
                                            "lesson_mcq_questions_id": 2174,
                                            "answer": "20",
                                            "marked_as_right_answer": true,
                                            "created_at": "2024-07-09T12:48:53.413Z",
                                            "updated_at": "2024-07-09T12:48:53.413Z",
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
                        "id": "949",
                        "type": "quiz_markup_tool",
                        "attributes": {
                            "quiz_stage_id": 969,
                            "quiz_id": 792,
                            "canvas_data": null,
                            "stage_number": 3,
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
                                        "id": 2175,
                                        "lesson_markup_tools_id": 949,
                                        "question": "this is polling question",
                                        "created_at": "2024-07-09T12:49:36.769Z",
                                        "updated_at": "2024-07-09T12:49:36.769Z"
                                    },
                                    "question_background_image": null,
                                    "options": [
                                        {
                                            "id": 4281,
                                            "lesson_mcq_questions_id": 2175,
                                            "answer": "what is a?",
                                            "marked_as_right_answer": null,
                                            "created_at": "2024-07-09T12:49:36.807Z",
                                            "updated_at": "2024-07-09T12:49:36.807Z",
                                            "order_no": null
                                        },
                                        {
                                            "id": 4282,
                                            "lesson_mcq_questions_id": 2175,
                                            "answer": "what is b?",
                                            "marked_as_right_answer": null,
                                            "created_at": "2024-07-09T12:49:36.817Z",
                                            "updated_at": "2024-07-09T12:49:36.817Z",
                                            "order_no": null
                                        },
                                        {
                                            "id": 4283,
                                            "lesson_mcq_questions_id": 2175,
                                            "answer": "what is c?",
                                            "marked_as_right_answer": null,
                                            "created_at": "2024-07-09T12:49:36.828Z",
                                            "updated_at": "2024-07-09T12:49:36.828Z",
                                            "order_no": null
                                        },
                                        {
                                            "id": 4284,
                                            "lesson_mcq_questions_id": 2175,
                                            "answer": "what is d?",
                                            "marked_as_right_answer": null,
                                            "created_at": "2024-07-09T12:49:36.839Z",
                                            "updated_at": "2024-07-09T12:49:36.839Z",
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
                        "id": "950",
                        "type": "quiz_markup_tool",
                        "attributes": {
                            "quiz_stage_id": 970,
                            "quiz_id": 792,
                            "canvas_data": null,
                            "stage_number": 4,
                            "point": true,
                            "double_point": true,
                            "title": "match the following",
                            "description": null,
                            "countdown_timer": "00:00",
                            "quiz_stage_name": "matching_question",
                            "matching_pairs": [
                                {
                                    "id": 2559,
                                    "pair_question": "ab",
                                    "pair_answer": "af",
                                    "pair_correct_answer": "ab",
                                    "order_no": 1,
                                    "lesson_markup_tools_id": null,
                                    "created_at": "2024-07-09T12:50:40.554Z",
                                    "updated_at": "2024-07-09T12:50:40.554Z",
                                    "quiz_markup_tools_id": 950,
                                    "assignment_markup_tools_id": null
                                },
                                {
                                    "id": 2560,
                                    "pair_question": "ac",
                                    "pair_answer": "ac",
                                    "pair_correct_answer": "ad",
                                    "order_no": 2,
                                    "lesson_markup_tools_id": null,
                                    "created_at": "2024-07-09T12:50:40.560Z",
                                    "updated_at": "2024-07-09T12:50:40.560Z",
                                    "quiz_markup_tools_id": 950,
                                    "assignment_markup_tools_id": null
                                },
                                {
                                    "id": 2561,
                                    "pair_question": "ad",
                                    "pair_answer": "ad",
                                    "pair_correct_answer": "ac",
                                    "order_no": 3,
                                    "lesson_markup_tools_id": null,
                                    "created_at": "2024-07-09T12:50:40.566Z",
                                    "updated_at": "2024-07-09T12:50:40.566Z",
                                    "quiz_markup_tools_id": 950,
                                    "assignment_markup_tools_id": null
                                },
                                {
                                    "id": 2562,
                                    "pair_question": "af",
                                    "pair_answer": "ab",
                                    "pair_correct_answer": "af",
                                    "order_no": 4,
                                    "lesson_markup_tools_id": null,
                                    "created_at": "2024-07-09T12:50:40.571Z",
                                    "updated_at": "2024-07-09T12:50:40.571Z",
                                    "quiz_markup_tools_id": 950,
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
                ]
            }
        }
    }
}
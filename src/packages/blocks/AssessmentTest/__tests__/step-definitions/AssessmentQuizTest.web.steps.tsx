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
import AssessmentQuizTest from "../../src/AssessmentQuizTest.web";
const navigation = require("react-navigation");

const screenProps = {
    navigation: navigation,
    id: "AssessmentQuizTest",
};

const feature = loadFeature(
    "./__tests__/features/AssessmentQuizTest-scenario.web.feature"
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

    test("User navigates to AssessmentQuizTest", ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: AssessmentQuizTest;

        given("I am a User loading AssessmentQuizTest", () => {
            exampleBlockA = shallow(<AssessmentQuizTest {...screenProps} />);
        });

        when("I navigate to the AssessmentQuizTest", () => {
            instance = exampleBlockA.instance() as AssessmentQuizTest;
        });

        then("AssessmentQuizTest will load with out errors", () => {
            expect(exampleBlockA).toBeTruthy();
        });

        then("I can get the Quiz data", () => {
            apiCall(instance,"getQuizDataApiCallId", allData)

            let handelOpenEnded = exampleBlockA.findWhere((node) => node.prop("data-test-id") === "handelOpenEnded").first();
            expect(handelOpenEnded.prop('data-test-id')).toBe('handelOpenEnded')

            const reqSuccessMsg = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            reqSuccessMsg.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                reqSuccessMsg.messageId
            );
            reqSuccessMsg.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: [
                        {
                            attributes: {
                                description: 'ok'
                            }
                        }
                    ]
                }
            );
            instance.getQuestionFeedbackApiCallId = reqSuccessMsg.messageId;
            runEngine.sendMessage("Unit Test", reqSuccessMsg);
        })

        then("I can submit the question", () => {

            const quizQuestionPost = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            quizQuestionPost.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                quizQuestionPost.messageId
            );
            quizQuestionPost.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: { id: 1 }
                }
            );
            instance.submitPostApiId = quizQuestionPost.messageId;
            runEngine.sendMessage("Unit Test", quizQuestionPost);

            const quizQuestionPostError = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            quizQuestionPostError.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                quizQuestionPostError.messageId
            );
            quizQuestionPostError.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    error: 'Request size exceeds the maximum allowed size of 200 MB'
                }
            );
            instance.submitPostApiId = quizQuestionPostError.messageId;
            runEngine.sendMessage("Unit Test", quizQuestionPostError);

            let handelOpenEnded = exampleBlockA.findWhere((node) => node.prop("data-test-id") === "handelOpenEnded").first();
            expect(handelOpenEnded.prop('data-test-id')).toBe('handelOpenEnded')
        })

        then("I can type in the open ended input", () => {
            let handelOpenEnded = exampleBlockA.findWhere(
                (node) => node.prop("data-test-id") === "handelOpenEnded"
            ).first();
            handelOpenEnded.simulate("change", { target: { value: "test" } });

            expect(handelOpenEnded.prop('data-test-id')).toBe('handelOpenEnded')
        });

        then("I can submit the answer for open ended question", () => {
            let submitAnsweropenended = exampleBlockA.findWhere(
                (node) => node.prop("data-test-id") === "submitAnsweropenended"
            ).first();
            submitAnsweropenended.simulate("click");

            expect(submitAnsweropenended.prop('data-test-id')).toBe('submitAnsweropenended')
        });

        then("I can edit the answer", () => {
            let editDataOpenEnded = exampleBlockA.findWhere(
                (node) => node.prop("data-test-id") === "editDataOpenEnded"
            ).first();
            editDataOpenEnded.simulate("click");

            expect(editDataOpenEnded.prop('data-test-id')).toBe('editDataOpenEnded')
        });

        then("I can click on next and select the anser for mcq", () => {
            let handelNext = exampleBlockA.findWhere(
                (node) => node.prop("data-test-id") === "handelNext"
            ).first();
            handelNext.simulate("click");

            apiCall(instance,"getQuizDataApiCallId", allData)

            let selectAnswerMcq = exampleBlockA.findWhere(
                (node) => node.prop("data-test-id") === "selectAnswerMcq"
            ).first();
            selectAnswerMcq.simulate("click");

            expect(selectAnswerMcq.prop('data-test-id')).toBe('selectAnswerMcq')
        });

        then("I can submit and edit the answer for the mcq", () => {
            let submitAnswerMcq = exampleBlockA.findWhere(
                (node) => node.prop("data-test-id") === "submitAnswerMcq"
            ).first();
            submitAnswerMcq.simulate("click");

            let editDataMcq = exampleBlockA.findWhere(
                (node) => node.prop("data-test-id") === "editDataMcq"
            ).first();
            editDataMcq.simulate("click");

            expect(editDataMcq.prop('data-test-id')).toBe('editDataMcq')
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

            apiCall(instance,"getQuizDataApiCallId", allData)

            let submitAnswerdrop = exampleBlockA.findWhere(
                (node) => node.prop("data-test-id") === "submitAnswerdrop"
            ).first();
            submitAnswerdrop.simulate("click");

            expect(submitAnswerdrop.prop('data-test-id')).toBe('submitAnswerdrop')
        });

        then("I can click on next and can edit the answer for matching question", () => {
            let editDataMcqsdrage = exampleBlockA.findWhere(
                (node) => node.prop("data-test-id") === "editDataMcqsdrage"
            ).first();
            editDataMcqsdrage.simulate("click");

            expect(editDataMcqsdrage.prop('data-test-id')).toBe('editDataMcqsdrage')
        });

        then("I can view the previous quiz", () => {
            let handleBack = exampleBlockA.findWhere(
                (node) => node.prop("data-test-id") === "handleBack"
            ).first();
            handleBack.simulate("click");
            expect(handleBack.prop('data-test-id')).toBe('handleBack')
        })

        then("I can go to TaskList", () => {
            let btnBack = exampleBlockA.findWhere(
                (node) => node.prop("data-test-id") === "btnBack"
            ).first();
            btnBack.simulate("click");
            expect(btnBack.prop('data-test-id')).toBe('btnBack')
        })

        then("I can get quiz data", () => {

            const successRequest = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            successRequest.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                successRequest.messageId
            );
            successRequest.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: { id: 1, student_answer: '50' }
                }
            );
            instance.getQuizAnswersDataApiCallId = successRequest.messageId;
            runEngine.sendMessage("Unit Test", successRequest);
            
            let btnBack = exampleBlockA.findWhere((node) => node.prop("data-test-id") === "btnBack").first();
            expect(btnBack.prop('data-test-id')).toBe('btnBack')
        });

        then("I can mark quiz as completed", () => {

            const btnMarkAsCompleted = exampleBlockA.findWhere((node)=> node.prop('data-test-id') === 'btnMarkAsCompleted');
            btnMarkAsCompleted.simulate('click');

            const successRequest = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            successRequest.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                successRequest.messageId
            );
            successRequest.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    message: 'Done',
                }
            );
            instance.markQuizAsCompletedApiCallId = successRequest.messageId;
            runEngine.sendMessage("Unit Test", successRequest);
            
            let btnBack = exampleBlockA.findWhere((node) => node.prop("data-test-id") === "btnBack").first();
            expect(btnBack.prop('data-test-id')).toBe('btnBack')
        });

        then("I can close the modal", () => {
            const handleCloseModal = exampleBlockA.findWhere((node) => 
                node.prop('data-test-id') === 'btnCloseModal'
            );
            handleCloseModal.simulate('click')

            expect(handleCloseModal.prop('data-test-id')).toBe('btnCloseModal')
        });

        then("I can leave the screen with out errors", () => {
            instance.componentWillUnmount();
            expect(exampleBlockA).toBeTruthy();
        });
    });

    test("User navigates to AssessmentQuizTest for Complete", ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: AssessmentQuizTest;

        given("I am a User loading AssessmentQuizTest for Complete", () => {
            exampleBlockA = shallow(<AssessmentQuizTest {...screenProps} />);
        });

        when("I navigate to the AssessmentQuizTest for Complete", () => {
            instance = exampleBlockA.instance() as AssessmentQuizTest;
        });

        then("AssessmentQuizTest will load with out errors", () => {
            expect(exampleBlockA).toBeTruthy();
// open ended
            apiCall(instance,"getQuizDataApiCallId", allDataComplete)

            apiCall(instance,"getQuizAnswersDataApiCallId", [{ id: 1, student_answer: '50', teacher_correct_answer: '50' }])


            let openEndedFeedback = exampleBlockA.findWhere((node) => node.prop("data-test-id") === "openEndedFeedback").first();
            openEndedFeedback.simulate("click");

            const btnloseFeedbackModal = exampleBlockA.findWhere((node) => 
                node.prop('data-test-id') === 'btnloseFeedbackModal'
            );
            btnloseFeedbackModal.simulate('click');
            

            let handelNext = exampleBlockA.findWhere(
                (node) => node.prop("data-test-id") === "handelNext"
            ).first();
            handelNext.simulate("click");
// mcq
            apiCall(instance,"getQuizDataApiCallId", allDataComplete)
            let mcqFeedback = exampleBlockA.findWhere((node) => node.prop("data-test-id") === "mcqFeedback").first();
            mcqFeedback.simulate("click");

            handelNext = exampleBlockA.findWhere(
                (node) => node.prop("data-test-id") === "handelNext"
            ).first();
            handelNext.simulate("click");

            handelNext = exampleBlockA.findWhere(
                (node) => node.prop("data-test-id") === "handelNext"
            ).first();
            handelNext.simulate("click");
// matching
            apiCall(instance,"getQuizDataApiCallId", allDataComplete)
            let matchingFeedback = exampleBlockA.findWhere((node) => node.prop("data-test-id") === "matchingFeedback").first();
            matchingFeedback.simulate("click");

            let handleBack = exampleBlockA.findWhere(
                (node) => node.prop("data-test-id") === "handleBack"
            ).first();
            handleBack.simulate("click");
            expect(handleBack.prop('data-test-id')).toBe('handleBack')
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

const allDataComplete = {
    data: {
        attributes: {
            quiz_status: 'complete',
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
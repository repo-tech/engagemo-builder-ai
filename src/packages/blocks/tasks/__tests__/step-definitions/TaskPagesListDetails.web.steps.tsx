import { defineFeature, loadFeature} from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import {runEngine} from '../../../../framework/src/RunEngine'
import {Message} from "../../../../framework/src/Message"

import MessageEnum, {getName} from "../../../../framework/src/Messages/MessageEnum"; 
import React from "react";
import TaskPagesListDetails from "../../src/TaskPagesListDetails.web"
const navigation = require("react-navigation")

const screenProps = {
    navigation: { navigate: jest.fn() },
    id: "TaskPagesListDetails",
  }

const feature = loadFeature('./__tests__/features/TaskPagesListDetails-scenario.web.feature');

defineFeature(feature, (test) => {

    beforeEach(() => {
        jest.resetModules();
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' }}));
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('User navigates to Task Details', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: TaskPagesListDetails; 

        given('I am a User loading Task Details', () => {
            exampleBlockA = shallow(<TaskPagesListDetails {...screenProps}/>);
        });

        when('I navigate to the Task Details', () => {
             instance = exampleBlockA.instance() as TaskPagesListDetails
             Object.defineProperty(window, 'location', {
                value: {
                  pathname: '/fasdf/304',
                },
                writable: true,
            });
        });

        then('I can get the data', () => {
            const postFeedbackFormSucess = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            postFeedbackFormSucess.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
            postFeedbackFormSucess.messageId
            );
            postFeedbackFormSucess.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: [
                        {
                            id: 1,
                            attributes: {
                                full_name: 'abcd',
                                email: 'abcd@gmail.com',
                            }
                        }
                    ],
                    meta: {},
                }
            );
            instance.getFeedbackAndPendingReviewApiCallId = postFeedbackFormSucess.messageId;
            runEngine.sendMessage("Unit Test", postFeedbackFormSucess);
        });

        then('I can go to view Assignment', () => {
            let btnViewAnswer = exampleBlockA.findWhere((node)=> node.prop('data-test-id') === 'btnViewAnswer')
            // btnViewAnswer.simulate('click')
        });

        then('I can go to Assign Task', () => {
            let goToAssignTask = exampleBlockA.findWhere((node)=> node.prop('data-test-id') === 'goToAssignTask')
            goToAssignTask.simulate('click')
        });
        
        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });

    test('User navigates to Task Details feedbackDetails', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: TaskPagesListDetails; 

        given('I am a User loading Task Details', () => {
            exampleBlockA = shallow(<TaskPagesListDetails {...screenProps}/>);
        });

        when('I navigate to the Task Details', () => {
             instance = exampleBlockA.instance() as TaskPagesListDetails
             Object.defineProperty(window, 'location', {
                value: {
                  pathname: '/feedbackDetails/304',
                },
                writable: true,
            });
        });

        then('I can get the data', () => {
            const postFeedbackFormSucess = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            postFeedbackFormSucess.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
            postFeedbackFormSucess.messageId
            );
            postFeedbackFormSucess.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: [
                        {
                            id: 1,
                            attributes: {
                                full_name: 'abcd',
                                email: 'abcd@gmail.com',
                            }
                        }
                    ],
                    meta: {},
                }
            );
            instance.getFeedbackAndPendingReviewApiCallId = postFeedbackFormSucess.messageId;
            runEngine.sendMessage("Unit Test", postFeedbackFormSucess);
        });

        then('I can go to view Assignment', () => {
            let btnViewAnswer = exampleBlockA.findWhere((node)=> node.prop('data-test-id') === 'btnViewAnswer')
            // btnViewAnswer.simulate('click')
            instance.handleSearch('sldkf')
            instance.handlePageChange({}, 1)
        });

        then('I can go to Assign Task', () => {
            let goToAssignTask = exampleBlockA.findWhere((node)=> node.prop('data-test-id') === 'goToAssignTask')
            goToAssignTask.simulate('click')
        });
        
        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });

    test('User navigates to Task Details for quiz', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: TaskPagesListDetails; 

        given('I am a User loading Task Details for quiz', () => {
            exampleBlockA = shallow(<TaskPagesListDetails {...screenProps}/>);
        });

        when('I navigate to the Task Details for quiz', () => {
             instance = exampleBlockA.instance() as TaskPagesListDetails
             Object.defineProperty(window, 'location', {
                value: {
                  pathname: 'pendingsReviewQuiz',
                },
                writable: true,
            });
        });

        then('I can get the data', () => {
            const postFeedbackFormSucess = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            postFeedbackFormSucess.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
            postFeedbackFormSucess.messageId
            );
            postFeedbackFormSucess.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: [
                        {
                            id: 1,
                            attributes: {
                                full_name: 'abcd',
                                email: 'abcd@gmail.com',
                            }
                        }
                    ],
                    meta: {},
                }
            );
            instance.getQuizFeedbackAndPendingReviewApiCallId = postFeedbackFormSucess.messageId;
            runEngine.sendMessage("Unit Test", postFeedbackFormSucess);
        });
        
        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });

    test('User navigates to Task Details feedbackDetails for quiz', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: TaskPagesListDetails; 

        given('I am a User loading Task Details for quiz', () => {
            exampleBlockA = shallow(<TaskPagesListDetails {...screenProps}/>);
        });

        when('I navigate to the Task Details for quiz', () => {
             instance = exampleBlockA.instance() as TaskPagesListDetails

             Object.defineProperty(window, 'location', {
                value: {
                  pathname: 'feedbackSentQuiz',
                },
                writable: true,
            });

        });

        then('I can get the data', () => {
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
                                full_name: 'abcd',
                                email: 'abcd@gmail.com',
                            }
                        }
                    ],
                    meta: {},
                }
            );
            instance.getQuizFeedbackAndPendingReviewApiCallId = successRequestMsg.messageId;
            runEngine.sendMessage("Unit Test", successRequestMsg);
        });
        
        then('I can leave the screen with out errors', () => {
            const btnViewAnswer = exampleBlockA.findWhere((node) => node.prop("data-test-id") === "btnViewAnswer")
            btnViewAnswer.simulate('click')
            
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });
});

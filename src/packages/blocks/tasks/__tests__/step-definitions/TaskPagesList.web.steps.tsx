import { defineFeature, loadFeature} from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import {runEngine} from '../../../../framework/src/RunEngine'
import {Message} from "../../../../framework/src/Message"

import MessageEnum, {getName} from "../../../../framework/src/Messages/MessageEnum"; 
import React from "react";
import TaskPagesList, { FeedbackSent, PendingReview, QuizFeedbackSent, QuizPendingReview } from "../../src/TaskPagesList.web"
const navigation = require("react-navigation")

const screenProps = {
    navigation: navigation,
    id: "TaskPagesList",
    activeState: false,
    tabValue: 1,
    taskListPageNo: 1,
    taskListPageLimit: 1,
    setTaskPageNo: jest.fn(),
    setTaskPageLimit: jest.fn(),
}

const screenPropsPendingReview = {
    navigation: navigation,
    id: "TaskPagesList",
    activeState: false,
    tabValue: 2,
    taskListPageLimit: 1,
    taskListPageNo: 1,
    setTaskPageLimit: jest.fn(),
    setTaskPageNo: jest.fn(),
}

const screenPropsQuizPendingReview = {
    navigation: navigation,
    id: "TaskPagesList",
    activeState: true,
    tabValue: 2,
    taskListPageLimit: 1,
    taskListPageNo: 1,
    setTaskPageNo: jest.fn(),
    setTaskPageLimit: jest.fn(),
}

const screenPropsQuizFeedbackSent = {
    navigation: navigation,
    id: "TaskPagesList",
    activeState: true,
    tabValue: 1,
    taskListPageNo: 1,
    taskListPageLimit: 1,
    setTaskPageLimit: jest.fn(),
    setTaskPageNo: jest.fn(),
}

const feature = loadFeature('./__tests__/features/TaskPagesList-scenario.web.feature');

global.setTimeout = jest.fn().mockImplementation((callback, delay) => {
    callback();
    return 1;
}) as any;

defineFeature(feature, (test) => {

    beforeEach(() => {
        jest.resetModules();
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' }}));
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    const feedbackSentProp = {
        getFeedbacksSent: jest.fn(),
        taskLists: [
            {
                id: 1,
                attributes: {
                    assignment: {
                        data: {
                            attributes: {
                                assignment_name: 'assi 1',
                                days_left: 10,
                            }
                        }
                    }
                }
            }
        ],
        handleGoToDetailsPage: jest.fn(),
    };
    const feedbackSentPropLessDays = {
        getFeedbacksSent: jest.fn(),
        taskLists: [
            {
                id: 1,
                attributes: {
                    assignment: {
                        data: {
                            attributes: {
                                assignment_name: 'assi 1',
                                days_left: 5,
                            }
                        }
                    }
                }
            }
        ],
        handleGoToDetailsPage: jest.fn(),
    };
    const feedbackSentPropWthoutData = {
        getFeedbacksSent: jest.fn(),
        taskLists: [],
        handleGoToDetailsPage: jest.fn(),
    };

    const pendingReviewProp = {
        getPendingReview: jest.fn(),
        taskLists: [
            {
                id: 1,
                attributes: {
                    assignment: {
                        data: {
                            attributes: {
                                assignment_name: 'assi 1'
                            }
                        }
                    }
                }
            }
        ],
        handleGoToDetailsPage: jest.fn(),
        loading: false,
    };
    const pendingReviewPropLessDays = {
        getFeedbacksSent: jest.fn(),
        taskLists: [
            {
                id: 1,
                attributes: {
                    assignment: {
                        data: {
                            attributes: {
                                assignment_name: 'assi 1',
                                days_left: 4,
                            }
                        }
                    }
                }
            }
        ],
        handleGoToDetailsPage: jest.fn(),
        loading: false,
    };
    const pendingReviewPropWthoutData = {
        getFeedbacksSent: jest.fn(),
        taskLists: [],
        handleGoToDetailsPage: jest.fn(),
        loading: false,
    };
    const pendingReviewPropLoading = {
        getFeedbacksSent: jest.fn(),
        taskLists: [],
        handleGoToDetailsPage: jest.fn(),
        loading: true,
    };

    const quizPendingReviewProp = {
        getFeedbacksSent: jest.fn(),
        taskLists: [
            {
                id: 1, 
                attributes: {
                    full_name: 'abcd', 
                    email: 'abcd@gmail.com',
                    quiz: {
                        data: {
                            attributes: {
                                quiz_name: 'quiz 1',
                                class_name: 'class 4',
                                due_date: 6,
                            }
                        }
                    }
                } 
            } 
        ],
        handleGoToDetailsPage: jest.fn(),
        loading: false,
    };

    const quizPendingReviewPropLessDays = {
        getFeedbacksSent: jest.fn(),
        taskLists: [
            {
                id: 1, 
                attributes: {
                    full_name: 'abcd', 
                    email: 'abcd@gmail.com',
                    quiz: {
                        data: {
                            attributes: {
                                quiz_name: 'quiz 1',
                                class_name: 'class 4',
                                due_date: 4,
                            }
                        }
                    }
                } 
            } 
        ],
        handleGoToDetailsPage: jest.fn(),
        loading: false,
    };

    const quizFeedbackSentProps = {
        getQuizFeedbacksSent: jest.fn(),
        taskLists: [
            {
                id: 1, 
                attributes: {
                    full_name: 'abcd', 
                    email: 'abcd@gmail.com',
                    quiz: {
                        data: {
                            attributes: {
                                quiz_name: 'quiz 1',
                                class_name: 'class 4',
                                due_date: 6,
                            }
                        }
                    }
                } 
            } 
        ],
        handleGoToDetailsPage: jest.fn(),
        loading: false,
    }

    const quizFeedbackSentPropsLessDays = {
        getQuizFeedbacksSent: jest.fn(),
        taskLists: [
            {
                id: 1, 
                attributes: {
                    full_name: 'abcd', 
                    email: 'abcd@gmail.com',
                    quiz: {
                        data: {
                            attributes: {
                                quiz_name: 'quiz 1',
                                class_name: 'class 4',
                                due_date: 4,
                            }
                        }
                    }
                } 
            } 
        ],
        handleGoToDetailsPage: jest.fn(),
        loading: false,
    }

    const quizFeedbackSentPropsNoData = {
        getQuizFeedbacksSent: jest.fn(),
        taskLists: [],
        handleGoToDetailsPage: jest.fn(),
        loading: false,
    }

    test('User navigates to Task List', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: TaskPagesList; 
        let wrapperFeedbackSent = shallow(<FeedbackSent {...feedbackSentProp} />);
        let wrapperFeedbackSentWithoutData = shallow(<FeedbackSent {...feedbackSentPropWthoutData} />);
        let wrapperFeedbackSentLessDays = shallow(<FeedbackSent {...feedbackSentPropLessDays} />);
        
        given('I am a User loading Task List', () => {
            exampleBlockA = shallow(<TaskPagesList {...screenProps}/>);
        });

        when('I navigate to the Task List', () => {
             instance = exampleBlockA.instance() as TaskPagesList
        });

        then('I can get the data', () => {
            const feedbackSucess = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            feedbackSucess.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
            feedbackSucess.messageId
            );
            feedbackSucess.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: [{id: 1, attributes: { full_name: 'abcd', email: 'abcd@gmail.com', } } ],
                    meta: {},
                }
            );
            instance.getFeedbacksSentApiCallId = feedbackSucess.messageId;
            runEngine.sendMessage("Unit Test", feedbackSucess);
        });

        then('I can get the data with errors', () => {
            const feedbackSucess = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            feedbackSucess.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
            feedbackSucess.messageId
            );
            feedbackSucess.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    error: 'not found'
                }
            );
            instance.getFeedbacksSentApiCallId = feedbackSucess.messageId;
            runEngine.sendMessage("Unit Test", feedbackSucess);
        });
        
        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });

    test('User navigates to Task List for PendingReview', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: TaskPagesList;

        let wrapperPendingReview = shallow(<PendingReview {...pendingReviewProp} />);
        let wrapperPendingReviewWithoutData = shallow(<PendingReview {...pendingReviewPropWthoutData} />);
        let wrapperPendingReviewLessDays = shallow(<PendingReview {...pendingReviewPropLessDays} />);
        let wrapperPendingReviewLoading = shallow(<PendingReview {...pendingReviewPropLoading} />);

        given('I am a User loading Task List', () => {
            exampleBlockA = shallow(<TaskPagesList {...screenPropsPendingReview}/>);
        });

        when('I navigate to the Task List', () => {
             instance = exampleBlockA.instance() as TaskPagesList
        });

        then('I can get the data', () => {
            const feedbackSucess = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            feedbackSucess.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
            feedbackSucess.messageId
            );
            feedbackSucess.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: [{id: 1, attributes: { full_name: 'abcd', email: 'abcd@gmail.com', } } ],
                    meta: {},
                }
            );
            instance.getPendingReviewApiCallId = feedbackSucess.messageId;
            runEngine.sendMessage("Unit Test", feedbackSucess);
        });

        then('I can get the data with errors', () => {
            const feedbackSucess = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            feedbackSucess.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
            feedbackSucess.messageId
            );
            feedbackSucess.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    error: 'not found'
                }
            );
            instance.getPendingReviewApiCallId = feedbackSucess.messageId;
            runEngine.sendMessage("Unit Test", feedbackSucess);
        });
        
        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });

    test('User navigates to Task List for Quiz Pending Review', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: TaskPagesList; 

        let wrapperQuizPendingReview = shallow(<QuizPendingReview {...quizPendingReviewProp} />);
        let wrapperQuizPendingReviewWithoutDat = shallow(<QuizPendingReview {...pendingReviewPropWthoutData} />);
        let wrapperQuizPendingReviewLessDays = shallow(<QuizPendingReview {...quizPendingReviewPropLessDays} />);
        let wrapperQuizPendingReviewLoading = shallow(<QuizPendingReview {...pendingReviewPropLoading} />);

        given('I am a User loading Task List', () => {
            exampleBlockA = shallow(<TaskPagesList {...screenPropsQuizPendingReview}/>);
            let quizpendinggotodetails = wrapperQuizPendingReview.findWhere((node)=>node.prop('data-test-id') === 'quizpendinggotodetails')
            quizpendinggotodetails.simulate('click')
        });

        when('I navigate to the Task List', () => {
             instance = exampleBlockA.instance() as TaskPagesList
        });

        then('I can get the data', () => {
            const feedbackSucess = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            feedbackSucess.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
            feedbackSucess.messageId
            );
            feedbackSucess.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: [
                        {
                            id: 1, 
                            attributes: {
                                full_name: 'abcd', 
                                email: 'abcd@gmail.com',
                                quiz: {
                                    data: {
                                        attributes: {
                                            quiz_name: 'quiz 1',
                                            class_name: 'class 4',
                                            due_date: 5,
                                        }
                                    }
                                }
                            } 
                        } 
                    ],
                    meta: {},
                }
            );
            instance.getQuizPendingReviewApiCallId = feedbackSucess.messageId;
            runEngine.sendMessage("Unit Test", feedbackSucess);
        });

        then('I can get the data with errors', () => {
            const feedbackSucess = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            feedbackSucess.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
            feedbackSucess.messageId
            );
            feedbackSucess.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    error: 'not found'
                }
            );
            instance.getQuizPendingReviewApiCallId = feedbackSucess.messageId;
            runEngine.sendMessage("Unit Test", feedbackSucess);
        });
        
        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });

    test('User navigates to Task List for Quiz Feedback Sent', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: TaskPagesList; 

        let wrapperQuizFeedbackSent = shallow(<QuizFeedbackSent {...quizFeedbackSentProps} />);
        let wrapperQuizFeedbackSentLessDays = shallow(<QuizFeedbackSent {...quizFeedbackSentPropsLessDays} />);
        let wrapperQuizFeedbackSentNoData = shallow(<QuizFeedbackSent {...quizFeedbackSentPropsNoData} />);
        
        let goToDetailsPage = wrapperQuizFeedbackSent.findWhere((node)=>node.prop('data-test-id') === 'goToDetailsPage')
        goToDetailsPage.simulate('click')

        given('I am a User loading Task List', () => {
            exampleBlockA = shallow(<TaskPagesList {...screenPropsQuizFeedbackSent}/>);
        });

        when('I navigate to the Task List', () => {
             instance = exampleBlockA.instance() as TaskPagesList
        });

        then('I can get the data', () => {

            const inputSearch = exampleBlockA.findWhere((node)=> node.prop('data-test-id') === 'inputSearch')

            inputSearch.simulate("change", {target: {value: 'somethign'}})

            const feedbackSucess = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            feedbackSucess.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
            feedbackSucess.messageId
            );
            feedbackSucess.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: [{id: 1, attributes: { full_name: 'abcd', email: 'abcd@gmail.com', } } ],
                    meta: {},
                }
            );
            instance.getTaskListsApiCallId = feedbackSucess.messageId;
            runEngine.sendMessage("Unit Test", feedbackSucess);


            const quizListSucess = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            quizListSucess.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
            quizListSucess.messageId
            );
            quizListSucess.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: [{id: 1, attributes: { full_name: 'abcd', email: 'abcd@gmail.com', } } ],
                    meta: {},
                }
            );
            instance.getQuizListsApiCallId = quizListSucess.messageId;
            runEngine.sendMessage("Unit Test", quizListSucess);


            const quizListFeedbacsentSucess = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            quizListFeedbacsentSucess.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
            quizListFeedbacsentSucess.messageId
            );
            quizListFeedbacsentSucess.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: [
                        {
                            id: 1, 
                            attributes: {
                                full_name: 'abcd', 
                                email: 'abcd@gmail.com',
                                quiz: {
                                    data: {
                                        attributes: {
                                            quiz_name: 'quiz 1',
                                            class_name: 'class 4',
                                            due_date: 5,
                                        }
                                    }
                                }
                            } 
                        } 
                    ],
                    meta: {},
                }
            );
            instance.getQuizFeedbacksSentApiCallId = quizListFeedbacsentSucess.messageId;
            runEngine.sendMessage("Unit Test", quizListFeedbacsentSucess);
            
            
            const quizListFeedbacsentFail = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            quizListFeedbacsentFail.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
            quizListFeedbacsentFail.messageId
            );
            quizListFeedbacsentFail.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    error: 'error',
                }
            );
            instance.getQuizFeedbacksSentApiCallId = quizListFeedbacsentFail.messageId;
            runEngine.sendMessage("Unit Test", quizListFeedbacsentFail);
        });

        then('I can get the data with errors', () => {
            const feedbackFailure = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            feedbackFailure.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
            feedbackFailure.messageId
            );
            feedbackFailure.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    error: 'not found'
                }
            );
            instance.getTaskListsApiCallId = feedbackFailure.messageId;
            runEngine.sendMessage("Unit Test", feedbackFailure);


            const quizListFailure = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            quizListFailure.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
            quizListFailure.messageId
            );
            quizListFailure.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    error: 'not found'
                }
            );
            instance.getQuizListsApiCallId = quizListFailure.messageId;
            runEngine.sendMessage("Unit Test", quizListFailure);
            instance.handleFeedbackPageChange({}, 1);

        });
        
        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });
});

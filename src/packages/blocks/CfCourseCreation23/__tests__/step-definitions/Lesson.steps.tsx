import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import React, { useEffect } from "react";
import Lesson from "../../src/Teacher/pages/Lesson.web"
import { ACTIONS } from "../../../../components/src/types";
const navigation = require("react-navigation")

interface SrcType {
    testUri?: string;
  }
  

const feature = loadFeature('./__tests__/features/Lesson-scenario.web.feature');

export const lessonPreviewPagePropsMock4 = {
    handleOpenEndedClick:{
        checkedA:false,
        checkedB:false,
        checkedC:false,
    },
    selectedView: "helloWorld",
    stages: [{
        id: "2475",
        stageType: "polling_question",
        stageNumber: 1,
        title: "Text stage question",
        attributes: {
            videos: null,
            description: ["description1"],
            videos_url: [],
            stage_number: "1"
        },
        type: "lesson_markup_tool"
    }, {
        id: "2",
        stageNumber: 2,
        title: "Text stage question",
        attributes: {
            description: ["description1"],
            videos_url: [null],
            videos: null,
            stage_number: "1"
        },
        type: "lesson_markup_tool"
    }, {
        id: "3",
        stageNumber: 3,
        title: "Text stage question",
        attributes: {
            description: ["description1"],
            videos_url: [null],
            videos: null,
            stage_number: "1"
        },
        type: "lesson_markup_tool"
    }],


}

export const lessonPreviewPagePropsMock5 = {
    selectedView: "helloWorld",
    handleOpenEndedClick:{
        checkedA:false,
        checkedB:false,
        checkedC:false,
    },
    stages: [{
        id: "2475",
        stageType: ACTIONS.MCQ,
        stageNumber: 1,
        title: "Text stage question",
        attributes: {
            videos: null,
            stage_number: "1",
            description: ["description1"],
            videos_url: [],
        },
        type: "lesson_markup_tool"
    }, {
        id: "2",
        stageNumber: 2,
        title: "Text stage question",
        attributes: {
            description: ["description1"],
            videos_url: [null],
            videos: null,
            stage_number: "1"
        },
        type: "lesson_markup_tool"
    }, {
        id: "3",
        stageNumber: 3,
        title: "Text stage question",
        attributes: {
            description: ["description1"],
            videos_url: [null],
            videos: null,
            stage_number: "1"
        },
        type: "lesson_markup_tool"
    }],


}

export const lessonPreviewPagePropsMock6 = {
    handleOpenEndedClick:{
        checkedA:false,
        checkedB:false,
        checkedC:false,
    },
    selectedView: "helloWorld",
    stages: [{
        id: "2475",
        stageType: ACTIONS.ADD_WORD_CLOUD,
        stageNumber: 1,
        title: "Text stage question",
        attributes: {
            videos: null,
            stage_number: "1",
            description: ["description1"],
            videos_url: [],
        },
        type: "lesson_markup_tool"
    }, {
        id: "2",
        stageNumber: 2,
        title: "Text stage question",
        attributes: {
            description: ["description1"],
            videos_url: [null],
            videos: null,
            stage_number: "1"
        },
        type: "lesson_markup_tool"
    }, {
        id: "3",
        stageNumber: 3,
        title: "Text stage question",
        attributes: {
            description: ["description1"],
            videos_url: [null],
            videos: null,
            stage_number: "1"
        },
        type: "lesson_markup_tool"
    }],


}

export const lessonPreviewPagePropsMock7 = {
    handleOpenEndedClick:{
        checkedA:false,
        checkedB:false,
        checkedC:false,
    },
    selectedView: "helloWorld",
    stages: [{
        id: "2475",
        stageType: ACTIONS.ADD_MATCHING_Q,
        stageNumber: 1,
        title: "Text stage question",
        attributes: {
            videos: null,
            stage_number: "1",
            description: ["description1"],
            videos_url: [],
        },
        type: "lesson_markup_tool"
    }, {
        id: "2",
        stageNumber: 2,
        title: "Text stage question",
        attributes: {
            description: ["description1"],
            videos_url: [null],
            videos: null,
            stage_number: "1"
        },
        type: "lesson_markup_tool"
    }, {
        id: "3",
        stageNumber: 3,
        title: "Text stage question",
        attributes: {
            description: ["description1"],
            videos_url: [null],
            videos: null,
            stage_number: "1"
        },
        type: "lesson_markup_tool"
    }],


}

export const lessonPreviewPagePropsMock9 = {
    handleOpenEndedClick:{
        checkedA:false,
        checkedB:false,
        checkedC:false,
    },
    selectedView: "helloWorld",
    stages: [{
        id: "2475",
        stageType: ACTIONS.VENN_DIAGRAM,
        stageNumber: 1,
        title: "Text stage question",
        attributes: {
            videos: null,
            stage_number: "1A",
            description: ["description1"],
            videos_url: [],
        },
        type: "lesson_markup_tool"
    }, {
        id: "2",
        stageNumber: 2,
        title: "Text stage question",
        attributes: {
            description: ["description1"],
            videos_url: [null],
            videos: null,
            stage_number: "1A"
        },
        type: "lesson_markup_tool"
    }, {
        id: "3",
        stageNumber: 3,
        title: "Text stage question",
        attributes: {
            description: ["description1"],
            videos_url: [null],
            videos: null,
            stage_number: "1"
        },
        type: "lesson_markup_tool"
    }],


}

export const lessonPreviewPagePropsMock8 = {
    handleOpenEndedClick:{
        checkedA:false,
        checkedB:false,
        checkedC:false,
    },
    selectedView: "helloWorld",
    stages: [{
        id: "2475",
        stageType: ACTIONS.KWL_CHART || ACTIONS.T_CHART || ACTIONS.SEED_DISCUSSION || ACTIONS.WH_CHART,
        stageNumber: 1,
        title: "Text stage question",
        attributes: {
            videos: null,
            stage_number: "1",
            description: ["description1"],
            videos_url: [],
        },
        type: "lesson_markup_tool"
    }, {
        id: "2",
        stageNumber: 2,
        title: "Text stage question",
        attributes: {
            description: ["description1"],
            videos_url: [null],
            videos: null,
            stage_number: "1"
        },
        type: "lesson_markup_tool"
    }, {
        id: "3",
        stageNumber: 3,
        title: "Text stage question",
        attributes: {
            description: ["description1"],
            videos_url: [null],
            videos: null,
            stage_number: "1"
        },
        type: "lesson_markup_tool"
    }],


}

export const lessonPreviewPagePropsMock3 = {
    selectedView: "helloWorld",
    handleOpenEndedClick:{
        checkedA:false,
        checkedB:false,
        checkedC:false,
    },
    stages: [{
        id: "2475",
        stageType: ACTIONS.OPEN_ENDED_QUESTION || ACTIONS.MCQ,
        stageNumber: 1,
        title: "Text stage question",
        attributes: {
            videos: null,
            description: ["description1"],
            videos_url: [],
            stage_number: "1"
        },
        type: "lesson_markup_tool"
    }, {
        id: "2",
        stageNumber: 2,
        title: "Text stage question",
        attributes: {
            description: ["description1"],
            videos_url: [null],
            videos: null,
            stage_number: "1"
        },
        type: "lesson_markup_tool"
    }, {
        id: "3",
        stageNumber: 3,
        title: "Text stage question",
        attributes: {
            description: ["description1"],
            videos_url: [null],
            videos: null,
            stage_number: "1"
        },
        type: "lesson_markup_tool"
    }],


}

export const lessonPreviewPagePropsMock2 = {
    selectedView: "helloWorld",
    handleOpenEndedClick:{
        checkedA:false,
        checkedB:false,
        checkedC:false,
    },
    stages: [{
        id: "2475",
        stageType: ACTIONS.MULTIMEDIA || "add_multimedia",
        stageNumber: 1,
        title: "Text stage question",
        attributes: {
            videos: null,
            description: ["description1"],
            videos_url: [],
            stage_number: "1"
        },
        type: "lesson_markup_tool"
    }, {
        id: "2",
        stageNumber: 2,
        title: "Text stage question",
        attributes: {
            description: ["description1"],
            videos_url: [null],
            videos: null,
            stage_number: "1"
        },
        type: "lesson_markup_tool"
    }, {
        id: "3",
        stageNumber: 3,
        title: "Text stage question",
        attributes: {
            description: ["description1"],
            videos_url: [null],
            videos: null,
            stage_number: "1"
        },
        type: "lesson_markup_tool"
    }],
    "data": [
        {
            "id": "1",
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
                "quiz_stage_name": "ACTIONS.ADD_TEXT",
                "matching_pairs": [],

            }
        },
        {
            "id": "2",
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
                "quiz_stage_name": "ACTIONS.ADD_TEXT",
                "matching_pairs": [],

            }
        },
        {
            "id": "3",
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
                "quiz_stage_name": "ACTIONS.ADD_TEXT",
                "matching_pairs": [],

            }
        }
    ],


}
export const lessonPreviewPagePropsMock1 = {
    selectedView: "helloWorld",
    handleOpenEndedClick:{
        checkedA:false,
        checkedB:false,
        checkedC:false,
    },
    stages: [{
        id: "2475",
        stageType: ACTIONS.ADD_TEXT,
        stageNumber: 1,
        title: "Text stage question",
        attributes: {
            videos: null,
            description: ["description1"],
            videos_url: [],
            stage_number: "1"
        },
        type: "lesson_markup_tool"
    }, {
        id: "2",
        stageNumber: 2,
        title: "Text stage question",
        attributes: {
            description: ["description1"],
            videos_url: [null],
            videos: null,
            stage_number: "2"
        },
        type: "lesson_markup_tool"
    }, {
        id: "3",
        stageNumber: 3,
        title: "Text stage question",
        attributes: {
            description: ["description1"],
            videos_url: [null],
            videos: null,
            stage_number: "3"
        },
        type: "lesson_markup_tool"
    }],
    "data": [
        {
            "id": "1",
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
                "quiz_stage_name": "ACTIONS.ADD_TEXT",
                "matching_pairs": [],

            }
        },
        {
            "id": "2",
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
                "quiz_stage_name": "ACTIONS.ADD_TEXT",
                "matching_pairs": [],

            }
        },
        {
            "id": "3",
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
                "quiz_stage_name": "ACTIONS.ADD_TEXT",
                "matching_pairs": [],

            }
        }
    ],

}

defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules();
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }));
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('Lesson will show the preview screen disable', ({ given, when, then }) => {
        let wrapper: ShallowWrapper;

        given('Lesson loading', () => {
            jest.spyOn(React, 'useEffect').mockImplementationOnce(f => f());
            wrapper = shallow(<Lesson   {...lessonPreviewPagePropsMock1} />);
            wrapper.update();
            const submitBtn = wrapper.find(`[data-test-id="buttons-layout"]`);

            const props = submitBtn.props() as any;
            props.setIsPreviewClicked(true);
            const submitBtnHello = wrapper.find(`[data-test-id="next-page"]`)
            submitBtnHello.simulate("click");
        });




    });

    test('Lesson will show the preview screen for multimedia', ({ given, when, then }) => {
        let wrapper: ShallowWrapper;

        given('Lesson loading', () => {
            jest.spyOn(React, 'useEffect').mockImplementationOnce(f => f());
            wrapper = shallow(<Lesson   {...lessonPreviewPagePropsMock2} />);
            wrapper.update();
            const submitBtn = wrapper.find(`[data-test-id="buttons-layout"]`);
            const props = submitBtn.props() as any;
            props.setIsPreviewClicked(true);
            const submitBtnHello = wrapper.find(`[data-test-id="next-page"]`)
            submitBtnHello.simulate("click");

        });

        when('Lesson will click on zoomin button', () => {
            const submitBtn = wrapper.find(`[data-test-id="zoom-in"]`)
            submitBtn.simulate("click");
            new Promise(setImmediate);
        });

        then('Lesson will zomm in the screen', () => {
            const submitBtn = wrapper.find(`[data-test-id="zoom-in"]`)
            const src = submitBtn.props()?.src as SrcType;
            expect(src.testUri).toMatch("../../../packages/blocks/CfCourseCreation23/assets/view_zoomin.svg")
        });


    });

    test('Lesson will show the preview screen for openEnded', ({ given, when, then }) => {
        let wrapper: ShallowWrapper;

        given('Lesson loading', () => {
            jest.spyOn(React, 'useEffect').mockImplementationOnce(f => f());
            wrapper = shallow(<Lesson   {...lessonPreviewPagePropsMock3} />);
            wrapper.update();
            const submitBtn = wrapper.find(`[data-test-id="buttons-layout"]`);
            const props = submitBtn.props() as any;
            props.setIsPreviewClicked(true);
            const submitBtnHello = wrapper.find(`[data-test-id="next-page"]`)
            submitBtnHello.simulate("click");
        });

        when('Lesson will click on zoomout button', () => {
            const submitBtn = wrapper.find(`[data-test-id="zoom-out"]`)
            submitBtn.simulate("click");
            new Promise(setImmediate);
        });

        then('Lesson will zomm the screen', () => {
            const submitBtn = wrapper.find(`[data-test-id="zoom-out"]`)
            const src = submitBtn.props()?.src as SrcType;
            expect(src.testUri).toMatch("../../../packages/blocks/CfCourseCreation23/assets/view_zoomout.svg")
        });


    });

    test('Lesson will show the preview screen for mcq', ({ given, when, then }) => {
        let wrapper: ShallowWrapper;

        given('Lesson loading', () => {
            jest.spyOn(React, 'useEffect').mockImplementationOnce(f => f());
            wrapper = shallow(<Lesson   {...lessonPreviewPagePropsMock4} />);
            wrapper.update();
            const submitBtn = wrapper.find(`[data-test-id="buttons-layout"]`);
            const props = submitBtn.props() as any;
            props.setIsPreviewClicked(true);
            const submitBtnHello = wrapper.find(`[data-test-id="next-page"]`)
            submitBtnHello.simulate("click");
        });

        when('Lesson will click on zoomout button', () => {
            const submitBtn = wrapper.find(`[data-test-id="prev-page"]`)
            submitBtn.simulate("click");
            new Promise(setImmediate);
        });

        then('Lesson will zomm the screen', () => {
            const submitBtn = wrapper.find(`[data-test-id="prev-page"]`)
            const src = submitBtn.props()?.src as SrcType;
            expect(src.testUri).toMatch("../../../packages/blocks/CfCourseCreation23/assets/arrow_down.svg")


        });


    });

    test('Lesson will show the preview screen for polling', ({ given, when, then }) => {
        let wrapper: ShallowWrapper;

        given('Lesson loading', () => {
            jest.spyOn(React, 'useEffect').mockImplementationOnce(f => f());
            wrapper = shallow(<Lesson   {...lessonPreviewPagePropsMock5} />);
            const submitBtn = wrapper.find(`[data-test-id="buttons-layout"]`);
            const props = submitBtn.props() as any;
            props.setIsPreviewClicked(true);
            const submitBtnHello = wrapper.find(`[data-test-id="next-page"]`)
            submitBtnHello.simulate("click");

        });


    });

    test('Lesson will show the preview screen for match', ({ given, when, then }) => {
        let wrapper: ShallowWrapper;
        given('Lesson loading', () => {
            jest.spyOn(React, 'useEffect').mockImplementationOnce(f => f());
            wrapper = shallow(<Lesson   {...lessonPreviewPagePropsMock6} />);
            wrapper.update();
            const submitBtn = wrapper.find(`[data-test-id="buttons-layout"]`);
            const props = submitBtn.props() as any;
            props.setIsPreviewClicked(true);
            const submitBtnHello = wrapper.find(`[data-test-id="next-page"]`)
            submitBtnHello.simulate("click");

        });


    });

    test('Lesson will show the preview screen for word', ({ given, when, then }) => {
        let wrapper: ShallowWrapper;

        given('Lesson loading', () => {
            jest.spyOn(React, 'useEffect').mockImplementationOnce(f => f());
            wrapper = shallow(<Lesson   {...lessonPreviewPagePropsMock7} />);
            wrapper.update();
            const submitBtn = wrapper.find(`[data-test-id="buttons-layout"]`);
            const props = submitBtn.props() as any;
            props.setIsPreviewClicked(true);
            const submitBtnHello = wrapper.find(`[data-test-id="next-page"]`)
            submitBtnHello.simulate("click");

        });


    });

    test('Lesson will show the preview screen for chart', ({ given, when, then }) => {
        let wrapper: ShallowWrapper;

        given('Lesson loading', () => {
            jest.spyOn(React, 'useEffect').mockImplementationOnce(f => f());
            wrapper = shallow(<Lesson   {...lessonPreviewPagePropsMock8} />);
            wrapper.update();
            const submitBtn = wrapper.find(`[data-test-id="buttons-layout"]`);
            const props = submitBtn.props() as any;
            props.setIsPreviewClicked(true);
            const submitBtnHello = wrapper.find(`[data-test-id="next-page"]`)
            submitBtnHello.simulate("click");

        });


    });


    test('Lesson will show the preview screen for diagram', ({ given, when, then }) => {
        let wrapper: ShallowWrapper;

        given('Lesson loading', () => {
            jest.spyOn(React, 'useEffect').mockImplementationOnce(f => f());
            wrapper = shallow(<Lesson   {...lessonPreviewPagePropsMock9} />);
            wrapper.update();
            const submitBtn = wrapper.find(`[data-test-id="buttons-layout"]`);
            const props = submitBtn.props() as any;
            props.setIsPreviewClicked(true);
            const submitBtnHello = wrapper.find(`[data-test-id="next-page"]`)
            submitBtnHello.simulate("click");

        });


    });



});

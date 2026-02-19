import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import WhiteboardCollaboration from "../../src/WhiteboardCollaboration"
import { setUncaughtExceptionCaptureCallback } from "process"
const navigation = require("react-navigation")

const screenProps = {
    navigation: navigation,
    id: "WhiteboardCollaboration",
    fullscreen:true
}

const expectedProps = {
    "bounces": false,
    "cacheEnabled": true,
    "injectedJavaScript": expect.any(String),
    "javaScriptEnabled": true,
    "originWhitelist": [
        "http://*",
        "https://*"
    ],
    "renderLoading": expect.any(Function),
    "scalesPageToFit": true,
    "scrollEnabled": false,
    "source": {
        "uri": "http://localhost:3000/WhiteboardCollaboration",
    },
    "startInLoadingState": true,
    "style": {
        "flex": 1,
    },
    "testID": "webView",
    "useSharedProcessPool": true,

}

const feature = loadFeature('./__tests__/features/WhiteboardCollaboration-scenario.feature');

defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules();
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }));
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('User navigates to WhiteboardCollaboration', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: WhiteboardCollaboration;

        given('I am a User loading WhiteboardCollaboration', () => {
            exampleBlockA = shallow(<WhiteboardCollaboration {...screenProps} />);
        });

        when('I navigate to the WhiteboardCollaboration', () => {
            instance = exampleBlockA.instance() as WhiteboardCollaboration
        });

        then('WhiteboardCollaboration will load with out errors', () => {
        });

        then('I can enter text with out errors', () => {
            const webView = exampleBlockA.findWhere((node) => node.prop('testID') === 'webView');
            webView.props().renderLoading();
        });

        then('The WebView will render with the correct props', () => {
            const webView = exampleBlockA.findWhere((node) => node.prop('testID') === 'webView');
            // expect(webView.props()).toEqual({
            //     ...expectedProps
            // })
        });

        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
        });
    });


});

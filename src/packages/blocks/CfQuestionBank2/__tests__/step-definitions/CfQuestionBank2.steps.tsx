import { defineFeature, loadFeature} from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import {runEngine} from '../../../../framework/src/RunEngine'
import {Message} from "../../../../framework/src/Message"

import MessageEnum, {getName} from "../../../../framework/src/Messages/MessageEnum"; 
import React from "react";
import CfQuestionBank2 from "../../src/CfQuestionBank2"
const navigation = require("react-navigation")

const mockSetPreview = jest.fn();
const mockUpdateTime = jest.fn();

const screenProps = {
    navigation: navigation,
    id: "CfQuestionBank2",
    pairs:[],
    setPairs:jest.fn(),
    pairCount:1,
    setPairCount:jest.fn(),
    preview: "",
    setPreview: mockSetPreview,
    updateTime: mockUpdateTime,
  }

const feature = loadFeature('./__tests__/features/CfQuestionBank2-scenario.feature');

defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules();
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' }}));
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('User navigates to CfQuestionBank2', ({ given, when, then }) => {
        let exampleBlockA:ShallowWrapper;
        let instance:CfQuestionBank2; 

        given('I am a User loading CfQuestionBank2', () => {
            exampleBlockA = shallow(<CfQuestionBank2 openEndedState={{
                checkedA: false,
                checkedB: false,
                checkedC: false
            }} handleOpenEndedChange={function (value: boolean, name: string): void {
                throw new Error("Function not implemented.")
            } } handleMatchChange={function (value: boolean, name: string): void {
                throw new Error("Function not implemented.")
            } }  matchSetState={{
                checkedA: false,
                checkedB: false,
                checkedC: false
            }} matchquestionState={null} setmatchquestionState={null} matchSettingState={{
                checkedA: false,
                checkedB: false,
                checkedC: false
            }} setMatchSettingState={function (value: React.SetStateAction<{ checkedA: boolean; checkedB: boolean; checkedC: boolean} >): void {
            } } {...screenProps}/>);
        });

        when('I navigate to the CfQuestionBank2', () => {
             instance = exampleBlockA.instance() as CfQuestionBank2
        });

        then('CfQuestionBank2 will load with out errors', () => {
            expect(exampleBlockA).toBeTruthy();
        });

        then('I can enter text with out errors', () => {
            let textInputComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'txtInput');
            textInputComponent.simulate('changeText', 'hello@aol.com');
        });

        then('I can select the button with with out errors', () => {
            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnExample');
            buttonComponent.simulate('press');
            expect(instance.state.txtSavedValue).toEqual("hello@aol.com");
        });

        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });


});

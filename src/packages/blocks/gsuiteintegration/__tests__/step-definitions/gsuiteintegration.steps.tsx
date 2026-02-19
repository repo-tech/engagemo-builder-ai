import { defineFeature, loadFeature} from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'

import React from "react";
// import Gsuiteintegration from "../../src/Gsuiteintegration";
import Gsuiteintegration from '../../src/Gsuiteintegration';
import { expect, jest, beforeEach } from '@jest/globals';
import {
    GoogleSignin,
  } from '@react-native-community/google-signin';
import { configJSON } from "../../src/GsuiteintegrationController"
import DocumentPicker from 'react-native-document-picker';
import { Alert } from "react-native";
const navigation = require("react-navigation");

const screenProps = {
    navigation: navigation,
    id: "Gsuiteintegration",
    onButtonClick: jest.fn(),
    getFilesGdrive: jest.fn(),
    revertColumns: true,
    advanceOptions: false,
    headerLabel: ""
  }

  jest.mock('@react-native-google-signin/google-signin', () => {
    return jest.fn()
  })
  

const flushPromises = () => new Promise(setImmediate);
const feature = loadFeature('./__tests__/features/gsuiteintegration-scenario.feature');
defineFeature(feature, (test) => {
    beforeEach(() => {
        jest.resetModules();
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' }}));
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('User navigates to gsuiteintegration', async({ given, when, then }) => {
        let exampleBlockA:ShallowWrapper;

        given('I am a User loading gsuiteintegration', async() => {
            exampleBlockA = shallow(<Gsuiteintegration {...screenProps}/>);
           
        });

        when('I click on google signin', async() => {            
             let siginButton = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnSignIn');
             siginButton.simulate("press");
             await flushPromises();
        });

        then('I am signed in using google account', async() => {
            // let  btnViewGoogleDocs = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnViewGoogleDocs');
            // expect(btnViewGoogleDocs.props().title).toEqual(configJSON.textGoogleDocsButton)
        });

      
    });

});

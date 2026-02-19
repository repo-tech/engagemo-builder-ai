import { defineFeature, loadFeature } from "jest-cucumber";
import { mount, ReactWrapper, shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";
import React from "react";
import Gsuiteintegration from "../../src/Gsuiteintegration.web";
import { runEngine } from "../../../../framework/src/RunEngine";
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import { Message } from "../../../../framework/src/Message";
import Modal from '@material-ui/core/Modal'; 
const navigation = require("react-navigation");

jest.mock('@react-native-google-signin/google-signin', () => {
  return jest.fn()
})

const screenProps = {
  navigation: navigation,
  id: "Gsuiteintegration",
  onButtonClick: ()=>{},
  getFilesGdrive: jest.fn(),
  revertColumns:false,
   headerLabel:""
};
const flushPromises = () => new Promise(setImmediate);
const fileContents = 'file contents';
const setupFile = (type:any) => new Blob([fileContents], { type: type });
const generalFile = setupFile('text/plain');
const documentFile = setupFile('application/pdf');
const slideFile = setupFile('application/vnd.ms-powerpoint');

const feature = loadFeature(
  "./__tests__/features/gsuiteintegration-scenario.web.feature"
);

defineFeature(feature, (test) => {
 
  beforeEach(() => {
    jest.resetModules()
    jest.doMock('react-native', () => ({ Platform: { OS: 'web' }}))
    jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
  }); 

  afterEach(() => {
    jest.clearAllMocks(); 
  });

    test('User navigates to gsuiteintegration', async({ given, when, then }) => {
      let exampleBlockA:ShallowWrapper;
      let instance: Gsuiteintegration;

      given('I am a User loading gsuiteintegration', async() => {
          exampleBlockA = shallow(<Gsuiteintegration {...screenProps}/>);
      });

      when("I navigate to the gsuiteintegration", () => {
        instance = exampleBlockA.instance() as Gsuiteintegration;
      });

      then('I click on google signin', async() => {
           let siginButton = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'btnSocialLogin');
           siginButton.simulate("click");
          instance.setState({
            isSignedIn:true
          })
          

           let deleteBtn = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'fileListDrive');
           deleteBtn.props().handleDelete();
          await flushPromises()
          exampleBlockA.update()
          expect(siginButton).toBeDefined();
      });

  
        then('I changes the upload file and return err', async() => {
          // let btnUploadGeneralFileChange1 = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'btnUploadGeneralFileChange');
          // btnUploadGeneralFileChange1.simulate("change",{  target:{} });
          //    expect(btnUploadGeneralFileChange1).toBeDefined();
        });
    
      then('I changes the upload file', async() => {
        let btnUploadGeneralFileChange1 = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'fileListDrive');
          await btnUploadGeneralFileChange1.props().getFilesData("1sdcggugui","Sample lesson")
          
        // let btnUploadGeneralFileChange = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'btnUploadGeneralFileChange');
        // btnUploadGeneralFileChange.simulate("change",{  target:{ files:[generalFile]} });
        //   let btnUploadDocFileChange = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'btnUploadDocFileChange');
        //   btnUploadDocFileChange.simulate("change",{  target:{ files:[documentFile]} });
        //    let btnUploadSliderFileChanges = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'btnUploadSliderFileChanges');
        //    btnUploadSliderFileChanges.simulate("change",{  target:{ files:[slideFile]} });
        //    expect(btnUploadGeneralFileChange).toBeDefined();
      });
  
      then('I click to upload new document', async() => {
        // const clickMock = jest.fn();
        // const generalFileInputRefMock = { current: { click: clickMock } };
        // instance.generalFileInputRef = generalFileInputRefMock as any
        // const documentFileInputRefMock = { current: { click: clickMock } };
        // instance.documentFileInputRef = documentFileInputRefMock as any
        // const slideFileInputRefMock = { current: { click: clickMock } };
        // instance.slideFileInputRef = slideFileInputRefMock as any
        //   let btnUploadGeneralFile = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'btnUploadGeneralFile');
        //   btnUploadGeneralFile.simulate('click');
        //   let btnUploadDocFile = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'btnUploadDocFile');
        //   btnUploadDocFile.simulate("click");
        //    let btnUploadSliderFile = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'btnUploadSliderFile');
        //    btnUploadSliderFile.simulate("click");

        //    const apiResponse = new Message(getName(MessageEnum.RestAPIResponceMessage))
        //    apiResponse.addData(getName(MessageEnum.RestAPIResponceDataMessage), apiResponse.messageId);
        //    apiResponse.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
        //    {
           
        //    }
        //      );
        //    instance.uplaodFileCallId = apiResponse.messageId
        //    runEngine.sendMessage("Unit Test", apiResponse)
        //    expect(btnUploadGeneralFile).toBeDefined();
      });
  
    });


    test('I see modal when press delete', async({ given, when, then }) => {
      let exampleBlockA:ShallowWrapper;
      let instance: Gsuiteintegration;

      given('I am a User loading gsuiteintegration', async() => {
          exampleBlockA = shallow(<Gsuiteintegration {...screenProps}/>);
          instance = exampleBlockA.instance() as Gsuiteintegration;
      });

      when("I press delete button from file list", () => {
        instance.setState({
          isSignedIn:true, successMessage: "File Deleted"
        })
        

         let deleteBtn = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'fileListDrive');
         deleteBtn.props().handleDelete();
        });
        
        then('I will see the modal', async() => {
          const modal = exampleBlockA.find(Modal);
          expect(modal.prop('open')).toBe(true);
      });

  
  
    });

    test('Files should be listed when user is signed in', async({ given, when, then }) => {
      let exampleBlockA:ReactWrapper;
      let instance: Gsuiteintegration;

      given('I am a User loading google drive files', async() => {
          exampleBlockA = mount(<Gsuiteintegration {...screenProps}/>);
          instance = exampleBlockA.instance() as Gsuiteintegration;
      });

      when("I am logged in", () => {
        exampleBlockA.setState({isSignedIn:true})
        exampleBlockA.update()
      });
      
      then('I should be able to see all the file details', async() => {
        expect(exampleBlockA.find('th').at(0).text()).toContain('File Name');
        expect(exampleBlockA.find('th').at(1).text()).toContain('Created On');
        expect(exampleBlockA.find('th').at(2).text()).toContain('File Size');
    });
  })
})
   
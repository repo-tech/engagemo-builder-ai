import { defineFeature, loadFeature} from "jest-cucumber"
import { mount, ReactWrapper, shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'

import React from "react";
import {  jest, beforeEach } from '@jest/globals';

import FileListDrive from "../../src/components/FileListDrive.web";
const navigation = require("react-navigation");
import { act } from 'react-dom/test-utils';

const screenProps = {
    navigation: navigation,
    id: "Gsuiteintegration",
    onButtonClick: () => {}
  }

  jest.mock('@react-native-google-signin/google-signin', () => {
    return jest.fn()
  })
  
  const mockDriveResponse = [
    {
      "mimeType": "application/json",
      "webContentLink": "https://drive.google.com/uc?id=1dIU1PHq7zKfXlkl-NBrcZOIMEj41PKf5&export=download",
      "size": "48669",
      "id": "1dIU1PHq7zKfXlkl-NBrcZOIMEj41PKf5",
      "name": "data asss.json",
      "modifiedTime": "2024-07-16T08:08:16.000Z"
    },
    {
      "mimeType": "application/json",
      "webContentLink": "https://drive.google.com/uc?id=1nKLoEvROl9tqgzUAu-Kz0mtibKFyauhZ&export=download",
      "size": "7361",
      "id": "1nKLoEvROl9tqgzUAu-Kz0mtibKFyauhZ",
      "name": "Sample Lesson.json",
      "modifiedTime": "2024-07-15T11:27:46.000Z"
    },
    {
      "mimeType": "application/json",
      "webContentLink": "https://drive.google.com/uc?id=1PmKmBFMzleD8CKfhydYUCRIyE0hJGGIt&export=download",
      "size": "5374",
      "id": "1PmKmBFMzleD8CKfhydYUCRIyE0hJGGIt",
      "name": "Sample Lesson.json",
      "modifiedTime": "2024-07-15T09:39:33.000Z"
    },
    {
      "mimeType": "application/json",
      "webContentLink": "https://drive.google.com/uc?id=1jCalF7mVupvN-b_KdS3KZqzqlVQJr4E4&export=download",
      "size": "65",
      "id": "1jCalF7mVupvN-b_KdS3KZqzqlVQJr4E4",
      "name": "sample1.json",
      "modifiedTime": "2024-07-15T05:37:39.000Z"
    },
    {
      "mimeType": "application/json",
      "webContentLink": "https://drive.google.com/uc?id=1i0UFnBd5sPMWDqsY1uUNtkvkCFH2foKL&export=download",
      "size": "451",
      "id": "1i0UFnBd5sPMWDqsY1uUNtkvkCFH2foKL",
      "name": "sample4.json",
      "modifiedTime": "2024-07-11T11:09:31.000Z"
    },
    {
      "mimeType": "application/zip",
      "webContentLink": "https://drive.google.com/uc?id=1XiGjLggRg4wgx5UziB-zA1DFfpaQIcLq&export=download",
      "size": "2814",
      "id": "1XiGjLggRg4wgx5UziB-zA1DFfpaQIcLq",
      "name": "svg-export.zip",
      "modifiedTime": "2024-07-11T08:52:52.000Z"
    },
    {
      "mimeType": "video/mp4",
      "webContentLink": "https://drive.google.com/uc?id=1uF_3zMU-dQ0qMbAjw2X-J2U-o9pCKdGw&export=download",
      "size": "9895809",
      "id": "1uF_3zMU-dQ0qMbAjw2X-J2U-o9pCKdGw",
      "name": "Screenrecording_20240705_145200.mp4",
      "modifiedTime": "2024-07-05T09:29:54.719Z"
    },
    {
      "mimeType": "application/vnd.google-apps.folder",
      "id": "13peX1_IOM_eiEbvRrfLY4yCQZ7TzX659",
      "name": "Project Videos",
      "modifiedTime": "2024-05-10T05:50:04.650Z"
    },
    {
      "mimeType": "video/mp4",
      "webContentLink": "https://drive.google.com/uc?id=1LspwJwQN4adEBLvgFTqG6SV0OiSFuRSt&export=download",
      "size": "45254226",
      "id": "1LspwJwQN4adEBLvgFTqG6SV0OiSFuRSt",
      "name": "Stayfitter_IVS_Demo_May9",
      "modifiedTime": "2024-05-09T10:14:54.398Z"
    },
    {
      "mimeType": "video/mp4",
      "webContentLink": "https://drive.google.com/uc?id=1KZumu7QA_I7seHVBuJtie3x_kKqN5lml&export=download",
      "size": "46924873",
      "id": "1KZumu7QA_I7seHVBuJtie3x_kKqN5lml",
      "name": "Screenrecording_20240506_160834.mp4",
      "modifiedTime": "2024-05-06T10:41:41.003Z"
    },
    {
      "mimeType": "application/vnd.google-apps.spreadsheet",
      "size": "2071",
      "id": "1A1z6iLrsJHRzju6q8w8Sm8IQL_L-rzPtiYz-DvQOtGA",
      "name": "Time Estimation (Two Key )",
      "modifiedTime": "2024-04-22T17:13:24.922Z"
    },
    {
      "mimeType": "application/vnd.google-apps.folder",
      "id": "1QdfkEVL96YA4ndgF8Qse9NXKBiUIjA4x",
      "name": "Project Snippets",
      "modifiedTime": "2024-04-09T07:49:48.030Z"
    },
    {
      "mimeType": "image/png",
      "webContentLink": "https://drive.google.com/uc?id=1HkgUrCw2W_6uDwMKsWo85EtNFRDQ1Ppn&export=download",
      "size": "21752",
      "id": "1HkgUrCw2W_6uDwMKsWo85EtNFRDQ1Ppn",
      "name": "1486961-removebg-preview.png",
      "modifiedTime": "2024-03-06T07:23:56.000Z"
    },
    {
      "mimeType": "application/vnd.google-apps.document",
      "size": "3596",
      "id": "1uLP63BJBp6NVdKx-etPIoUiy6Z1I3SckcG8m2Nsfvk8",
      "name": "Meeting notes",
      "modifiedTime": "2024-02-27T07:49:51.828Z"
    },
    {
      "mimeType": "application/vnd.android.package-archive",
      "webContentLink": "https://drive.google.com/uc?id=10Aun0tFgrfd2Bh_Qv_iQt6mw7BgEvXIX&export=download",
      "size": "132627050",
      "id": "10Aun0tFgrfd2Bh_Qv_iQt6mw7BgEvXIX",
      "name": "01b19d2f86664b9a01b16fd6e04473b944db6952_Android_debug.apk",
      "modifiedTime": "2024-01-31T10:18:37.000Z"
    },
    {
      "mimeType": "application/game",
      "id": "1oXMW_vx1slLAeyKblWciCoVAVDHw2Iin",
      "name": "Customizable Area",
      "modifiedTime": "2024-01-12T07:13:31.894Z",
      "size": "999999999"

    }
  ]

const flushPromises = () => new Promise(setImmediate);
const feature = loadFeature('./__tests__/features/fileListDrive-scenario.web.feature');
defineFeature(feature, (test) => {
    beforeEach(() => {
        jest.resetModules();
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' }}));
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('User loads fileListDrive component', async({ given, when, then }) => {
        let exampleBlockA:ReactWrapper;

        given('I am a User loading fileListDrive with imported files data', async() => {
            exampleBlockA = mount(
              <FileListDrive
                files={mockDriveResponse}
                onCheckBoxClick={jest.fn()}
                importPressed={true}
                getFilesData={jest.fn()}
                goToDrive={jest.fn()}
                setImportPressed={jest.fn()}
                isCheckBoxNeeded={true} revertColumns={false} headerLabel={""} 
                advanceOptions={true} 
                handleView={jest.fn()} 
                handleDelete={jest.fn()}                />
            );

           act(() => {
            const fullNameInput: any = exampleBlockA.find(`[data-test-id="checkbox"]`).first();
            const onChange: any = fullNameInput.prop("onChange");
            
            onChange(mockDriveResponse[0].id);

            exampleBlockA.update();

          })

            
            
          });
          
          then('I will see all the files details', () => {
        
      
              const fileDateCell = exampleBlockA.find('WithStyles(ForwardRef(Typography))').at(4); 
              
             
              

              expect(fileDateCell.text()).toContain("Jul 15, 2024");
      
          });


      
    });

    test('User loads fileListDrive component from Student library', async({ given, when, then }) => {
      let exampleBlockA:ReactWrapper;

      given('I am a User loading fileListDrive from student library', async() => {
          exampleBlockA = mount(
            <FileListDrive
              files={mockDriveResponse}
              onCheckBoxClick={jest.fn()}
              importPressed={true}
              getFilesData={jest.fn()}
              goToDrive={jest.fn()}
              setImportPressed={jest.fn()}
              isCheckBoxNeeded={true} revertColumns={true} headerLabel={"Downloaded On"} 
              advanceOptions={true} 
              handleView={jest.fn()} 
              handleDelete={jest.fn()}  
              
              />
          );

       
          
          
        });
        
        then('I will see downloaded on instead of created on', () => {          
      
          expect(exampleBlockA.text()).toContain('Downloaded On');

        });


    
  });

});

import { defineFeature, loadFeature } from "jest-cucumber"
import { mount, shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import React, { useEffect, useState } from "react"
import { ACTIONS } from "../../../../components/src/types";
import DataTable from "../../src/Student/DataTable.web"
const navigation = require("react-navigation")

interface SrcType {
    testUri?: string;
  }
  

const feature = loadFeature('./__tests__/features/dataTableweb-secenario.feature');





defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules();
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }));
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('User navigates to dataTable', ({ given, when, then }) => {
        let wrapper: any;
        let setNotesDataMock: jest.Mock;

        const TestComponent = ({ notesList }: { notesList: { lessonId: number }[] }) => {
            const [notesData, setNotesData] = useState<number[]>([]);
            setNotesDataMock = jest.fn(setNotesData);

            useEffect(() => {
                const list = notesList.map((objLesson: { lessonId: number }) => objLesson.lessonId);
                setNotesData(list);
            }, [notesList]);

            return <DataTable notesList={notesList} />;
        };
        given('I am a User loading dataTable', () => {
            const mockNotesList = [{ lessonId: 1 }, { lessonId: 2 }, { lessonId: 3 }];

            wrapper = mount(<TestComponent notesList={[]} />);

            wrapper.setProps({ notesList: mockNotesList });
        });




    });

    


});

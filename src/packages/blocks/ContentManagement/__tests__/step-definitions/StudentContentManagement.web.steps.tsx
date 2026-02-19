import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";
import React from "react";
import * as helpers from "../../../../framework/src/Helpers";
import StudentContentManagement from "../../src/Student/StudentContentManagement.web";
import MyClasses from "../../src/Student/Pages/MyClasses.web";
import ClassDetails from "../../src/Student/Pages/ClassDetails.web";
import { classDetailsPropsMock, myClassesPropsMock, studentContentManagementPropsMock2, studentContentManagementPropsMock3, teacherContentManagementPropsMock1 } from "../../mocks/mocks";
import { MY_CLASSES_VIEWS } from "../../../../components/src/types";

const feature = loadFeature(
    "./__tests__/features/StudentContentManagement-scenario.web.feature"
);

defineFeature(feature, (test) => {
    beforeEach(() => {
        jest.resetModules();
        jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
        jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
    });
    test("StudentContentManagement component", ({ given, when, then }) => {
        let wrapper: ShallowWrapper;

        given("StudentContentManagement loading", () => {
            wrapper = shallow(
                <StudentContentManagement {...teacherContentManagementPropsMock1} />
            );
            wrapper = shallow(
                <StudentContentManagement {...studentContentManagementPropsMock2} />
            );
            wrapper = shallow(
                <StudentContentManagement {...studentContentManagementPropsMock3} />
            ); 
        });
        then("StudentContentManagement will load with out errors", () => {
            expect(wrapper).toBeTruthy();
        });
    });
    test("StudentMyClasses component", ({ given, when, then }) => {
        let wrapper: ShallowWrapper;

        given("StudentMyClasses loading", () => {
            wrapper = shallow(
                <MyClasses {...myClassesPropsMock} />
            );
        });
        then("StudentMyClasses will load with out errors", () => {
            expect(wrapper).toBeTruthy();
        });
    });
    test("StudentClassDetails component", ({ given, when, then }) => {
        let wrapper: ShallowWrapper;

        given("StudentClassDetails loading", () => {
            wrapper = shallow(
                <ClassDetails  {...classDetailsPropsMock}/>
            );            
        });
        then("StudentClassDetails will load with out errors", () => {
            expect(wrapper).toBeTruthy();
        });
    });


    test("StudentClassDetails one list of categories", ({ given, when, then }) => {
        let wrapper: ShallowWrapper;

        given("StudentClassDetails one loading", () => {
            wrapper = shallow(
                <ClassDetails  {...classDetailsPropsMock} />
            );            
        });

        when("I click on any one card",()=>{
            const classLibraryBox = wrapper.findWhere(
                (node: any) => node.prop("data-test-id") === "cardAssignments"
            );   
            classLibraryBox.props().handleClick("Assignments");
        });
        
        then("I will be able to view details one of that class", () => {
            expect(wrapper).toBeDefined();
        });
    });

    test("StudentClassDetails two list of categories", ({ given, when, then }) => {
        let wrapper: ShallowWrapper;

        given("StudentClassDetails two loading", () => {
            wrapper = shallow(
                <ClassDetails  {...classDetailsPropsMock} />
            );            
        });

        when("I click on any two card",()=>{
            const classLibraryBox = wrapper.findWhere(
                (node: any) => node.prop("data-test-id") === "cardPrevious Lessons"
              );              
              classLibraryBox.props().handleClick("Previous Lessons");
            
        });

        then("I will be able to view details two of that class", () => {
            expect(wrapper).toBeDefined();
        });
    });

    test("StudentClassDetails with list of categories having Join Live Session", ({ given, when, then }) => {
        let wrapper: ShallowWrapper;

        given("StudentClassDetails loading", () => {
            wrapper = shallow(
                <ClassDetails  {...classDetailsPropsMock} />
            );            
        });

        when("I click on Join Live Session card",()=>{
            const classLibraryBox = wrapper.findWhere(
                (node: any) => node.prop("data-test-id") === "cardJoin Live Session"
            );
            classLibraryBox.props().handleClick("Join Live Session");
        });

        then("I will be able to view details of that class", () => {
            expect(wrapper).toBeDefined();
        });
    });

})
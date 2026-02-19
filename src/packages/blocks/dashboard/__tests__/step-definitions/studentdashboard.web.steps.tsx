import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";
import React from "react";
import ActionItems from "../../src/Student/components/ActionItems.web";
import ClassList from "../../src/Student/components/ClassList.web";
import StudentInfo from "../../src/Student/pages/StudentInfo.web";
import StudentDashboard from "../../src/Student/StudentDashboard.web";
import { classListPropsMock } from "../../mocks/mocks";

const feature = loadFeature(
  "./__tests__/features/student-dashboard-scenario.web.feature"
);

defineFeature(feature, test => {
  beforeEach(() => {
    jest.resetModules();
  });
  test("StudentDashboard component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("StudentDashboard loading", () => {
      wrapper = shallow(<StudentDashboard />);
    });
    then("StudentDashboard will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("StudentInfo component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("StudentInfo loading", () => {
      wrapper = shallow(<StudentInfo />);
    });
    then("StudentInfo will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("ClassList component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("ClassList loading", () => {
      wrapper = shallow(<ClassList {...classListPropsMock} />);
    });
    then("ClassList will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("ActionItems component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("ActionItems loading", () => {
      wrapper = shallow(<ActionItems />);
    });
    then("ActionItems will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
})
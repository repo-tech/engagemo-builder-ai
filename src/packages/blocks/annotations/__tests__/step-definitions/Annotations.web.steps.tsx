import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";

import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import Annotations from "../../src/Annotations.web";
import TeacherAnnotations from "../../src/Teacher/TeacherAnnotations.web";
import HighlighterList from "../../src/Teacher/components/HighlighterList.web";
const navigation = require("react-navigation");

const screenProps = {
  navigation: navigation,
  id: "Annotations",
  tooltipPos:{},
  setShowTooltip:jest.fn(),
  applyHighlight:jest.fn()
};

const feature = loadFeature(
  "./__tests__/features/Annotations-scenario.web.feature"
);

defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });

  test("User navigates to Annotations", ({ given, when, then }) => {
    let annotationsBlock: ShallowWrapper;
    let instance: Annotations;

    given("I am a User loading Annotations", () => {
      annotationsBlock = shallow(<Annotations {...screenProps} />);
    });

    when("I navigate to the Annotations", () => {
      instance = annotationsBlock.instance() as Annotations;
    });

    then("Annotations will load with out errors", () => {
      expect(annotationsBlock).toBeTruthy();
    });

    then("I can leave the screen with out errors", () => {
      instance.componentWillUnmount();
      expect(annotationsBlock).toBeTruthy();
    });
  });
  test("TeacherAnnotations component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("TeacherAnnotations loading", () => {
      const teacherAnnotationPropsMock={
        tooltipPos:{},setShowTooltip:jest.fn(),applyHighlight:jest.fn()
      }
      wrapper = shallow(<TeacherAnnotations {...teacherAnnotationPropsMock} />);
    });
    then("TeacherAnnotations will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("TeacherAnnotations function is executed with out errors", () => {
    const openHighlighterList=  wrapper.find(`[data-test-id="open-colorList"]`).at(0)
    openHighlighterList.simulate('click',{ preventDefault: jest.fn() })
    openHighlighterList.simulate('mousedown',{ preventDefault: jest.fn() })

      expect(wrapper).toBeTruthy();
    });
  });
  test("HighlighterList component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("HighlighterList loading", () => {
      const highlighterListPropsMock={
        tooltipPos:{},applyHighlight:jest.fn()
      }
      wrapper = shallow(<HighlighterList {...highlighterListPropsMock} />);
    });
    then("HighlighterList will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("HighlighterList function is executed with out errors", () => {
     wrapper.find(`[data-test-id="apply-violet"]`).at(0).simulate('click')
     wrapper.find(`[data-test-id="apply-indigo"]`).at(0).simulate('click')
     wrapper.find(`[data-test-id="apply-blue"]`).at(0).simulate('click')
     wrapper.find(`[data-test-id="apply-green"]`).at(0).simulate('click')
     wrapper.find(`[data-test-id="apply-yellow"]`).at(0).simulate('click')
     wrapper.find(`[data-test-id="apply-orange"]`).at(0).simulate('click')
     wrapper.find(`[data-test-id="apply-red"]`).at(0).simulate('click')
      expect(wrapper).toBeTruthy();
    });
  });
});

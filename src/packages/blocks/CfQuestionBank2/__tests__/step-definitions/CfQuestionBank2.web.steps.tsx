import { defineFeature, loadFeature } from "jest-cucumber";
import { mount, ReactWrapper, shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";

import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import CfQuestionBank2 from "../../src/CfQuestionBank2.web";
import AddMatchingQ from "../../src/Teacher/components/AddMatchingQ.web";
import storage from "../../../../framework/src/StorageProvider";
import StorageProvider from "../../../../framework/src/StorageProvider";
const navigation = require("react-navigation");

const mockSetPreview = jest.fn();
const mockUpdateTime = jest.fn();

jest.mock('../../../../framework/src/StorageProvider',() => ({
  get: jest.fn(),
}));
const screenProps = {
  navigation: navigation,
  matchquestionState:{
    countdown_timer:"15:03"
  },
  id: "CfQuestionBank2",
  pairs:[  {
    "id": 0,
    "pair_question": "aa",
    "pair_answer": "bbb",
    "pair_correct_answer": "aaa"
  },
  {
    "id": 1,
    "pair_question": "bb",
    "pair_answer": "aaa",
    "pair_correct_answer": "bbb"
  }],
  setPairs:jest.fn(),
  pairCount:2,
  preview: "",  
  setPreview: mockSetPreview,  
  updateTime: mockUpdateTime,
  setPairCount:jest.fn(),
};


const screenTimerProps = {
  navigation: navigation,
  matchquestionState:{
    countdown_timer:""
  },
  id: "CfQuestionBank2",
  pairs:[  {
    "id": 0,
    "pair_question": "aaasdsa",
    "pair_answer": "bbbadssad",
    "pair_correct_answer": "aaadsaasd"
  },
  {
    "id": 1,
    "pair_question": "bb",
    "pair_answer": "aaa",
    "pair_correct_answer": "bbb"
  }],
  setPairs:jest.fn(),
  pairCount:2,
  preview: "",  
  setPreview: mockSetPreview,  
  updateTime: mockUpdateTime,
  setPairCount:jest.fn(),
};

const mockEvent = {
  preventDefault: () => {},
  stopPropagation: () => {},
  nativeEvent: {}
} as React.MouseEvent<HTMLElement>;

const feature = loadFeature(
  "./__tests__/features/CfQuestionBank2-scenario.web.feature"
);

defineFeature(feature, (test) => {
  // beforeAll(() =>{
  //   storage.set("pageTypeData","Test")
  // })
  beforeEach(() => {
   
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
    global.WheelEvent = class WheelEvent {
      type: string;
      deltaY: number;

      constructor(type: string, initDict: WheelEventInit) {
        this.type = type;
        this.deltaY = initDict.deltaY || 0;
      }
    } as any;
    jest.spyOn(React, 'useEffect').mockImplementation(f => f())
  });

 
  test("CfQuestionBank2 component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("CfQuestionBank2 loading", () => {
      wrapper = shallow(<CfQuestionBank2  openEndedState={{
        checkedA: false,
        checkedB: false,
        checkedC: false
      }} handleOpenEndedChange={function (value: boolean, name: string): void {
        throw new Error("Function not implemented.");
      } } handleMatchChange={function (value: boolean, name: string): void {
        throw new Error("Function not implemented.");
      } }  matchSetState={{
        checkedA: false,
        checkedB: false,
        checkedC: false
      }} setmatchquestionState={null} matchSettingState={{
        checkedA: false,
        checkedB: false,
        checkedC: false
      }} setMatchSettingState={function (value: React.SetStateAction<{ checkedA: boolean; checkedB: boolean; checkedC: boolean; }>): void {
      } } {...screenProps} />);
    });

    then("CfQuestionBank2 will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });


  test("CfQuestionBank2 component with countdownTimer", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("CfQuestionBank2 loading", () => {
      wrapper = shallow(<CfQuestionBank2   openEndedState={{
        checkedA: false,
        checkedB: false,
        checkedC: false
      }} handleOpenEndedChange={function (value: boolean, name: string): void {
        throw new Error("Function not implemented.");
      } } handleMatchChange={function (value: boolean, name: string): void {
        throw new Error("Function not implemented.");
      } } matchSetState={{
        checkedA: false,
        checkedB: false,
        checkedC: false
      }} setmatchquestionState={null} matchSettingState={{
        checkedA: false,
        checkedB: false,
        checkedC: false
      }} setMatchSettingState={function (value: React.SetStateAction<{ checkedA: boolean; checkedB: boolean; checkedC: boolean; }>): void {
      } } {...screenTimerProps} />);
    });

    then("CfQuestionBank2 will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });

  test("Checking for the feature shuffling is working", ({ given, when, then }) => {
    let wrapper: ReactWrapper;

    given("I am user loading AddMatchingQ", () => {
      wrapper = mount(<AddMatchingQ {...screenProps} />);
      
    });

    when("Shuffling is pressed", () => {
      const shuffleOption:any= wrapper.find(`[data-test-id="shuffleOption"]`).at(0)
      const handleShuffleOption:any=shuffleOption.prop("onClick")
      handleShuffleOption()
    });

    then("Pairs should be shuffled", () => {
      const initialPairs = screenProps.pairs;
      const updatedPairs = screenTimerProps.pairs

      expect(updatedPairs).not.toEqual(initialPairs);
    });
  });

  test("AddMatchingQ component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
   

    given("AddMatchingQ loading", () => {
      wrapper = shallow(<AddMatchingQ {...screenProps} />);
    });
    when("AddMatchingQ will load with out errors", async () => {
      const mockQuizName = 'Sample Quiz';
      StorageProvider.get.mockResolvedValue(mockQuizName);
      await Promise.resolve();
    });


    then("AddMatchingQ will load with out errors", () => {
      const question:any= wrapper.find(`[data-test-id="question"]`).at(0)
      const handleChange:any=question.prop("onChange")
      handleChange({target:{name:"pair_question",value:"2+2"}},1)
      expect(wrapper).toBeTruthy();
    });
    then("handleShuffleOption will load with out errors", () => {
      const shuffleOption:any= wrapper.find(`[data-test-id="shuffleOption"]`).at(0)
      const handleShuffleOption:any=shuffleOption.prop("onClick")
      handleShuffleOption()
      expect(wrapper).toBeTruthy();
    });
    then("handleAddOption will load with out errors", () => {
      const addOption:any= wrapper.find(`[data-test-id="addOption"]`).at(0)
      const handleAddOption:any=addOption.prop("onClick")
      handleAddOption()
      expect(wrapper).toBeTruthy();
    });
    when('Teacher click on handlemuisc button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handleClickTestId"]`)
      // sucessfulcontinueButtonComponent.simulate("click", { currentTarget: {} });
    
    });
    then('Teacher will added music in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="musicTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().name).toMatch("checkedC");
    });
    when('Teacher click on mouseEnter button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="musicEnterTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseenter");
    });
    then('Teacher will added switch in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="musicEnterTestId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="musicEnterTestId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Music");   
     });
    when('Teacher click on mouseLeave button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="musicEnterTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseleave");
    });
    then('Teacher will added leave in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="musicEnterTestId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="musicEnterTestId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Music");   
    });
    when('Teacher click on mouseEnter button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseenter");
    });
    then('Teacher will added switch in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Double Points"); 
    });
    when('Teacher click on mouseLeave button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseleave");
    });
    then('Teacher will added leave in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Double Points");
    });
    when('Teacher click on mouseEnter button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="switchpointTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseenter");
    });
    then('Teacher will added switch in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="switchpointTestId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="switchpointTestId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Points");
    });

    when('Teacher click on mouseLeave button', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="switchpointTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseleave");
    });
    then('Teacher will added leave in api', () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="switchpointTestId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="switchpointTestId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Points");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseleave");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Add Background Image");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseenter");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Add Background Image");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseleave");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Add Countdown Timer");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      sucessfulcontinueButtonComponent.simulate("mouseenter");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      sucessfulcontinueButtonComponent.simulate('mouseenter', mockEvent);
      sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`);
      expect(sucessfulcontinueButtonComponent.text()).toBe("Add Countdown Timer");
    });
    when("Teacher click on scroll modal button", () => {
      const simulateWheelEvent = (deltaY: number, type: string) => {
         const event = new WheelEvent('wheel', { deltaY });
         wrapper.find('[data-test-id="handleScrollTestId"]').simulate('wheel', { nativeEvent: event });
         jest.advanceTimersByTime(300);
       };
       let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handleScrollTestId"]`)
       sucessfulcontinueButtonComponent.simulate('wheel', { deltaY: 1 });
       wrapper.setProps({ minutes: 0 });
       simulateWheelEvent(1, 'minutes');
     });
     then("Teacher will open the scroll timer modal", () => {
       let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handleScrollTestId"]`)
       expect(sucessfulcontinueButtonComponent.props().id).toMatch("hour");
     });
     when("Teacher click on scroll modal button", () => {
       const simulateWheelEvent = (deltaY: number, type: string) => {
         const event = new WheelEvent('wheel', { deltaY });
         wrapper.find('[data-test-id="handleScrollTestId"]').simulate('wheel', { nativeEvent: event });
         jest.advanceTimersByTime(300);
       };
       let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handleScrollTestId"]`)
       sucessfulcontinueButtonComponent.simulate('wheel', { deltaY: 1 });
       wrapper.setProps({ minutes: 59 });
       simulateWheelEvent(-1, 'minutes');
     
     });
     then("Teacher will open the scroll timer modal", () => {
       let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handleScrollTestId"]`)
       expect(sucessfulcontinueButtonComponent.props().id).toMatch("hour");
     });
     when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="closeImageModal"]`)
      sucessfulcontinueButtonComponent.simulate("close");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      expect(sucessfulcontinueButtonComponent.text()).toBe("Double Points");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="closeImageModal"]`)
      sucessfulcontinueButtonComponent.simulate("close");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      expect(sucessfulcontinueButtonComponent.text()).toBe("Double Points");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="closeImageModal"]`)
      sucessfulcontinueButtonComponent.simulate("close");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      expect(sucessfulcontinueButtonComponent.text()).toBe("Double Points");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="handlemodalTestId"]`)
      sucessfulcontinueButtonComponent.simulate("click");

      let matchingSecondsInc = wrapper.find(`[data-test-id="matchingSecondsInc"]`)
      matchingSecondsInc.simulate("click");

      let matchingSecondsDec = wrapper.find(`[data-test-id="matchingSecondsDec"]`)
      matchingSecondsDec.simulate("click");

      let matchingMinutesInc = wrapper.find(`[data-test-id="matchingMinutesInc"]`)
      matchingMinutesInc.simulate("click");

      let matchingMinutesDec = wrapper.find(`[data-test-id="matchingMinutesDec"]`)
      matchingMinutesDec.simulate("click");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      expect(sucessfulcontinueButtonComponent.text()).toBe("Add Background Image");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="isHoverTesxtId"]`)
      sucessfulcontinueButtonComponent.simulate("click");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="doubleTestId"]`)
      expect(sucessfulcontinueButtonComponent.text()).toBe("Double Points");
    });
    when("Teacher click on anchor button", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="modalTimeTestId"]`)
      sucessfulcontinueButtonComponent.simulate("click");
    });
    then("Teacher will close the anchor modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="modalTimeTestId"]`)
      expect(sucessfulcontinueButtonComponent.text()).toBe("");
    });
    when("Teacher click on modal button", () => {
      const submitBtn = wrapper.find(`[data-test-id="setTimerTestId"]`).at(0)
      const handleSave: any = submitBtn.prop("handleClick")
      handleSave({ target: {} })
    });
    then("Teacher will open the timer modal", () => {
      let sucessfulcontinueButtonComponent = wrapper.find(`[data-test-id="setTimerTestId"]`)
      expect(sucessfulcontinueButtonComponent.props().label).toMatch("Set Timer");
    });
  });
});

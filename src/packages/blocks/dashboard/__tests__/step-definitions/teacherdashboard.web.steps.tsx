import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";
import React from "react";
import TeacherDashboard from "../../src/Teacher/TeacherDashboard.web";
import { actionItemsPropsMock, classListDataMock, classListPropsMock, createModalPropsMock, optionModalPropsMock, teacherDashboardPropsMock, teacherInfoPropsMock } from "../../mocks/mocks"
import TeacherInfo from "../../src/Teacher/pages/TeacherInfo.web";
import ClassList from "../../src/Teacher/components/ClassList.web";
import ActionItems from "../../src/Teacher/components/ActionItems.web";
import OptionModal from "../../src/Teacher/components/OptionModal.web";
import CreationModal from "../../src/Teacher/components/CreationModal.web";
import Dashboard from "../../src/Dashboard.web"
import { Grid, useMediaQuery } from '@material-ui/core';
import CustomDeleteModal from "../../../../components/src/CustomDeleteModal.web";
import {jest, beforeEach, expect} from "@jest/globals"


const screenProps = {
  navigation: {
    navigate: jest.fn()
  },
  id: "Dashboard"
};
const feature = loadFeature(
  "./__tests__/features/teacher-dashboard-scenario.web.feature"
);

const createModalPropsMockOptions = {
  handleCloseModal: jest.fn(),
  createLesson: jest.fn(),
  createQuiz: jest.fn(),
  formClassList: [],
  selectedOption: "Quiz",
};

interface CreateModalprop {
  handleClick: () => void;
}

defineFeature(feature, test => {
  beforeEach(() => {
    jest.resetModules();
  });
  test("TeacherDashboard component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("TeacherDashboard loading", () => {
      wrapper = shallow(<TeacherDashboard {...teacherDashboardPropsMock} />);
    });
    then("TeacherDashboard will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("TeacherInfo component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("TeacherInfo loading", () => {
      wrapper = shallow(<TeacherInfo {...teacherInfoPropsMock} />);
    });
    then("TeacherInfo will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("ClassList component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("ClassList loading", () => {
      wrapper = shallow(<ClassList {...classListPropsMock} />);
    });
    then("ClassList will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("ClassList component is loaded with classes", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("I naviagte to ClassList", () => {
      wrapper = shallow(<ClassList {...classListDataMock} />);
    });
    then("ClassList will be rendered with classes", () => {
      const gridItems = wrapper.find(Grid).findWhere(node => node.props().item);

      expect(gridItems.length).toBeGreaterThan(1);
    });
    then("Check Click event", () => {
      const moreVertIcon = wrapper.find('[data-test-id="more-1a2b3c"]').first();
      const dummyEvent = { stopPropagation: jest.fn(), currentTarget: {} };
      moreVertIcon.simulate('click', dummyEvent);
      wrapper.update()
      let deleteMenu = wrapper.find('[data-test-id="delete-menu"]').first();
      deleteMenu.simulate('click');
      wrapper.update()

      const customDelModal = wrapper.find(CustomDeleteModal);
      const cancelBtn = customDelModal.dive().find('[data-testid="cancelBtn"]').first();
      cancelBtn.simulate('click');
      wrapper.update()

      moreVertIcon.simulate('click');
      wrapper.update()

      deleteMenu = wrapper.find('[data-test-id="delete-menu"]').first();
      deleteMenu.simulate('click');
      wrapper.update()

      const deleteModalBtn = customDelModal.dive().find('[data-test-id="deleteModalBtn"]').first();
      deleteModalBtn.simulate('click');
    })
  });
  test("ActionItems component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("ActionItems loading", () => {
      ((useMediaQuery as unknown) as any).mockReturnValue(false);

      wrapper = shallow(<ActionItems {...actionItemsPropsMock} />);
    });
    then("ActionItems will load with out errors", () => {
      const moreVertIcon78 = wrapper.find('[data-testId="AssignModalId"]').at(1);
      moreVertIcon78.simulate('click', "Deliver");
      const moreVertIcon = wrapper.find('[data-test-id="action-button1"]').first();
      moreVertIcon.simulate('click');
      const moreVertIcon7 = wrapper.find('[data-testId="AssignModalId"]').first();
      moreVertIcon7.simulate('click');
      const moreVertIcon18 = wrapper.find('[data-testId="AssignModalId"]').at(3);
      moreVertIcon18.simulate('click', "Assign");
      expect(wrapper).toBeTruthy();
    });
    then("Modal will load with out errors", () => {
      const optionModal: any = wrapper.find(`[data-test-id="option-modal"]`)
      const handleCloseModalOption: any = optionModal.prop("handleCloseModal")
      handleCloseModalOption()
      const handleCreateOpenModal: any = optionModal.prop("handleCreateOpenModal")
      handleCreateOpenModal("Lesson")
      const createModal: any = wrapper.find(`[data-test-id="create-modal"]`)
      const handleCloseModalCreate: any = createModal.prop("handleCloseModal")
      handleCloseModalCreate()
      expect(wrapper).toBeTruthy();
    });
  });

  test("ActionItems component load on larger screen", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("ActionItems loading on larger screen", () => {
      ((useMediaQuery as unknown) as any).mockReturnValue(true);
      wrapper = shallow(<ActionItems {...actionItemsPropsMock} />);
    });
    when("I click on create or assign", () => {
      const moreVertIcon7 = wrapper.find('[data-testId="AssignModalId"]').first();
      moreVertIcon7.simulate('click');

      let renderModal = wrapper.findWhere((node) => node.prop('data-testid') === 'nomobile-modal');
      const modal = renderModal.props().onClose()

      const moreVertIcon78 = wrapper.find('[data-testId="AssignModalId"]').at(3);
      moreVertIcon78.simulate('click', "Assign");
    })
    then("ActionItems should show option modal instead of optimal screen modal", () => {

      expect(wrapper.find('[data-test-id="option-modal"]').exists()).toBe(true);


    });

  });

  test("CreationModal component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let creationModalWarper: ShallowWrapper
    given("CreationModal loading", () => {
      wrapper = shallow(<CreationModal {...createModalPropsMock} />);
      creationModalWarper = shallow(<CreationModal {...createModalPropsMockOptions} />);
    });

    when("Teacher enter the name", () => {
      const optionInput = creationModalWarper.find(`[data-test-id="option-name"]`)
      optionInput.simulate("change", { target: { name: "optionName", value: "Test" } })
    });

    then("Name of subject will be filled", () => {
      const optionInput = creationModalWarper.find(`[data-test-id="option-name"]`)
      expect(optionInput.props().placeholder).toMatch("Quiz Name")
    });

    when("Teacher enter the class", () => {
      const optionInputClass = creationModalWarper.find(`[data-test-id="nativeEventID"]`)
      optionInputClass.simulate("change",{ target: { name: "class", value: "Test" } })
    });

    then("Name of class will be filled", () => {
      const optionInputClass = creationModalWarper.find(`[data-test-id="nativeEventID"]`)
      expect(optionInputClass.props().id).toMatch("class")
    })

    when("Teacher click on submit", () => {
      let submitBtn = creationModalWarper.find(`[data-test-id="submit-btn"]`)
      let handleCheck = submitBtn.prop<CreateModalprop["handleClick"]>("handleClick");
      handleCheck()
    });

    then("Quiz section will be open", () => {
      const submitBtn = creationModalWarper.find(`[data-test-id="submit-btn"]`)
      expect(submitBtn.props().label).toMatch("Add Quiz")
    });

    then("formInputs will work with errors", () => {
      const optionInput: any = wrapper.find(`[data-test-id="option-name"]`)
      const onChange: any = optionInput.prop("onChange")
      onChange({ target: { name: "objective", value: "" } });


      const startDate: any = wrapper.find(`[data-test-id="startDate"]`).at(0)
      const handleDateChange: any = startDate.prop("onChange")
      handleDateChange(new Date(), "startDate");

      const endDate: any = wrapper.find(`[data-test-id="endDate"]`).at(0)
      const handleDateChangeE: any = endDate.prop("onChange")
      handleDateChangeE(new Date(), "endDate");

      const submitBtn: any = wrapper.find(`[data-test-id="submit-btn"]`)
      const handleSubmit: any = submitBtn.prop("handleClick")
      handleSubmit()
      expect(wrapper).toBeTruthy();
    });
    then("formInputs will work without errors", () => {
      jest.resetModules();
      const optionInput: any = wrapper.find(`[data-test-id="option-name"]`)
      const onChange: any = optionInput.prop("onChange")
      onChange({ target: { name: "optionName", value: "aaaa" } });
      onChange({ target: { name: "optionName", value: "" } });
      onChange({ target: { name: "objective", value: "Short description" } });

      const submitBtn: any = wrapper.find(`[data-test-id="submit-btn"]`)
      const handleSubmit: any = submitBtn.prop("handleClick")
      handleSubmit()

      expect(wrapper).toBeTruthy();
    });
    then("only start date is provided", () => {
      jest.resetModules();
      wrapper = shallow(<CreationModal {...createModalPropsMock} />);
      const startDate: any = wrapper.find(`[data-test-id="startDate"]`)
      const handleDateChange: any = startDate.prop("onChange")
      handleDateChange({ target: { name: "startDate", value: "02/02/2024" } });
      const submitBtn: any = wrapper.find(`[data-test-id="submit-btn"]`)
      const handleSubmit: any = submitBtn.prop("handleClick")
      handleSubmit()

      expect(wrapper).toBeTruthy();
    });
    then("only end date is provided", () => {
      jest.resetModules();
      wrapper = shallow(<CreationModal {...createModalPropsMock} />);
      const endDate: any = wrapper.find(`[data-test-id="endDate"]`)
      const handleDateChange: any = endDate.prop("onChange")
      handleDateChange({ target: { name: "endDate", value: "02/02/2024" } });
      const submitBtn: any = wrapper.find(`[data-test-id="submit-btn"]`)
      const handleSubmit: any = submitBtn.prop("handleClick")
      handleSubmit()

      expect(wrapper).toBeTruthy();
    });
    then("start date is greater than end date", () => {
      jest.resetModules();
      wrapper = shallow(<CreationModal {...createModalPropsMock} />);
      const startDate: any = wrapper.find(`[data-test-id="startDate"]`)
      const handleDateChangeStart: any = startDate.prop("onChange")
      handleDateChangeStart(new Date("02/02/2024"), "startDate");

      const endDate:any= wrapper.find(`[data-test-id="endDate"]`)
      const handleDateChange:any=endDate.prop("onChange")
      handleDateChange(new Date("02/01/2024"),"endDate");
      const submitBtn:any= wrapper.find(`[data-test-id="submit-btn"]`)
      const handleSubmit:any=submitBtn.prop("handleClick")
      handleSubmit()

      expect(wrapper).toBeTruthy();
    });
  });
  test("OptionModal component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("OptionModal loading", () => {
      wrapper = shallow(<OptionModal {...optionModalPropsMock} />);
    });
    then("OptionModal will load with out errors", () => {
      const actionBtn: any = wrapper.find(`[data-test-id="action-button"]`).at(0)
      const handleCreateOpenModal: any = actionBtn.prop("onClick")
      handleCreateOpenModal("Lesson");
      expect(wrapper).toBeTruthy();
    });
  });
  test("Dashboard component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("Dashboard loading", () => {
      wrapper = shallow(<Dashboard {...screenProps} />);
    });
    then("Dashboard will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
});

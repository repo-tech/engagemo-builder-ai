import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper,mount } from "enzyme";
import * as helpers from "../../../../framework/src/Helpers";
import React from "react";

import PeopleManagement2 from "../../src/PeopleManagement2.web";
import TeacherPeopleManagement from "../../src/Teacher/TeacherPeopleManagement.web";
import { addEditStudentPropsMock2, addEditStudentPropsMock3, addStudentPropsMock, changesStudentSuccessPropsMock, createStudentLimitErr, createStudentSuccessPropsMock, dateSortContextMenuPropsMock, dateSortContextMenuPropsMock2, deleteModalPropsMock, filterContextMenuPropsMock, studentStateMock, teacherCustomListEllipsesPropsMock, teacherPeopleManagement2PropsMock, teacherPeopleManagement2PropsMock2, teacherStudentListPropsMock, teacherStudentTablePropsMock, teacherStudentsResponsePropsMock, viewStudentDetailsModalPropsMock } from "../../mocks/mocks";
import StudentList from "../../src/Teacher/StudentList.web";
import StudentTable from "../../src/Teacher/StudentTable.web";
import AddStudent from "../../src/Teacher/AddStudent.web";
import FilterContextMenu from "../../src/Teacher/FilterContextMenu.web";
import DateSortList from "../../src/Teacher/DateSortList.web";
import TeacherCustomListEllipses from "../../src/Teacher/TeacherCustomListEllipses.web";
import DeleteStudentModal from "../../src/Teacher/DeleteStudentModal.web";
import DeleteProfileSuccess from "../../src/Teacher/DeleteProfileSuccess.web";
import ViewStudentDetailModal from "../../src/Teacher/ViewStudentDetailModal.web";
import CreateStudentSuccess from "../../src/Teacher/CreateStudentSuccess.web";

const navigation = require("react-navigation");

const screenProps = {
  navigation: navigation,
  id: "PeopleManagement2",
};

const feature = loadFeature(
  "./__tests__/features/teacherPeopleManagement2-scenario.web.feature"
);

defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });
  test("PeopleManagement2 component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("PeopleManagement2 loading", () => {
      wrapper = shallow(<PeopleManagement2 {...screenProps} />);
    });
    then("PeopleManagement2 will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("TeacherPeopleManagement component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("TeacherPeopleManagement loading", () => {
      wrapper = shallow(<TeacherPeopleManagement {...teacherPeopleManagement2PropsMock} />);
      wrapper = shallow(<TeacherPeopleManagement {...teacherPeopleManagement2PropsMock2} />);
    });
    then("TeacherPeopleManagement will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("StudentList component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("StudentList loading", () => {
      wrapper = shallow(<StudentList {...teacherStudentListPropsMock} />);
    });
    then("StudentList will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("StudentList functions are executed with out errors", () => {
      wrapper.find(`[data-test-id="open-filter"]`).at(0).simulate("click", { preventDefault: jest.fn() })
      const contentMenu: any = wrapper.find(`[data-test-id="context-menu"]`)
      const handleCloseContextMenu: any = contentMenu.prop("onClose")
      handleCloseContextMenu({ preventDefault: jest.fn() });
      expect(wrapper).toBeTruthy();
    });
  });
  test("StudentTable component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("StudentTable loading", () => {
      wrapper = shallow(<StudentTable {...teacherStudentTablePropsMock} />);
    });
    then("StudentTable will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("StudentTable functions are executed with out errors", () => {
      wrapper.find(`[data-test-id="open-action"]`).at(0).simulate("click", { preventDefault: jest.fn() })
      const contentMenu: any = wrapper.find(`[data-test-id="action-menu"]`)
      const handleCloseContextMenu: any = contentMenu.prop("handleCloseContextMenu")
      handleCloseContextMenu({ preventDefault: jest.fn() });
      const handleOpenViewDetailModal: any = contentMenu.prop("handleOpenViewDetailModal")
      handleOpenViewDetailModal({ preventDefault: jest.fn() });
      const handleCloseViewDetailModal: any = contentMenu.prop("handleCloseViewDetailModal")
      handleCloseViewDetailModal({ preventDefault: jest.fn() });
      expect(wrapper).toBeTruthy();
    });
  });
  test("AddStudent component", ({ given, when, then }) => {
    let wrapper: any;
    given("AddStudent loading", () => {
      wrapper = shallow(<AddStudent {...addStudentPropsMock}/>);
    });
    then("AddStudent will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("AddStudent functions will execute with out errors", () => {
      const fullNameInput: any = wrapper.find(`[data-test-id="fullname"]`)
      const onChange: any = fullNameInput.prop("onChange")
      onChange({ target: { name: "fullName", value: "" } });
      onChange({ target: { name: "fullName", value: "John Doe" } });
      onChange({ target: { name: "password", value: "aaaa" } });

      const confirmPasswordInput: any = wrapper.find(`[data-test-id="password-confirmation"]`)
      const onChangeConfirmPassword: any = confirmPasswordInput.prop("onChange")
      onChangeConfirmPassword({ target: { name: "confirmPassword", value: "aaaa" } })
      onChangeConfirmPassword({ target: { name: "confirmPassword", value: "" } })

      const classInput: any = wrapper.find(`[data-test-id="class-input"]`)
      const onChangeClass: any = classInput.prop("onChange")
      onChangeClass("", [{ id: "1", name: "Maths" }])
      onChangeClass("", [])

      const submitBtn: any = wrapper.find(`[data-test-id="save-add-btn"]`)
      const handleClick: any = submitBtn.prop("handleClick")
      handleClick({})
      const successModal: any = wrapper.find(`[data-test-id="success-modal"]`)
      const handleCloseModal: any = successModal.prop("handleCloseModal")
      handleCloseModal()
      expect(wrapper).toBeTruthy();
    });
    then("AddEditStudent handleInputChange will execute with out errors", () => {
      
      const passwordConfirmation: any = wrapper.find(`[data-test-id="password-confirmation"]`).at(0)
      const onChangePasswordConfirmation: any = passwordConfirmation.prop("onChange")
      onChangePasswordConfirmation({ target: { name: "confirmPassword", value: "Testing@12345" } })

      const password: any = wrapper.find(`[data-test-id="fieldPassword"]`).at(0)
      const onChangePassword: any = password.prop("onChange")
      onChangePassword({ target: { name: "fieldPassword", value: "Testing@12345" } })

      const birthDate: any = wrapper.find(`[data-test-id="birthDate"]`).at(0)
      const handleDateChange: any = birthDate.prop("onChange")
      handleDateChange(new Date())

      expect(wrapper).toBeTruthy();
    });
    then("AddEditStudent submit password change will execute with out errors", () => {
      const fullNameInput: any = wrapper.find(`[data-test-id="fullname"]`)
      const onChange: any = fullNameInput.prop("onChange")
      onChange({ target: { name: "confirmPassword", value: "aaaa" } });
      onChange({ target: { name: "fieldPassword", value: "aaaa" } });
      onChange({ target: { name: "currentPassword", value: "aaaa" } });
      const submitBtn: any = wrapper.find(`[data-test-id="save-add-btn"]`)
      const handleClick: any = submitBtn.prop("handleClick")
      handleClick({})
      expect(wrapper).toBeTruthy();
    });
    then("AddEditStudent show password button will execute with out errors", () => {
      wrapper = mount(<AddStudent {...addStudentPropsMock} />);
      const showPasswordBtn: any = wrapper.find(`[data-test-id="show-password"]`).at(0)
      const handleClickShowPassword: any = showPasswordBtn.prop("onClick")
      handleClickShowPassword();
      expect(wrapper).toBeTruthy();
    });
    then("AddEditStudent show current password button will execute with out errors", () => {
      wrapper = mount(<AddStudent {...addStudentPropsMock} />);
      const showCurrentPassword: any = wrapper.find(`[data-test-id="show-current-password"]`).at(0)
      const handleClickShowCurrentPassword: any = showCurrentPassword.prop("onClick")
      handleClickShowCurrentPassword();

      expect(wrapper).toBeTruthy();
    });
    then("AddEditStudent show confirm password button will execute with out errors", () => {
      wrapper = mount(<AddStudent {...addStudentPropsMock} />);
      const showConfirmPassword: any = wrapper.find(`[data-test-id="show-confirm-password"]`).at(0)
      const handleClickShowConfirmPassword: any = showConfirmPassword.prop("onClick")
      handleClickShowConfirmPassword();
      expect(wrapper).toBeTruthy();
    });
    then("AddEditStudent cancel button will execute with out errors", () => {
      const cancelBtn: any = wrapper.find(`[data-test-id="cancel-btn"]`)
      const handleClick: any = cancelBtn.prop("handleClick")
      handleClick();

      expect(wrapper).toBeTruthy();
    });
    then("AddEditStudent handle password change", () => {
      jest.resetModules();
      wrapper = shallow(<AddStudent {...addEditStudentPropsMock2} />);
      const fieldPassword: any = wrapper.find(`[data-test-id="fieldPassword"]`)
      expect(wrapper).toBeTruthy();
      const handlePasswordChange: any = fieldPassword.prop("onChange")
      handlePasswordChange({ target: { name: "fieldPassword", value: "abc" } });
    });
  });
  test("FilterContextMenu component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("FilterContextMenu loading", () => {
      wrapper = shallow(<FilterContextMenu {...filterContextMenuPropsMock} />);
    });
    then("FilterContextMenu will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("FilterContextMenu functions are executed with out errors", () => {
      wrapper.find(`[data-test-id="open-subMenu"]`).at(0).simulate("click", { preventDefault: jest.fn() })
      wrapper.find(`[data-test-id="open-statusMenu"]`).at(0).simulate("click", { preventDefault: jest.fn() })
      const contentMenu: any = wrapper.find(`[data-test-id="action-subMenu"]`)
      const handleCloseContextMenu: any = contentMenu.prop("onClose")
      handleCloseContextMenu({ preventDefault: jest.fn() });
      expect(wrapper).toBeTruthy();
    });
  });
  test("DateSortList component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("DateSortList loading", () => {
      wrapper = shallow(<DateSortList {...dateSortContextMenuPropsMock} />);
    });
    then("DateSortList will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("DateSortList functions are executed with out errors", () => {
      wrapper.find(`[data-test-id="most-recent-option"]`).at(0).simulate("click", { preventDefault: jest.fn() })
      wrapper.find(`[data-test-id="week-option"]`).at(0).simulate("click", { preventDefault: jest.fn() })
      wrapper.find(`[data-test-id="month-option"]`).at(0).simulate("click", { preventDefault: jest.fn() })
      expect(wrapper).toBeTruthy();
    });
  });
  test("TeacherCustomListEllipses component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("TeacherCustomListEllipses loading", () => {
      wrapper = shallow(<TeacherCustomListEllipses {...teacherCustomListEllipsesPropsMock} />);
    });
    then("TeacherCustomListEllipses will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("TeacherCustomListEllipses functions are executed with out errors", () => {
      wrapper.find(`[data-testid="password-option"]`).at(0).simulate("click",{ preventDefault: jest.fn() })
      wrapper.find(`[data-testid="delete-profile-option"]`).at(0).simulate("click",{ preventDefault: jest.fn() })
      wrapper.find(`[data-testid="edit-profile-option"]`).at(0).simulate("click",{ preventDefault: jest.fn() })
      wrapper.find(`[data-test-id="view-classes-option"]`).at(0).simulate("click",{ preventDefault: jest.fn() })
      expect(wrapper).toBeTruthy();
    });
  });
  test("DeleteStudentModal component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("DeleteStudentModal loading", () => {
      wrapper = shallow(<DeleteStudentModal {...deleteModalPropsMock} />);
    });
    then("DeleteStudentModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("DeleteStudentModal functions are executed with out errors", () => {
     wrapper.find(`[data-testid="delete-profile-btn"]`).at(0).simulate("click")
      expect(wrapper).toBeTruthy();
    });
  });
  test("DeleteProfileSuccess component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("DeleteProfileSuccess loading", () => {
      wrapper = shallow(<DeleteProfileSuccess {...{handleCloseModal:jest.fn()}} />);
    });
    then("DeleteProfileSuccess will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("ViewStudentDetailModal component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("ViewStudentDetailModal loading", () => {
      wrapper = shallow(<ViewStudentDetailModal {...viewStudentDetailsModalPropsMock}/>);
    });
    then("ViewStudentDetailModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("ViewStudentDetailModal functions are executed with out errors", () => {
      const handleClose=wrapper.find(`[data-test-id="close-modal"]`)
      const handleCloseModal: any = handleClose.prop("handleClick")
      handleCloseModal({ preventDefault: jest.fn() });
       expect(wrapper).toBeTruthy();
     });
  });
  test("CreateStudentSuccess component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let wrapper2: ShallowWrapper;
    let wrapper3: ShallowWrapper
    given("CreateStudentSuccess loading", () => {
      wrapper = shallow(<CreateStudentSuccess {...createStudentSuccessPropsMock} />);
    });
    then("CreateStudentSuccess will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    when("Data storage limit is reached", () => {
      wrapper2 = shallow(<CreateStudentSuccess {...createStudentLimitErr} />);
    });
    then("It will show me the error in modal", () => {
      expect(wrapper2.find('.makeStyles-title-57').text()).toBe('Limit Exceeded!');
      expect(wrapper2.find('.makeStyles-subTitle-58').text()).toBe('Your 2GB storage limit has been reached. Please delete few files to refresh your limit.');
    });

    when("The changes are updated", () => {
      wrapper3 = shallow(<CreateStudentSuccess {...changesStudentSuccessPropsMock} />);
    });
    then("It will show me the succesfully changed message in modal", () => {
      expect(wrapper3.find('.makeStyles-title-57').text()).toBe('Changes saved successfully!');      
    });
  });
  test("AddStudent render when adding new student component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("AddStudent loading", () => {
      wrapper = shallow(<AddStudent {...addEditStudentPropsMock3}/>);
    });
    then("AddStudent will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("AddStudent createStudent functions will execute with out errors", () => {
      const fullNameInput: any = wrapper.find(`[data-test-id="fullname"]`)
      const onChange: any = fullNameInput.prop("onChange")
      onChange({ target: { name: "fullName", value: "John Doe" } });
      onChange({ target: { name: "password", value: "aaaa" } });
      
      const confirmPasswordInput: any = wrapper.find(`[data-test-id="password-confirmation"]`)
      const onChangeConfirmPassword: any = confirmPasswordInput.prop("onChange")
      onChangeConfirmPassword({ target: { name: "confirmPassword", value: "" } })
      onChangeConfirmPassword({ target: { name: "confirmPassword", value: "aaaa" } })
      
      const classInput: any = wrapper.find(`[data-test-id="class-input"]`)
      const onChangeClass: any = classInput.prop("onChange")
      onChangeClass("", [])
      onChangeClass("", [{ id: "1", name: "Maths" }])
      onChange({ target: { name: "fullName", value: "" } });
      const submitBtn: any = wrapper.find(`[data-test-id="save-add-btn"]`)
      const handleClick: any = submitBtn.prop("handleClick")
      handleClick({})
      
      expect(wrapper).toBeTruthy();
    });
  })
  test("DateSortList component when filter applied on Profile Status", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    given("DateSortList loading when filter applied on Profile Status", () => {
      wrapper = shallow(<DateSortList {...dateSortContextMenuPropsMock2} />);
    });
    then("DateSortList will load with out errors when filter applied on Profile Status", () => {
      expect(wrapper).toBeTruthy();
    });
    then("DateSortList functions are executed with out errors", () => {
      wrapper.find(`[data-test-id="incomplete-option"]`).at(0).simulate("click", { preventDefault: jest.fn() })
      wrapper.find(`[data-test-id="complete-option"]`).at(0).simulate("click", { preventDefault: jest.fn() })
      expect(wrapper).toBeTruthy();
    });
  });
})

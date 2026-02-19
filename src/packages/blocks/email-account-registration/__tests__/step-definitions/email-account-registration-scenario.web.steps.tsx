import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";

import React from "react";
import EmailAccountRegistration from "../../src/EmailAccountRegistration.web";
import BasicCardList from "../../../../components/src/BasicCardList.web";
import EmailAccountRegistrationController from "../../src/EmailAccountRegistrationController";
import { Message } from "../../../../framework/src/Message";
import MessageEnum, {
  getName
} from "../../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../../framework/src/RunEngine";
import BasicTable from "../../../../components/src/BasicTable.web";
import SchoolAdminUserGroups from "../../src/SchoolAdmin/SchoolAdminUserGroups.web";
import ViewDetailsModal from "../../src/Teacher/ViewDetailsModal.web";
import {  viewDetailsModalPropsModalusergroup } from "../../../ContentManagement/mocks/mocks";
const navigation = require("react-navigation");

const screenProps = {
  navigation: navigation,
  id: "EmailAccountRegistration"
};

const feature = loadFeature(
  "./__tests__/features/email-account-registration-scenario.web.feature"
);

defineFeature(feature, test => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });

  test("User navigates to User Groups", ({ given, then }) => {
    let userGroupWrapper: ShallowWrapper;
    given("User Groups load without any errors", () => {
      // userGroupWrapper = shallow(<EmailAccountRegistration {...screenProps} />);
      userGroupWrapper = shallow(<SchoolAdminUserGroups {...screenProps} />);
      expect(userGroupWrapper).toBeTruthy();
    });

    then("user can see breadcrumbs", () => {
      const breadCrumb = userGroupWrapper.find(
        '[data-test-id="breadcrumb-section"]'
      );
      expect(breadCrumb.exists()).toBe(true);
      expect(breadCrumb.prop("style")).toEqual({
        marginTop: "0px"
      });
      expect(
        userGroupWrapper.find('[data-test-id="breadcrumb-title"]').text()
      ).toBe("User Groups");
    });

    then("handles Breadcrumb onClick events", () => {
      const breadCrumb = userGroupWrapper.find(
        '[data-test-id="breadcrumb-section"]'
      );
      const userGroupsTitle = breadCrumb.find(
        '[data-test-id="breadcrumb-title"]'
      );
      const classesTitle = breadCrumb.find(
        '[data-test-id="breadcrumb-title2"]'
      );
      const studentListTitle = breadCrumb.find(
        '[data-test-id="breadcrumb-title3"]'
      );
      
       // Simulate clicks on the breadcrumb items
       
      userGroupsTitle.simulate("click");
      expect(userGroupWrapper.state("view")).toEqual("usergroupList"); // Simulate clicks on additional breadcrumb items if they exist
      if (classesTitle.length > 0) {
        classesTitle.simulate("click");
        expect(userGroupWrapper.state("view")).toEqual("classList");
      }
      if (studentListTitle.length > 0) {
        studentListTitle.simulate("click");
        expect(userGroupWrapper.state("view")).toEqual("studentList");
      }
    });
  });

  test("Usergroups List Component", ({ given, then }) => {
    let usergroupListWrapper: ShallowWrapper;
    let userGroupWrapper: ShallowWrapper;
    let classListWrapper: ShallowWrapper;
    // let instance: EmailAccountRegistration;
    let instance: SchoolAdminUserGroups;
    const userGroupsData = [
      {
        id: "1",
        type: "user_group",
        attributes: {
          account_id: 1,
          assignment_ids: [53],
          date_created: "20/10/2023",
          group_alias: "ezz9^DdMM4",
          last_updated: "20/10/2023",
          lessons_id: 40,
          no_of_student: 10,
          student_ids: [249],
          teacher_classes_id: 30,
          teacher_courses_id: 22,
          teacher_name: "John Doe",
          user_group_name: "User group 3"
        }
      }
    ];
    const columns: { label: string; key: any; subKey: any }[] = [
      {
        label: "User Group Name",
        key: "attributes",
        subKey: "user_group_name"
      },
      { label: "User Group Alias", key: "attributes", subKey: "group_alias" },
      { label: "Teacher", key: "attributes", subKey: "account_id" },
      {
        label: "Number of Students",
        key: "attributes",
        subKey: "no_of_student"
      },
      { label: "Date Created", key: "attributes", subKey: "date_created" }
    ];
    const action = <p>show details</p>;
    const classData = {
      attributes: {
        class_name: "Maths"
      }
    };
    let viewDetailsBtn: any;
    let classBox: any;
    const getClassesList = jest.fn();
    const getStudentList = jest.fn();
    const mockEvent = {
      target: {}
    };
    given("instance is created", () => {
      usergroupListWrapper = shallow(
        <BasicTable
          data={userGroupsData}
          pageNo={1}
          columns={columns}
          handleClick={getClassesList}
          action={action}
        />
      );
      // viewDetailsBtn = usergroupListWrapper.find(`[data-testid="actionBtn"]`);
      // userGroupWrapper = shallow(<EmailAccountRegistration {...screenProps} />);
      // instance = userGroupWrapper.instance() as EmailAccountRegistration;
      userGroupWrapper = shallow(<SchoolAdminUserGroups {...screenProps} />);
      instance = userGroupWrapper.instance() as SchoolAdminUserGroups;
      // instance.setState({dashboardLoading: false})
      instance.setState({ view: "usergroupList" });
    });

    then("should render without errors", () => {
      // expect(viewDetailsBtn).toHaveLength(userGroupsData.length);
      expect(
        userGroupWrapper.find('[data-test-id="breadcrumb-title"]').text()
      ).toBe("User Groups");
    });

    then('should not render BasicPagination when userGroupsData is empty', () => {
      const basicPagination = userGroupWrapper.find('[data-test-id="pagination"]');
  
      // Check if BasicPagination component does not exist
      expect(basicPagination.exists()).toBe(false);
    });

    then('should render BasicPagination when userGroupsData is not empty', () => { 
     userGroupWrapper.setState({ userGroupsData: userGroupsData });
     userGroupWrapper.setState({userGroupsLoading: false})
     const basicPagination = userGroupWrapper.find('[data-test-id="pagination"]');
      // Check if BasicPagination component exists
     expect(basicPagination.exists()).toBe(true);
   })
    
    then("onclick of show details will show classlist", () => {
      viewDetailsBtn = usergroupListWrapper
        .find(`[data-testid="actionBtn"]`)
        .at(0);
      viewDetailsBtn.simulate("click");
      instance.getClassesList(mockEvent, userGroupsData[0]);
      expect(getClassesList).toHaveBeenCalled();
      instance.setState({ view: "classList" });
    });
    then("classList should render", () => {
      classListWrapper = shallow(
        <BasicCardList data={classData} handleClick={getStudentList} />
      );
      expect(
        userGroupWrapper.find('[data-test-id="breadcrumb-title"]').text()
      ).toBe("User Groups");
      expect(
        userGroupWrapper.find('[data-test-id="breadcrumb-title2"]').text()
      ).toBe("User group 3");
    });

    then("onclick of a class will show studentList", () => {
      classBox = classListWrapper.find(`[data-testid="class-item"]`).at(0);
      classBox.simulate("click");
      instance.getStudentList(mockEvent, classData);
      expect(getStudentList).toHaveBeenCalled();
      instance.setState({ view: "studentList" });
    });
    then("studentList should render", () => {
      // studentListWrapper = shallow(<ClassDetails teacher={instance.state.selectedTeacher} getTeacherCalendar={getTeacherCalendar}/>);
      expect(
        userGroupWrapper.find('[data-test-id="breadcrumb-title"]').text()
      ).toBe("User Groups");
      expect(
        userGroupWrapper.find('[data-test-id="breadcrumb-title2"]').text()
      ).toBe("User group 3");
      // expect(userGroupWrapper.find('[data-test-id="breadcrumb-title3"]').text()).toBe(classList[0].attributes.class_name)
    });

    then('should not render BasicPagination when studentList is empty', () => {
      const basicPagination = userGroupWrapper.find('[data-test-id="pagination"]');
  
      // Check if BasicPagination component does not exist
      expect(basicPagination.exists()).toBe(false);
    });

    then('should render BasicPagination when studentList is not empty', () => { 
     userGroupWrapper.setState({ studentList: [{ id: 1, name: 'John' }, { id: 2, name: 'Alice' }] });
     userGroupWrapper.setState({studentListLoading: false})
     const basicPagination = userGroupWrapper.find('[data-test-id="pagination"]');
      // Check if BasicPagination component exists
     expect(basicPagination.exists()).toBe(true);
   })
  });

  test("UsergroupsListController", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let instance: EmailAccountRegistrationController;
    let message: Message;
    const mockResponseUserGroupsData = {
      data: [
        {
          id: "1",
          type: "user_group",
          attributes: {
            account_id: 1,
            assignment_ids: [53],
            date_created: "20/10/2023",
            group_alias: "ezz9^DdMM4",
            last_updated: "20/10/2023",
            lessons_id: 40,
            no_of_student: 10,
            student_ids: [249],
            teacher_classes_id: 30,
            teacher_courses_id: 22,
            teacher_name: "John Doe",
            user_group_name: "User group 3"
          }
        }
      ],
      meta: {
        current_page: 1,
        total_page: 1,
        next_page: null,
        privacy_page: null,
        per_page_count: "10"
      }
    };

    const mockResponseClassListData = {
      data: [
        {
          id: "1",
          type: "teacher_class",
          attributes: {
            class_name: "Maths",
            class_id: null,
            created_at: "2023-10-06",
            updated_at: "2023-10-06",
            attachment: "https://example.com/image_maths.svg",
            full_name: null,
            teacher_id: 222
          }
        }
      ]
    };

    const mockResponseStudentListData = {
      data: [
        {
          id: "1",
          type: "account",
          attributes: {
            email: "john123@yopmail.com",
            full_name: "john",
            activated: true,
            gender: "male",
            date_of_birth: "1999-03-07",
            institution: null,
            summary: null,
            school_admin: 218,
            grade_id: "A",
            course: "B.tech",
            teacher_id: 223,
            full_phone_number: "919897969594",
            first_name: null,
            last_name: null,
            country_code: "91",
            profile_status: "complete",
            role: "Student",
            password: "Password@123",
            phone_number: "9897969594",
            image: null,
            date_created: "23/10/2023",
            student_count: 31,
            teacher_count: 5,
            updated_at: "2023-10-23"
          }
        }
      ],
      meta: {
        current_page: 1,
        total_page: 1,
        next_page: null,
        privacy_page: null,
        per_page_count: "10"
      }
    };

    const userGroupsData = [
      {
        id: "1",
        type: "user_group",
        attributes: {
          account_id: 1,
          assignment_ids: [53],
          date_created: "20/10/2023",
          group_alias: "ezz9^DdMM4",
          last_updated: "20/10/2023",
          lessons_id: 40,
          no_of_student: 10,
          student_ids: [249],
          teacher_classes_id: 30,
          teacher_courses_id: 22,
          teacher_name: "John Doe",
          user_group_name: "User group 3"
        }
      }
    ];

    const classData = {
      attributes: {
        class_name: "Maths"
      }
    };

    const mockEvent = {
      target: {}
    };
    given("UsergroupsListController is loaded", () => {
      wrapper = shallow(<EmailAccountRegistration {...screenProps} />);
      instance = wrapper.instance() as EmailAccountRegistrationController;
    });
    then("API call is successful", () => {
      window.localStorage.setItem("authToken", "token");
      instance.componentDidMount();

      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        mockResponseUserGroupsData
      );

      instance.getUserGroupsApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      expect(wrapper.state("userGroupsData")).toEqual(
        mockResponseUserGroupsData.data
      );
      expect(wrapper.state("pageLimit")).toEqual(
        mockResponseUserGroupsData.meta.total_page
      );
      expect(wrapper.state("userGroupsLoading")).toEqual(false);
    });
    then("API call is unsuccessful", () => {
      instance.parseApiCatchErrorResponse = jest.fn();
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        undefined
      );

      instance.getUserGroupsApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      expect(wrapper.state("userGroupsData")).toEqual([]);
      expect(wrapper.state("userGroupsLoading")).toEqual(false);
    });
    then("API call is showstudent", () => {
      instance.parseApiCatchErrorResponse = jest.fn();
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        undefined
      );

      instance.getStudentApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      
      
    });
    then("API call is ClassListApi", () => {
      instance.parseApiCatchErrorResponse = jest.fn();
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        undefined
      );

      instance.getClassesListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      
      
    });
    then("API call is studentlistapi", () => {
      instance.parseApiCatchErrorResponse = jest.fn();
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        undefined
      );

      instance.getStudentListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      
      
    });

    then("page change is successful", () => {
      const pageNo = 1;
      instance.handlePageChange({}, pageNo);
      instance.setState({role:"SchoolAdmin",view:"usergroupList"})
      instance.handlePageChange({}, pageNo);
      instance.handelCloseView()
      instance.handleCancelfunction()
      expect(wrapper.state("pageNo")).toEqual(pageNo);
      instance.getUserGroups();
      instance.handleAccountRegistrationSuccess()
      instance.handleValidationResponse("s")
      instance.viewStudent("123")
      

    });

    then("redirect to classlist", () => {
      instance.getClassesList(mockEvent, userGroupsData[0]);
      expect(wrapper.state("view")).toEqual("classList");
      instance.getClassesListData();
    });

    then("classlist API call is successful", () => {
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        mockResponseClassListData
      );

      instance.getClassesListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      expect(wrapper.state("classData")).toEqual(
        mockResponseClassListData.data
      );
    });

    then("classList API call is unsuccessful", () => {
      instance.parseApiCatchErrorResponse = jest.fn();
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        undefined
      );

      instance.getClassesListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      expect(wrapper.state("classData")).toEqual(null);
    });

    then("redirect to studentlist", () => {
      instance.getStudentList(mockEvent, classData);
      expect(wrapper.state("view")).toEqual("studentList");
      expect(wrapper.state("pageNo")).toEqual(1);
      instance.getStudentListData();
    });

    then("studentlist API call is successful", () => {
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        mockResponseStudentListData
      );

      instance.getStudentListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      expect(wrapper.state("studentList")).toEqual(
        mockResponseStudentListData.data
      );
      expect(wrapper.state("pageLimit")).toEqual(
        mockResponseStudentListData.meta.total_page
      );
      expect(wrapper.state("studentListLoading")).toEqual(false);
    });

    then("studentlist API call is unsuccessful", () => {
      instance.parseApiCatchErrorResponse = jest.fn();
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        undefined
      );

      instance.getStudentListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      expect(wrapper.state("studentList")).toEqual([]);
      expect(wrapper.state("studentListLoading")).toEqual(false);
    });

    then("page change is successful", () => {
      const pageNo = 1;
      instance.handlePageChange({}, pageNo);
      expect(wrapper.state("pageNo")).toEqual(pageNo);
      instance.getStudentListData();
      instance.filterStudents('input');
      instance.createUserGroup()
      instance.hideStudentModal()
      //instance.handleCopyLink()
      // const mockInputElement = document.createElement('input');
      // mockInputElement.id = 'linkInput';
      // mockInputElement.value = 'http://example.com';
      // document.body.appendChild(mockInputElement);
    
      // // Mock the select method on the input element
      // mockInputElement.select = jest.fn();
      
  
    });
  });
  test("ViewDetailsModal component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("ViewDetailsModal loading", () => {
      wrapper = shallow(<ViewDetailsModal {...viewDetailsModalPropsModalusergroup} />);
    });
    then("ViewDetailsModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
});

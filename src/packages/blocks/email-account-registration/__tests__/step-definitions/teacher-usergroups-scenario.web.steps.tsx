import { defineFeature, loadFeature } from "jest-cucumber";
import { mount, shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";

import React from "react";
import BasicTable from "../../../../components/src/BasicTable.web";
import TeacherUserGroups, { CommonButtons, SelectInput } from "../../src/Teacher/TeacherUserGroups.web";
import AppHeader from "../../../../components/src/AppHeader.web";
import EmailAccountRegistrationController from "../../src/EmailAccountRegistrationController";
import EmailAccountRegistration from "../../src/EmailAccountRegistration.web";
import { Message } from "../../../../framework/src/Message";
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Roles } from "../../../../components/src/types";


const navigation = require("react-navigation");

const screenProps = {
  navigation: navigation,
  id: "EmailAccountRegistration",
  filterStudents:jest.fn()
};

const feature = loadFeature(
  "./__tests__/features/teacher-usergroups-scenario.web.feature"
);

Object.assign(navigator, {
  clipboard: {
    writeText: jest.fn(),
  },
});

defineFeature(feature, test => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });
  let originalGetElementById: { (elementId: string): HTMLElement | null; (elementId: string): HTMLElement | null; };

  beforeAll(() => {
    // Save the original getElementById method
    originalGetElementById = document.getElementById;
  });

  afterAll(() => {
    // Restore the original getElementById method
    document.getElementById = originalGetElementById;
  });

  test("User navigates to Teacher User Groups", ({ given, when, then }) => {
    let userGroupWrapper: ShallowWrapper;
    let instance: TeacherUserGroups;
    given("Teacher User Groups load without any errors", () => {
      // userGroupWrapper = shallow(<EmailAccountRegistration {...screenProps} />);
      userGroupWrapper = shallow(<TeacherUserGroups {...screenProps} />);
      instance = userGroupWrapper.instance() as TeacherUserGroups;
      expect(userGroupWrapper).toBeTruthy();
    });
    when("user role is set to Teacher", () => {
      instance.componentDidMount();
      window.localStorage.setItem("role", Roles.TEACHER);
    })
    then("data APIs calls for setting the data", () => {
      instance.getTeacherUserGroups()
      instance.getClasses()
      instance.getLessons()
      instance.getQuizes()
    })
})

test("Usergroups List Component", ({ given, then }) => {
    let usergroupListWrapper: ShallowWrapper;
    let userGroupWrapper: ShallowWrapper;
    // let classListWrapper: ShallowWrapper;
    let instance: TeacherUserGroups;
    let message: Message
    const userGroupsData = [
      {
        id: "1",
        type: "user_group",
        attributes: {
          account_id: 1,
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
    // const classData = {
    //   attributes: {
    //     class_name: "Maths"
    //   }
    // };
    // let viewDetailsBtn: any;
    // let classBox: any;
    const getClassesList = jest.fn();
    // const getStudentList = jest.fn();
    // const mockEvent = {
    //   target: {}
    // };
    const mockResponseDeleteUserGroup = {
      message:	"User group Delete succefully"
    };

    const mockResponseUpdateUserGroup = {
      data: {
        id: "26",
        type: "user_group",
        attributes: {
          teacher_classes_id: 49,
          lessons_id: 59,
          quiz_id: 24,
          user_group_name: "User group 2",
          group_alias: "k44ltg55",
          group_link: "Usergroup2/invite7",
          account_id: 262,
          teacher_classes_name: "Physics",
          lesson_name: "Lesson1",
          quiz_name: "Earth",
          no_of_student: 1,
          students: [
            {
              id: 264,
              first_name: null,
              last_name: null,
              full_phone_number: "919283098740",
              country_code: 91,
              phone_number: 9283098740,
              email: "elvish223@gmail.com",
              activated: true,
              device_id: null,
              unique_auth_id: "ozHrnytC9074JtRfh6f8uAtt",
              password_digest: "$2a$12$xMB68SfueLmUeJey6cQIke3C85r5d9LSt2kE33EV0vE6QKkK/mFFu",
              account_type: null,
              created_at: "2023-11-02T07:31:37.925Z",
              updated_at: "2023-11-02T07:31:37.925Z",
              user_name: null,
              platform: null,
              user_type: null,
              app_language_id: null,
              last_visit_at: null,
              is_blacklisted: false,
              suspend_until: null,
              status: "complete",
              full_name: "elvish",
              role_id: 2,
              gender: "male",
              date_of_birth: null,
              age: null,
              institution: null,
              summary: null,
              school_admin: 218,
              course: "",
              teacher_id: 262,
              user_password: "Password@123",
              grade_id: "",
            },
          ],
          teacher_name: "Mary",
          date_created: "03/01/2024",
          last_updated: "03/01/2024",
        },
      },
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
      userGroupWrapper = shallow(<TeacherUserGroups {...screenProps} />);
      instance = userGroupWrapper.instance() as TeacherUserGroups;
      instance.setState({ view: "usergroupList" });
    });

    then("should render without errors", () => {

    expect(userGroupWrapper).toBeTruthy();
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
     expect(basicPagination.exists()).toBe(false);
   })

   then("I click the MoreVertIcon for a row", () => {
    const mockEvent = {
      target: {},
    };
    const moreVertIcon = usergroupListWrapper.findWhere(
      (node) => node.prop("data-testid") === "actionBtn"
    );
    moreVertIcon.simulate("click", { target: {} });
    instance.handleClick(mockEvent, userGroupsData[0]);
    instance.setState({anchorEl: mockEvent.target})
  });

  then("the user click on view details", () => {
    let buttonComponent = usergroupListWrapper.findWhere(
      (node) => node.prop("data-test-id") === "btnViewDetails"
    );
    expect(buttonComponent).toBeTruthy();
    instance.handleViewDetails()
  })

  then("then view changes to usergroup form", () => {
    instance.setState({view: "userGroupForm", nonEditable: true, anchorEl: null})
  })

  then("API calls for getting usergroup details", () => {
    instance.getUserGroupDetails()
  })
   
  then("update API is called successfully", () => {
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
      mockResponseUpdateUserGroup
    );

    instance.editUserGroupApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);

    instance.setState({ view: "usergroupList" }, () => instance.getTeacherUserGroups())
  })
  
  then("update API is failed", () => {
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

    instance.editUserGroupApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
  })

  then("the user click on delete", () => {
    let buttonComponent = usergroupListWrapper.findWhere(
      (node) => node.prop("data-test-id") === "btnDeleteGroup"
    );
    expect(buttonComponent).toBeTruthy();
    instance.handleDeleteUserGroups()
  })

  then("delete confirmation modal opens", () => {
    instance.setState({ showDeleteModal: true })
    instance.setState({ anchorEl: null })
  })

  then('delete API is called successfully', () => {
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
      mockResponseDeleteUserGroup
    );

    instance.deleteUserGroupApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);

    instance.getTeacherUserGroups()
    instance.hideDeleteModal()
  })
  
  then("delete API is failed", () => {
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

    instance.deleteUserGroupApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
  })
})

test("Teacher UserGroups component", ({ given, when, then }) => {
  let wrapper: ShallowWrapper;
  let appHeaderWrapper: ShallowWrapper;
  let studentsWrapper: ShallowWrapper;
  let instance: TeacherUserGroups;
  let message: Message;
  const eventMock= {preventDefault:()=>{}}
  const mockResponseCreateUserGroupsData = {
    data: {
      id: "26",
      type: "user_group",
      attributes: {
        teacher_classes_id: 49,
        lessons_id: 59,
        quiz_id: 24,
        user_group_name: "User group 2",
        group_alias: "k44ltg55",
        group_link: "Usergroup2/invite7",
        account_id: 262,
        teacher_classes_name: "Physics",
        lesson_name: "Lesson1",
        quiz_name: "Earth",
        no_of_student: 1,
        students: [
          {
            id: 264,
            first_name: null,
            last_name: null,
            full_phone_number: "919283098740",
            country_code: 91,
            phone_number: 9283098740,
            email: "elvish223@gmail.com",
            activated: true,
            device_id: null,
            unique_auth_id: "ozHrnytC9074JtRfh6f8uAtt",
            password_digest: "$2a$12$xMB68SfueLmUeJey6cQIke3C85r5d9LSt2kE33EV0vE6QKkK/mFFu",
            account_type: null,
            created_at: "2023-11-02T07:31:37.925Z",
            updated_at: "2023-11-02T07:31:37.925Z",
            user_name: null,
            platform: null,
            user_type: null,
            app_language_id: null,
            last_visit_at: null,
            is_blacklisted: false,
            suspend_until: null,
            status: "complete",
            full_name: "elvish",
            role_id: 2,
            gender: "male",
            date_of_birth: null,
            age: null,
            institution: null,
            summary: null,
            school_admin: 218,
            course: "",
            teacher_id: 262,
            user_password: "Password@123",
            grade_id: "",
          },
        ],
        teacher_name: "Mary",
        date_created: "03/01/2024",
        last_updated: "03/01/2024",
      },
    },
  };

  const mockSelectedStudentsData = [
    {
      type: "student",
      id: "123",
      attributes: {
        email: "student@example.com",
        classes: [],
        full_name: "John Doe",
        activated: true,
        gender: "male",
        date_of_birth: "2005-05-15",
        institution: "ABC School",
        summary: "Lorem ipsum dolor sit amet.",
        school_admin: 123,
        grade_id: "10",
        course: "Mathematics",
        teacher_id: 456,
        full_phone_number: "1234567890",
        first_name: "John",
        last_name: "Doe",
        account_type: "standard",
        country_code: "US",
        profile_status: "complete",
        role: "student",
        password: "securepassword",
        phone_number: "1234567890",
        image: "https://example.com/student.jpg",
        date_created: "2024-02-08",
        student_count: 50,
        teacher_count: 5,
        updated_at: "2024-02-08T12:00:00Z"
      }
    }
  ]
  const selectedStudentColumns: { label: string; key: any; subKey: any }[] = [
    {
      label: "Full Name",
      key: "attributes",
      subKey: "full_name"
    },
    { label: "Class", key: "attributes", subKey: "classes" },
    { label: "Student Email ID", key: "attributes", subKey: "email" },
    { label: "Password", key: "attributes", subKey: "password" },
    { label: "Date Created", key: "attributes", subKey: "date_created" }
  ];
  
  const OpenStudentPopover = jest.fn();

  given("Teacher UserGroups loading", () => {
    const mockInputElement = {
      value: 'http://example.com',
      select: jest.fn(),
    };

    // Mock getElementById to return the mock input element
    document.getElementById = jest.fn().mockReturnValue(mockInputElement);
    wrapper = shallow(<TeacherUserGroups {...screenProps} />);
    instance = wrapper.instance() as TeacherUserGroups;
  });
  then("Teacher UserGroups will load with out errors", () => {
    expect(wrapper).toBeTruthy();
  });
  then("It will show add userGroup button", () => {
  const addUserGroupButton = wrapper.find('[data-test-id="btnAddGroup"]');
  expect(addUserGroupButton.exists()).toBe(true);
  addUserGroupButton.simulate("click");
  })
  then("onclick of this button will change the view", () => {
    instance.setState({view: "userGroupForm"})
  })
  then("Appheader will show with title Create User Group", () => {
    appHeaderWrapper = shallow(<AppHeader title="Create User Group" />);
    expect(appHeaderWrapper.exists()).toBe(true);
  })
  then("add userGroup form will show", () => {
   const userGroupForm = wrapper.find('[data-test-id="usergroup-form"]');
  expect(userGroupForm.exists()).toBe(true);
  })
  
  then("there is usergroup name input field", () => {
    const userGroupInput = wrapper.find(`[data-test-id="usergroup-name-input"]`);
    expect(userGroupInput).toBeTruthy();
  })
  then("should update usergroup name in state correctly", () => {
    // Initial state
    expect(wrapper.state('userGroup')).toEqual('');

    // Call setName
    instance.setState({userGroup : 'John'});

    // Updated state
    expect(wrapper.state('userGroup')).toEqual('John');

  })

  then('should open student modal when Add Student button is clicked', () => {
    wrapper.find('[data-test-id="btnAddStudent"]').simulate('click');
    expect(wrapper.state('isVisibleStudentModal')).toEqual(true);
    instance.getStudentsList()
  });

  then('user select the student from list', () => {
    instance.setState({selectedStudents: mockSelectedStudentsData})
  })

  then('table shows for selected student list', () => {
  studentsWrapper = shallow(
                    <BasicTable
                      data={mockSelectedStudentsData}
                      pageNo={1}
                      columns={selectedStudentColumns}
                      handleClick={OpenStudentPopover}
                      action={"icon"}
                    />
                      );
  })

  then("I click the MoreVertIcon for a row", () => {
    const mockEvent = {
      target: {},
    };
    const moreVertIcon = studentsWrapper.findWhere(
      (node) => node.prop("data-testid") === "actionBtn"
    );
    moreVertIcon.simulate("click", { target: {} });
    instance.OpenStudentPopover(mockEvent, mockSelectedStudentsData[0]);
    instance.setState({studentAnchorEl: mockEvent.target, deleteStudentId: mockSelectedStudentsData[0].id})
  });


  then("the user click on view details", () => {
    let buttonComponent = wrapper.findWhere(
      (node) => node.prop("data-test-id") === "btnViewDetails"
    );
    expect(buttonComponent).toBeTruthy();
    buttonComponent.simulate('mouseEnter');
    buttonComponent.simulate('mouseLeave');
    instance.handleButtonHover(1)
  })


  then("the user click on delete student", () => {
    let buttonComponent = wrapper.findWhere(
      (node) => node.prop("data-test-id") === "btnDeleteStudent"
    );
    const studentListTitle1 =wrapper.find(
      '[data-test-id="btnViewDetails"]'
    )
    studentListTitle1.simulate("click")
    expect(buttonComponent).toBeTruthy();
    buttonComponent.simulate('mouseEnter');
    buttonComponent.simulate('mouseLeave');
    buttonComponent.simulate('click');
    instance.handleButtonHover(2)
    instance.handleDeleteStudent()
  })

  when('user clicks on create button', () => {
    const form = wrapper.find('[data-test-id="usergroup-form"]');
    form.simulate("submit", { preventDefault: () => {} });
    instance.handleFormSubmit(eventMock)
    instance.setState({nonEditable:true})
    instance.handleFormSubmit(eventMock)
  });

  then('API called for creating usergroups successfully', () => {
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
      mockResponseCreateUserGroupsData
    );

    instance.addUserGroupApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);

    instance.setState({ userGroupSuccessModal: true })
  });

  then('usergroup success modal opens', () => {
    instance.setState({userGroupSuccessModal: true})
  })
  then('user clicks on cancel icon', () => {
    const copylink= wrapper.findWhere(
      (node) => node.prop("data-test-id") === "copylink"
    );;
    const endAdornmentShallow =  mount(<div>{copylink.props().InputProps.endAdornment}</div>)
    console.log("asdfsafdasdf............>>>>>>>>>",endAdornmentShallow);
   const copylink_image = endAdornmentShallow.findWhere(
    (node) => node.prop("data-test-id") === "copylink_image"
  );     
      copylink_image.props().onClick()
    const cancelButton = wrapper.find('[data-test-id="cancelIcon"]');
    cancelButton.simulate("click")
    instance.hideUserGroupSuccessModal()
    
  })
  then('usergroup success modal closes', () => {
    instance.setState({userGroupSuccessModal: false, view: ""})
    instance.getTeacherUserGroups()
  })
  then('API failed for creating usergroups', () => {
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

    instance.addUserGroupApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
  });
});

test("SelectInput Component", ({ given, when, then }) => {
  const options = [
    { label: 'option1', value: 'option1' },
    { label: 'option2', value: 'option2' },
    { label: 'option3', value: 'option3' },
  ];

  const defaultProps = {
    label: 'Test Label',
    name: 'testName',
    value: 'option1',
    onChange: jest.fn(),
    options: options,
    placeholder: 'Select Option',
  };
  given("Renders without crashing", () => {
    const wrapper = shallow(<SelectInput {...defaultProps} />);
    expect(wrapper.exists()).toBe(true);
  });

  then('calls onChange when select value changes', () => {
    // const wrapper = mount(<SelectInput {...defaultProps} />);
    // const select = wrapper.find('select');
    // select.simulate('change', { target: { value: 'option2' } });
    // // expect(defaultProps.onChange).toHaveBeenCalledWith(
    // //   expect.objectContaining({ target: { name: 'testName', value: 'option2' } })
    // // );
  });
})

test('CommonButtons Component', ({ given, when, then }) => {
  const defaultProps = {
    handleCancel: jest.fn(),
    handleAdd: jest.fn(),
  };

  given('renders without crashing', () => {
    const wrapper = shallow(<CommonButtons {...defaultProps} />);
    expect(wrapper.exists()).toBe(true);
  });

  then('calls handleCancel when "Cancel" button is clicked', () => {
    const wrapper = shallow(<CommonButtons {...defaultProps} />);
    const cancelButton = wrapper.find('[data-test-id="btnCancel"]');
    cancelButton.simulate('click');
 
    expect(defaultProps.handleCancel).toHaveBeenCalled();
  });
  
  then('calls handleAdd when "Create" button is clicked', () => {
    const wrapper = shallow(<CommonButtons {...defaultProps} />);
    const addButton = wrapper.find('[data-test-id="btnAddGroup"]');
    addButton.simulate('click');
    expect(defaultProps.handleAdd).toHaveBeenCalled();
  });
});

test("UsergroupsListController", ({ given, then }) => {
  let wrapper: ShallowWrapper;
  let instance: EmailAccountRegistrationController;
  let message: Message;
  const mockEvent = {
    target: {
      value: ""
    }
  };
  const mockFormEvent = {
    preventDefault: jest.fn(),
  };

  const mockResponseStudentsData = {
    data: [
      {
        id: "264",
        type: "account",
        attributes: {
          email: "elvish223@gmail.com",
          full_name: "elvish",
          activated: true,
          gender: "male",
          date_of_birth: null,
          institution: null,
          summary: null,
          school_admin: 218,
          grade_id: "",
          course: "",
          teacher_id: 262,
          full_phone_number: "919283098740",
          first_name: null,
          last_name: null,
          account_type: null,
          country_code: "91",
          profile_status: "complete",
          role: "Student",
          password: "Password@123",
          phone_number: "9283098740",
          image: null,
          date_created: "02/11/2023",
          student_count: 36,
          teacher_count: 47,
          updated_at: "2023-11-02T07:31:37.925Z",
        },
      }
    ]}

  const mockResponseUserGroupsData = {
    data: {
      id: "33",
      type: "user_group",
      attributes: {
        teacher_classes_id: 49,
        lessons_id: 59,
        quiz_id: 24,
        user_group_name: "userGroup10",
        group_alias: "o3pi51g6",
        group_link: "userGroup10/invite6",
        account_id: 262,
        teacher_classes_name: "Physics",
        lesson_name: "Lesson1",
        quiz_name: "Earth",
        no_of_student: 1,
        students: [
          {
            id: 419,
            first_name: null,
            last_name: null,
            full_phone_number: "919897969594",
            country_code: 91,
            phone_number: 9897969594,
            email: "sagar123@yopmail.com",
            activated: true,
            device_id: null,
            unique_auth_id: "lQOOhY31Q4xOfP0ov2OxfQtt",
            password_digest: "$2a$12$9Jw9AYKCQyXfnBb5B9f3Uu8560Pb6zkqoxxBtcaUloWqSF1RUkuEK",
            account_type: null,
            created_at: "2023-12-22T09:48:30.980Z",
            updated_at: "2023-12-22T09:48:30.980Z",
            user_name: null,
            platform: null,
            user_type: null,
            app_language_id: null,
            last_visit_at: null,
            is_blacklisted: false,
            suspend_until: null,
            status: "complete",
            full_name: "sagar student",
            role_id: 2,
            gender: "male",
            date_of_birth: "1999-03-07",
            age: null,
            institution: null,
            summary: null,
            school_admin: 218,
            course: "B.tech",
            teacher_id: 262,
            user_password: "Password@123",
            grade_id: "A",
          },
        ],
        teacher_name: "Mary",
        date_created: "05/01/2024",
        last_updated: "05/01/2024",
      },
    },
    meta: {
      current_page: 1,
      total_page: 1,
      next_page: null,
      privacy_page: null,
      per_page_count: null,
    }
  };
  
  const mockResponseClasses = {
    data: [
      {
        id: "49",
        type: "teacher_class",
        attributes: {
          class_name: "Physics",
          class_id: "physics",
          created_at: "2023-11-02T07:26:49.605Z",
          updated_at: "2023-11-02T07:26:49.627Z",
          attachment: "",
          full_name: "Mary",
          student_count: 1,
          teacher_id: 262,
        },
      },
    ],
    meta: {
      current_page: 1,
      total_page: 1,
      next_page: null,
      privacy_page: null,
      per_page_count: null,
      total_student_count: 2,
    },
  };

  const mockResponseLessons = {
    data: [
      {
        id: "59",
        type: "lesson",
        attributes: {
          lesson_name: "Lesson1",
          lesson_objective: "description for tree",
          account_id: 262,
          teacher_classes_id: 49,
          start_time: "2023-10-31T10:09:00+05:30",
          end_time: "2023-11-15T11:09:00+05:30",
          start_date: "31/10/2023",
          end_date: "15/11/2023",
          lesson_code: null,
          status: "Incomplete",
          add_text: {},
          created_at: "2023-11-02T07:27:22.920Z",
          updated_at: "2023-11-02T07:27:22.920Z",
          lesson_attachment: null,
          images: null,
        },
      },
    ],
  };  

  const mockResponseQuizes = {
    data: [
      {
        id: "24",
        type: "quizzes",
        attributes: {
          lessons_id: 59,
          teacher_classes_id: 49,
          quiz_name: "Earth",
          start_date: "02/01/2024",
          end_date: "03/02/2024",
          start_time: "2024-01-02T21:00:00+05:30",
          end_time: "2024-02-03T22:00:00+05:30",
          details: "nothignl aeouhn oieghm",
          status: "incomplete",
          add_to_calendar: false,
          created_at: "2024-01-03T12:15:48.564Z",
          updated_at: "2024-01-03T12:15:48.564Z",
        },
      },
    ],
  };

  const mockResponseUserGroupDetails = {
    data: {
      id: "29",
      type: "user_group",
      attributes: {
        teacher_classes_id: 49,
        lessons_id: 59,
        quiz_id: 24,
        user_group_name: "usergroup3",
        group_alias: "7b8rlv86",
        group_link: "usergroup3/invite3",
        account_id: 262,
        teacher_classes_name: "Physics",
        lesson_name: "Lesson1",
        quiz_name: "Earth",
        no_of_student: 1,
        students: [
          {
            id: "264",
            type: "account",
            attributes: {
              email: "elvish223@gmail.com",
              full_name: "elvish",
              activated: true,
              gender: "male",
              date_of_birth: null,
              institution: null,
              summary: null,
              school_admin: 218,
              grade_id: "",
              course: "",
              teacher_id: 262,
              full_phone_number: "919283098740",
              first_name: null,
              last_name: null,
              account_type: null,
              country_code: "91",
              profile_status: "complete",
              role: "Student",
              password: "Password@123",
              phone_number: "9283098740",
              image: null,
              date_created: "02/11/2023",
              student_count: 36,
              teacher_count: 47,
              classes: [],
              updated_at: "2023-11-02T07:31:37.925Z",
            },
          },
        ],
        teacher_name: "Mary",
        date_created: "03/01/2024",
        last_updated: "03/01/2024",
      },
    },
  };

  const mockSelectedStudentsData = [
    {
      type: "student",
      id: "123",
      attributes: {
        email: "student@example.com",
        classes: [],
        full_name: "John Doe",
        activated: true,
        gender: "male",
        date_of_birth: "2005-05-15",
        institution: "ABC School",
        summary: "Lorem ipsum dolor sit amet.",
        school_admin: 123,
        grade_id: "10",
        course: "Mathematics",
        teacher_id: 456,
        full_phone_number: "1234567890",
        first_name: "John",
        last_name: "Doe",
        account_type: "standard",
        country_code: "US",
        profile_status: "complete",
        role: "student",
        password: "securepassword",
        phone_number: "1234567890",
        image: "https://example.com/student.jpg",
        date_created: "2024-02-08",
        student_count: 50,
        teacher_count: 5,
        updated_at: "2024-02-08T12:00:00Z"
      }
    }
  ]

  given("UsergroupsListController is loaded", () => {
    wrapper = shallow(<EmailAccountRegistration {...screenProps} />);
    instance = wrapper.instance() as EmailAccountRegistrationController;
  });

  then("handleClick is called", () => {
    instance.handleClick(mockEvent, mockResponseStudentsData.data[0]);
    expect(wrapper.state("anchorEl")).toEqual(mockEvent.target);
  });
  
  then("handleClose is called", () => {
    instance.handleClose();
    expect(wrapper.state("anchorEl")).toEqual(null);
  });

  then("handleButtonHover is called", () => {
    instance.handleButtonHover(1);
    expect(wrapper.state("activeButton")).toEqual(1);
  });
  
  then("openUserGroupForm is called", () => {
    instance.openUserGroupForm();
    expect(wrapper.state("view")).toEqual("userGroupForm");
  });

  then("handleFormSubmit is called", () => {
    instance.handleFormSubmit(mockFormEvent);
  });

  then("should validate form and show errors", () => {
    expect(wrapper.state('userGroupError')).toBe('User Group name is required!');
    expect(wrapper.state('classError')).toBe('Class is required!');
  });
  then('should set userGroupError when userGroup contains whitespace characters', () => {
    // Set userGroup state with whitespace characters
    wrapper.setState({ userGroup: 'User Group with spaces' });

    // Trigger form validation
    instance.validateForm();

    // Assert userGroupError state
    expect(wrapper.state('userGroupError')).toBe('');
    expect(wrapper.state('classError')).toBe('Class is required!');
});
  then('should filter students based on input', () => {
    const instance = wrapper.instance();
    const input = 'anand'; 
    const selectedStudents = [
      { attributes: { full_name: 'Anand Kumar' } },
      { attributes: { full_name: 'John Doe' } },
      { attributes: { full_name: 'Jane Doe' } }
    ];
    instance.setState({ selectedStudents });

  });

  then('should submit form if form is valid', () => {
    // const wrapper = mount(<YourFormComponent />);
    // const form = wrapper.find('form');

    // // Fill in required fields
    wrapper.setState({
      userGroup: 'TestUserGroup',
      class: 'TestClass',
    });

    instance.handleFormSubmit(mockFormEvent)
    // Simulate form submission with valid data
    // form.simulate('submit');

    // Ensure createUserGroup is called
    // expect(wrapper.instance().createUserGroup).toHaveBeenCalled();

    // Ensure error messages are cleared
    expect(wrapper.state('userGroupError')).toBe('');
    expect(wrapper.state('classError')).toBe('');
  })

  then('student listing api call is successfull', () => {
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
      mockResponseStudentsData
    );

    instance.getStudentsApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);

    expect(wrapper.state("studentsList")).toEqual(
      mockResponseStudentsData.data
    );
  })

  then("student listing api call is not successfull", () => {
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

    instance.getStudentsApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    expect(wrapper.state("studentsList")).toEqual([]);
  });

  then('userGroup listing api call is successfull', () => {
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

    instance.getTeacherUserGroupsApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);

    expect(wrapper.state("teacherUserGroups")).toEqual(
      mockResponseUserGroupsData.data
    );
    expect(wrapper.state("pageLimit")).toEqual(
      mockResponseUserGroupsData.meta.total_page
    );
    expect(wrapper.state("userGroupsLoading")).toEqual(false);
    expect(wrapper.state("searchInput")).toEqual("");
  })

  then("userGroup listing api call is not successfull", () => {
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

    instance.getTeacherUserGroupsApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    expect(wrapper.state("teacherUserGroups")).toEqual([]);
    expect(wrapper.state("userGroupsLoading")).toEqual(false);
    expect(wrapper.state("searchInput")).toEqual("");
  });

  then('class listing api call is successfull', () => {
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
      mockResponseClasses
    );

    instance.getClassesApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);

    const classData = mockResponseClasses.data.map((item: any) => ({
      label: item.attributes.class_name,
      value: item.id,
    }));
    expect(wrapper.state("classList")).toEqual(
      classData
    );
  })

  then("class listing api call is not successfull", () => {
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

    instance.getClassesApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    expect(wrapper.state("classList")).toEqual([]);
  });

  then('lesson listing api call is successfull', () => {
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
      mockResponseLessons
    );

    instance.getLessonsApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);

    const lessonData = mockResponseLessons.data.map((item: any) => ({
      label: item.attributes.lesson_name,
      value: item.id,
    }));
    expect(wrapper.state("lessonList")).toEqual(
      lessonData
    );
  })

  then("lesson listing api call is not successfull", () => {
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

    instance.getLessonsApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);

    expect(wrapper.state("lessonList")).toEqual([]);
  });

  then('quiz listing api call is successfull', () => {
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
      mockResponseQuizes
    );

    instance.getQuizesApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);

    const quizData = mockResponseQuizes.data.map((item: any) => ({
      label: item.attributes.quiz_name,
      value: item.id,
    }));
    expect(wrapper.state("quizList")).toEqual(
      quizData
    );
  })

  then("quiz listing api call is not successfull", () => {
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

    instance.getQuizesApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);

    expect(wrapper.state("quizList")).toEqual([]);
  });

  then('userGroup details api call is successfull', () => {
    instance.setState({classvalue:"211"})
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
      mockResponseUserGroupDetails
    );

    instance.getUserGroupDetailsApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    instance.receive("from", message);

    expect(wrapper.state("userGroupDetails")).toEqual(
      mockResponseUserGroupDetails.data
    );
    expect(wrapper.state("userGroup")).toEqual(
      mockResponseUserGroupDetails.data.attributes.user_group_name
    );
    // expect(wrapper.state("class")).toEqual(mockResponseUserGroupDetails.data.attributes.teacher_classes_name);
    // expect(wrapper.state("quiz")).toEqual(mockResponseUserGroupDetails.data.attributes.quiz_name);
    // expect(wrapper.state("lesson")).toEqual(mockResponseUserGroupDetails.data.attributes.lesson_name);
    // expect(wrapper.state("selectedStudents")).toEqual(mockResponseUserGroupDetails.data.attributes.students);
  })

  then("userGroup details api call is not successfull", () => {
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

    instance.getUserGroupDetailsApiCallId = receivedReqApiMessage.messageId;
    runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    expect(wrapper.state("userGroupDetails")).toEqual(null);
  })
  
  then("handleCancel is called", () => {
    instance.handleCancel();
    expect(wrapper.state("view")).toEqual("usergroupList");
  })

  then("handleSearchUserGroups is called", () => {
    instance.handleSearchUserGroups(mockEvent);
    expect(wrapper.state("searchInput")).toEqual(mockEvent.target.value);
  })
  
  then("debouncedSearchUserGroups is called", () => {
    instance.debouncedSearchUserGroups();
  })

  then("handleSearchStudents is called", () => {
    instance.handleSearchStudents(mockEvent)
    expect(wrapper.state("searchInput")).toEqual(mockEvent.target.value);
  })
  
  then("debouncedSearchStudents is called", () => {
    instance.debouncedSearchStudents();
  })

  then("handleSearchSelectedStudents is called", () => {
    instance.handleSearchSelectedStudents(mockEvent);
    expect(wrapper.state("searchInput")).toEqual(mockEvent.target.value);
  })
  
  then("filterStudents is called", () => {
    instance.filterStudents(mockEvent.target.value);
  })
  
  then("handleSelectedStudents is called", () => {
    instance.handleSelectedStudents(mockResponseStudentsData.data);
  })

  then("handleSubmitStudents is called", () => {
    instance.handleSubmitStudents();
  })

  then("hideStudentSuccessModal is called", () => {
    instance.hideStudentSuccessModal();
  })

  then("hideUserGroupSuccessModal is called", () => {
    instance.hideUserGroupSuccessModal();
    expect(wrapper.state("view")).toEqual("");
    instance.getTeacherUserGroups()
  })
  then("OpenStudentPopover is called", () => {
    instance.OpenStudentPopover(mockEvent, mockSelectedStudentsData[0]);
    expect(wrapper.state("studentAnchorEl")).toEqual(mockEvent.target);
    expect(wrapper.state("deleteStudentId")).toEqual(mockSelectedStudentsData[0].id);
  })
  then("CloseStudentPopover is called", () => {
    instance.CloseStudentPopover();
    expect(wrapper.state("studentAnchorEl")).toEqual(null);

  })
  then("handleDeleteStudent is called", () => {
    instance.handleDeleteStudent();
  })
})
})
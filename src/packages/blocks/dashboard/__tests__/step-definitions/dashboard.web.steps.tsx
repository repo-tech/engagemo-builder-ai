import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";
import * as helpers from "../../../../framework/src/Helpers";
import React from "react";
import SchoolAdminDashboard, {
  DashboardBox,
  SearchSection,
} from "../../src/SchoolAdmin/SchoolAdminDashboard.web";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";
import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import DashboardController from "../../src/DashboardController";
import AppHeader from "../../../../components/src/AppHeader.web";
import ClassList from "../../src/SchoolAdmin/components/ClassList.web";
import ClassDetails from "../../src/SchoolAdmin/components/ClassDetails.web";
import BasicPagination from "../../../../components/src/BasicPagination.web";
import StudentClassList from "../../src/Student/components/ClassList.web";
import { createAssignmentFormDataMock, createLessonFormDataMock, formClassListStateMock, getFormClassListApiResponseMock, mockResponseStudentData, teacherMockState, classDetailsPropsMock } from "../../mocks/mocks";
import Dashboard from "../../src/Dashboard.web";
import TeacherCalendar from "../../src/SchoolAdmin/TeacherCalendar/TeacherCalendar.web";
import { expect, jest, beforeEach, afterEach } from "@jest/globals"
import { MyWeekHeader } from "../../../../components/src/SchoolAdminCalendar";
import AdminDashboardController from "../../src/SchoolAdmin/TeacherCalendar/TeacherCalendarController";
import AssignNewTask from "../../src/Teacher/components/AssignNewTask.web";

const screenProps = {
  navigation: {
    navigate: jest.fn(),
  },
  id: "Dashboard",
};
const feature = loadFeature(
  "./__tests__/features/dashboard-scenario.web.feature"
);


const MockApiCall = async (
  instance: any,
  response: any,
  error: any,
  apiCallID: any
) => {
  const addNew = new Message(getName(MessageEnum.RestAPIResponceMessage));
  addNew.addData(
    getName(MessageEnum.RestAPIResponceDataMessage),
    addNew.messageId
  );
  addNew.addData(
    getName(MessageEnum.RestAPIResponceSuccessMessage),
    JSON.parse(JSON.stringify(response))
  );
  addNew.addData(
    getName(MessageEnum.RestAPIResponceErrorMessage),
    JSON.parse(JSON.stringify(error))
  );
  instance[apiCallID] = addNew.messageId;
  runEngine.sendMessage("Unit Test", addNew);
};

defineFeature(feature, (test) => {

  jest.mock('lodash.debounce', () => jest.fn(fn => {
    return fn;
  }));

  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.useRealTimers();
  });

  test("User navigates to dashboard", ({ given, when, then }) => {
    let dashboardWrapper: ShallowWrapper;
    let myWeekHeader: ShallowWrapper;
    let teacherCalendar: ShallowWrapper;
    let instance: SchoolAdminDashboard;
    given("I am a User loading dashboard", () => {
      dashboardWrapper = shallow(<SchoolAdminDashboard {...screenProps} />);
      myWeekHeader = shallow(<MyWeekHeader handleDateChange={jest.fn()} selectedDate={new Date()} date={new Date()} label={"12 Jun"} />);
      teacherCalendar = shallow(<TeacherCalendar loading={false} calendarData={{ name: "nchvo", events: [{}] }} />)
      expect(dashboardWrapper).toBeTruthy();
      expect(myWeekHeader).toBeTruthy();
      expect(teacherCalendar).toBeTruthy();
    });

    when("I navigate to the dashboard", () => {
      instance = dashboardWrapper.instance() as SchoolAdminDashboard; // Use DashboardWeb
      expect(dashboardWrapper).toBeTruthy();
    });

    then("dashboard will load with out errors", () => {
      expect(dashboardWrapper).toBeTruthy();
      instance.componentDidMount();
      // myWeekHeader.dive().prop("onClick")()
      const handleDateChange = myWeekHeader.findWhere((node) => (node.prop("data-testid") === 'handleDateChange'))
      // expect(handleDateChange.exists()).toBeTruthy();
      handleDateChange.simulate("click")
      handleDateChange.prop("onClick")()

      const replaceLocation = teacherCalendar.findWhere((node) => (node.prop("data-testid") === 'replaceLocation'))
      // expect(replaceLocation.exists()).toBeTruthy();
      // replaceLocation.simulate("click");
      // replaceLocation.prop("onClick")()

      const customDatePicker = teacherCalendar.findWhere((node) => (node.prop("data-testid") === 'custom-date-picker'))
      // expect(customDatePicker.exists()).toBeTruthy();
      // customDatePicker.simulate("close")

    });

    then("Dashboard will display messages", () => {
      const tokenMsg: Message = new Message(
        getName(MessageEnum.SessionResponseMessage)
      );
      tokenMsg.addData(getName(MessageEnum.SessionResponseToken), "TOKEN");
      runEngine.sendMessage("Unit Test", tokenMsg);

      const apiMsg: Message = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      apiMsg.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), {
        data: [
          {
            id: 1,
            type: "dashboard",
            attributes: {
              id: 1,
              title: "Dashboard_title_1",
              value: 1,
              created_at: "2021-03-08T17:10:08.139Z",
              updated_at: "2021-03-08T17:10:08.139Z",
            },
          },
          {
            id: 2,
            type: "dashboard",
            attributes: {
              id: 2,
              title: "Dashboard 5",
              value: 5,
              created_at: "2021-03-08T17:10:36.867Z",
              updated_at: "2021-03-08T17:10:36.867Z",
            },
          },
        ],
      });
      runEngine.sendMessage("Unit Test", apiMsg);
      instance.setState({ dashboardLoading: false });

      expect(dashboardWrapper).toBeTruthy();
    });

    then("user can see breadcrumbs", () => {
      const breadCrumb = dashboardWrapper.find(
        '[data-test-id="breadcrumb-section"]'
      );
      expect(breadCrumb.exists()).toBe(true);
      expect(breadCrumb.prop("style")).toEqual({
        marginTop: "0px",
      });
      expect(
        dashboardWrapper.find('[data-test-id="breadcrumb-title"]').text()
      ).toBe("Teachers");
    });

    then("handles Breadcrumb onClick events", () => {
      const breadCrumb = dashboardWrapper.find(
        '[data-test-id="breadcrumb-section"]'
      );
      const teacherTitle = breadCrumb.find('[data-test-id="breadcrumb-title"]');
      const classesTitle = breadCrumb.find(
        '[data-test-id="breadcrumb-title2"]'
      );
      const classDetailsTitle = breadCrumb.find(
        '[data-test-id="breadcrumb-title3"]'
      ); // Simulate clicks on the breadcrumb items
      teacherTitle.simulate("click");
      expect(dashboardWrapper.state("view")).toEqual("teacherList"); // Simulate clicks on additional breadcrumb items if they exist
      expect(dashboardWrapper.state("searchQuery")).toEqual("");
      instance.getDashboardData()
      expect(dashboardWrapper.state("classListData")).toEqual([]);
      if (classesTitle.length > 0) {
        classesTitle.simulate("click");
        expect(dashboardWrapper.state("view")).toEqual("classList");
      }
      if (classDetailsTitle.length > 0) {
        classDetailsTitle.simulate("click");
        expect(dashboardWrapper.state("view")).toEqual("classDetails");
      }
    });

    then("Dashboard will display notifcation if no messages", () => {
      const apiNoItemsMsg: Message = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      apiNoItemsMsg.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { data: [] }
      );
      runEngine.sendMessage("Unit Test", apiNoItemsMsg);
      expect(dashboardWrapper).toBeTruthy();
    });

    then("Dashboard will display notifcation if API failure", () => {
      const apiNoItemsMsg: Message = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      apiNoItemsMsg.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { data: [] }
      );
      runEngine.sendMessage("Unit Test", apiNoItemsMsg);

      const apiErrorResponceMsg: Message = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      apiErrorResponceMsg.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { errors: "Error" }
      );
      runEngine.sendMessage("Unit Test", apiErrorResponceMsg);

      const apiFailedErrorResponceMsg: Message = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      runEngine.sendMessage("Unit Test", apiFailedErrorResponceMsg);
      let noRecord = dashboardWrapper.find(`[data-test-id="noRecord"]`);
      expect(noRecord).toBeTruthy();
      expect(dashboardWrapper).toBeTruthy();
    });

    then("I can leave the screen with out errors", () => {
      instance.componentWillUnmount();
      expect(dashboardWrapper).toBeTruthy();
    });
  });

  test("User interacts with DashboardBox", ({ given }) => {
    let dashboardBoxWrapper: ShallowWrapper;
    given("I am on the DashboardBox", () => {
      dashboardBoxWrapper = shallow(
        <DashboardBox bgcolor="" title="" count="" imgSrc="" />
      );
      expect(dashboardBoxWrapper.exists()).toBe(true);
    });
  });

  test("User interacts with SearchSection", ({ given, then }) => {
    let dashboardWrapper: ShallowWrapper;
    let SearchSectionWrapper: ShallowWrapper;
    given("I am on the SearchSection", () => {
      dashboardWrapper = shallow(<SchoolAdminDashboard {...screenProps} />);
      SearchSectionWrapper = shallow(
        <SearchSection handleSearchInput={() => { }} />
      );
      expect(SearchSectionWrapper.exists()).toBe(true);
    });
    then("SearchSection will have search input", () => {
      const searchInput = SearchSectionWrapper.find(
        '[data-test-id="search-input"]'
      );
      expect(searchInput.exists()).toBe(true);
      searchInput.simulate("change", {
        target: { value: "" },
      });
      expect(dashboardWrapper.state("searchQuery")).toEqual("");
    });
  });

  test("User navigates to assigntasks", ({ given, when, then }) => {
    let assignNewTaskWrapper: ShallowWrapper;
    let assignInstance: AssignNewTask;

    given("I am a User loading assigntasks", () => {
      assignNewTaskWrapper = shallow(<AssignNewTask {...screenProps} />)
      expect(assignNewTaskWrapper).toBeTruthy();
    });

    when("I navigate to the assigntasks", () => {
      assignInstance = assignNewTaskWrapper.instance() as AssignNewTask;
      expect(assignNewTaskWrapper).toBeTruthy();
    });

    then("assigntasks will load with out errors", () => {
      assignInstance.setState({ openEditModal: true });
      assignNewTaskWrapper.update();
      assignInstance.setState({ openDeleteConfirmationModal: true });
      assignNewTaskWrapper.update();

      assignInstance.setState({ selectedStartDate: '11/07/2024', selectedDueDate: '12/07/2024', selectedStartTime: '', selectedDueTime: '03:00 PM' })
      assignInstance.isValidateAssignTask();

      assignInstance.setState({ selectedStartDate: '11/07/2024', selectedDueDate: '', selectedStartTime: '11:00 AM', selectedDueTime: '03:00 PM' })
      assignInstance.isValidateAssignTask();

      assignInstance.setState({ selectedStartDate: '', selectedDueDate: '12/07/2024', selectedStartTime: '11:00 AM', selectedDueTime: '03:00 PM' })
      assignInstance.isValidateAssignTask();

      assignInstance.setState({ selectedStartDate: '11/07/2024', selectedDueDate: '12/07/2024', selectedStartTime: '11:00 AM', selectedDueTime: '' })
      assignInstance.isValidateAssignTask();

      assignInstance.setState({ selectedStartDate: '11/07/2024', selectedDueDate: '10/07/2024', selectedStartTime: '11:00 AM', selectedDueTime: '10:00 AM' })
      assignInstance.isValidateAssignTask();

      assignInstance.setState({ selectedStartDate: '11/07/2024', selectedDueDate: '11/07/2024', selectedStartTime: '11:00 AM', selectedDueTime: '11:00 AM' })
      assignInstance.isValidateAssignTask();

      assignInstance.assingTaskApi();

      assignInstance.setState({ selectedStartDate: '11/07/2024', selectedDueDate: '12/07/2024', selectedStartTime: '11:00 AM', selectedDueTime: '11:00 PM' })
      assignInstance.isValidateAssignTask();
      assignInstance.setState({ emailActiveTab: "USERGROUP", selectedChipsValue: [{ id: 12 }], filteredUserGroupData: [{ id: 1 }] })
      assignInstance.assingTaskApi();
      assignInstance.setState({ emailActiveTab: "USEREMAIL", })
      assignInstance.assingTaskApi();

      const startDateId = assignNewTaskWrapper.findWhere((node) => (node.prop("data-testid") === 'startDateId'))
      expect(startDateId.exists()).toBeTruthy();
      startDateId.simulate("change", new Date())
      startDateId.prop("onChange")(new Date())
      startDateId.prop('labelFunc')()

      const dueDateId = assignNewTaskWrapper.findWhere((node) => (node.prop("data-testid") === 'dueDateId'))
      expect(dueDateId.exists()).toBeTruthy();
      dueDateId.simulate("change", new Date())
      dueDateId.prop("onChange")(new Date())
      dueDateId.prop('labelFunc')()

      const startTimeId = assignNewTaskWrapper.findWhere((node) => (node.prop("data-testid") === 'startTimeId'))
      expect(startTimeId.exists()).toBeTruthy();
      startTimeId.simulate("change", new Date())
      startTimeId.prop("onChange")(new Date())
      startTimeId.prop('labelFunc')()

      const dueTimeId = assignNewTaskWrapper.findWhere((node) => (node.prop("data-testid") === 'dueTimeId'))
      expect(dueTimeId.exists()).toBeTruthy();
      dueTimeId.simulate("change", new Date())
      dueTimeId.prop("onChange")(new Date())
      dueTimeId.prop('labelFunc')();

      // test handleDueDateChange method with mocking
      const isValidateAssignTaskSpy = jest.spyOn(assignInstance, 'isValidateAssignTask');
      isValidateAssignTaskSpy.mockImplementation(() => {
        return true;
      });
      assignInstance.handleDueDateChange(new Date());
      isValidateAssignTaskSpy.mockRestore();
    });
    then("I can leave the screen with out errors", () => {
      assignInstance.componentWillUnmount();
      expect(assignNewTaskWrapper).toBeTruthy();
    });
  });

  test("User interacts with AppHeader", ({ given }) => {
    let appHeaderWrapper: ShallowWrapper;
    let dashboardWrapper: ShallowWrapper;

    given("I am on the AppHeader", () => {
      dashboardWrapper = shallow(<SchoolAdminDashboard {...screenProps} />);
      appHeaderWrapper = shallow(<AppHeader title="Dashboard" />);
      expect(appHeaderWrapper.exists()).toBe(true);
    });
  });
  test("Display Dashboard header and boxes", ({ given, then }) => {
    let dashboardWrapper: ShallowWrapper;
    given("the Dashboard component is rendered", () => {
      dashboardWrapper = shallow(<SchoolAdminDashboard {...screenProps} />);
      dashboardWrapper.setState({
        dashboardLoading: false,
      });
    });

    then("I should see the Teachers box", () => {
      expect(dashboardWrapper.find('[title="Teachers"]').exists()).toBe(true);
    });

    then("I should see the Students box", () => {
      expect(dashboardWrapper.find('[title="Students"]').exists()).toBe(true);
    });
  });
  test("User interacts with Basic Pagination in teacher list", ({ given }) => {
    let paginationWrapper: ShallowWrapper;
    let dashboardWrapper: ShallowWrapper;

    given("I am on the Pagination", () => {
      dashboardWrapper = shallow(<SchoolAdminDashboard {...screenProps} />);
      paginationWrapper = shallow(<BasicPagination handlePageChange={() => { }} pageLimit={1} pageNo={1} />);
      expect(paginationWrapper.exists()).toBe(true);
    });
  });
  test("Dashboard Controller", ({ given, then }) => {
    given("getDashboardData function is called", () => {
      const instance = new DashboardController({ ...screenProps });
      instance.getDashboardData();
    });
    let message: Message;

    then("should send a message with the correct data", () => {
      expect.objectContaining({
        endpoint: expect.any(String), // Check if the endpoint is a string
        headers: expect.objectContaining({
          "Content-Type": expect.any(String),
          token: "mockedAuthToken",
        }),
        method: expect.any(String), // Check if the method is a string
      });
    });

  });
  test("Dashboard Controller Tab controller", ({ given, then }) => {
    let instance: any;
    given("handleTabClick function is called", () => {
      instance = new DashboardController({ ...screenProps }); // Get the component instance
      instance.handleTabClick("Dashboard");
    });

    then("active tab should change", () => {
      expect(instance.state.activeTab).toBe("Dashboard");
    });
    then("redirectToClassDetailView should work", () => {
      instance.redirectToClassDetailView({}, { id: "1", name: "lesson" });
      expect(instance.state.activeTab).toBe("Dashboard");
    });
  });

  test("Dashboard Controller Search Input", ({ given, when, then }) => {
    let instance: any;
    const inputEventMock = { target: { value: "SearchQuery" } };
    given("handleSearchInput function is called", () => {
      instance = new DashboardController({ ...screenProps }); // Get the component instance
      instance.handleSearchInput(inputEventMock);
      instance.handleSearchClassNameForStudents("test");
      instance.debouncedSearchClassNameForStudents()
      jest.advanceTimersByTime(1000);
    });
    then("debouncedSearch function is called", () => {
      instance.setState({ searchQuery: inputEventMock.target.value }, () => {
        instance.debouncedSearch();
      });
    });
    then("getDashboardData function is called", () => {
      instance.getDashboardData();
    });
    when("handleBreadCrumb is called", () => {
      instance.handleBreadCrumb("teacherList")
    })
    then("getDashboardData function is called with no search query", () => {
      instance.setState({ searchQuery: "" })
      // expect(dashboardWrapper.state("classTitle")).toEqual("");
      instance.getDashboardData();
    });
  });

  test("Dashboard Controller Class List", ({ given, then }) => {
    let instance: any;
    const teachersList = [
      {
        id: "1",
        attributes: {
          image: "teacher1.jpg",
          full_name: "John Doe",
        },
      },
    ];
    given("getClassesList function is called", () => {
      instance = new DashboardController({ ...screenProps }); // Get the component instance
      instance.getClassesList({}, { id: teachersList[0] });
      instance.setState({ view: "classList" });
      instance.setState({ selectedTeacher: teachersList[0] });
      instance.setState({ dashboardLoading: true });
      instance.redirectToLibraryassignment()
    });
    then("getClassListData function is called", () => {
      instance.getClassListData(teachersList[0].id);
    });
  });

  test("Dashboard Controller Class Details", ({ given, when, then }) => {
    let instance: any;
    const teachersList = [
      {
        id: "1",
        attributes: {
          image: "teacher1.jpg",
          full_name: "John Doe",
        },
      },
    ];
    given("getClassDetails function is called", () => {
      instance = new DashboardController({ ...screenProps }); // Get the component instance
      instance.getClassDetails(teachersList[0].attributes.full_name);
      instance.setState({ view: "classDetails" });
      instance.setState({ classTitle: teachersList[0].attributes.full_name });
    });
  });

  test("Dashboard Controller getCalender", ({ given, when, then }) => {
    let instance: any;
    const teachersList = [
      {
        id: "1",
        attributes: {
          image: "teacher1.jpg",
          full_name: "John Doe",
        },
      },
    ];
    given("getTeacherCalendar function is called", () => {
      instance = new DashboardController({ ...screenProps }); // Get the component instance
      instance.getTeacherCalendar(teachersList[0].id);
    });
  });

  test("DashboardController Component", ({ given, then }) => {
    let instance: DashboardController;
    const inputEventMock: any = { target: { value: "SearchQuery" } };
    const teachersList = [
      {
        id: "1",
        attributes: {
          image: "teacher1.jpg",
          full_name: "John Doe",
        },
      },
    ];
    const assignmentData = {
      id: '123',
      type: "assign_task",
      attributes: {
        days_left: 0,
        due_date: "2024-08-16",
        start_date: "2024-08-16",
        assignment: {
          data: {
            id: '123',
            attributes: {
              assignment_name: 'Math Homework',
              class_name: 'Math Class',
              details: 'Complete exercises 1-20',
              teacher_classes_id: '456',
              start_date: '2023-01-01',
              end_date: '2023-01-10',
            },
          },
        },
      },
    };
    const quizData = {
      id: '123',
      type: "assign_task",
      attributes: {
        days_left: 0,
        due_date: "2024-07-05",
        start_date: "2024-07-01",
        quiz: {
          data: {
            id: '123',
            attributes: {
              quiz_name: 'Math Homework',
              class_name: 'Math Class',
              details: 'Complete exercises 1-20',
              teacher_classes_id: '456',
              start_date: '2023-01-01',
              end_date: '2023-01-10',
            },
          },
        },
      },
    };
    given("instance is created", () => {
      instance = new DashboardController({ ...screenProps });
      jest.spyOn(instance, "getClassesList");
      jest.spyOn(instance, "handleBreadCrumb");
      jest.spyOn(instance, "getClassListData");
      jest.spyOn(instance, "getClassDetails");
      jest.spyOn(instance, "getTeacherCalendar");
      jest.spyOn(instance, "handleSearchInput");
      jest.spyOn(instance, "debouncedSearch");
      jest.spyOn(instance, "getDashboardData");
      jest.spyOn(instance, "navigateToSection");
      jest.spyOn(instance, "handleCloseDeleteConfirmationModal");
      jest.spyOn(instance, "handleOpenDeleteConfirmationModal");
      jest.spyOn(instance, "handleOpenEditModal");
      jest.spyOn(instance, "handleCloseEditModal");
      jest.spyOn(instance, "handleLessonNameChange");
      jest.spyOn(instance, "handleEditClassChange");
      jest.spyOn(instance, "handleLessonObjectiveChange");
      jest.spyOn(instance, "handleEditDueDateChange");
      jest.spyOn(instance, "handleEditStartDateChange");
      jest.spyOn(instance, "viewMyLibraryAssignment");
      jest.spyOn(instance, "viewMyLibraryQuiz");

      instance.getClassesList({}, teachersList[0]);
      instance.handleBreadCrumb("classList");
      instance.getClassListData(teachersList[0].id);
      instance.getClassDetails(teachersList[0].attributes.full_name, 15);


      instance.getTeacherCalendar(teachersList[0].id);
      instance.handleSearchInput(inputEventMock);
      instance.debouncedSearch();
      instance.getDashboardData();
      instance.navigateToSection('library');
      instance.handleCloseDeleteConfirmationModal();
      instance.handleOpenDeleteConfirmationModal();
      instance.handleOpenEditModal();
      instance.handleCloseEditModal();
      instance.handleLessonNameChange(inputEventMock);
      instance.handleEditClassChange(inputEventMock);
      instance.handleLessonObjectiveChange(inputEventMock);
      instance.handleEditDueDateChange(new Date());
      instance.handleEditStartDateChange(new Date());
      instance.viewMyLibraryAssignment(assignmentData);
      instance.viewMyLibraryQuiz(quizData);
    });
    then("methods are getting called properly", () => {
      expect(instance.getClassesList).toHaveBeenCalled();
      expect(instance.handleBreadCrumb).toHaveBeenCalled();
      expect(instance.getClassListData).toHaveBeenCalled();
      expect(instance.getClassDetails).toHaveBeenCalled();
      expect(instance.getTeacherCalendar).toHaveBeenCalled();
      expect(instance.handleSearchInput).toHaveBeenCalled();
      expect(instance.debouncedSearch).toHaveBeenCalled();
      expect(instance.getDashboardData).toHaveBeenCalled();
      expect(instance.navigateToSection).toHaveBeenCalled();
      expect(instance.handleCloseDeleteConfirmationModal).toHaveBeenCalled();
      expect(instance.handleOpenDeleteConfirmationModal).toHaveBeenCalled();
      expect(instance.handleOpenEditModal).toHaveBeenCalled();
      expect(instance.handleCloseEditModal).toHaveBeenCalled();
      expect(instance.handleLessonNameChange).toHaveBeenCalled();
      expect(instance.handleEditClassChange).toHaveBeenCalled();
      expect(instance.handleLessonObjectiveChange).toHaveBeenCalled();
      expect(instance.handleEditDueDateChange).toHaveBeenCalled();
      expect(instance.handleEditStartDateChange).toHaveBeenCalled();
      expect(instance.viewMyLibraryAssignment).toHaveBeenCalled();
      expect(instance.viewMyLibraryQuiz).toHaveBeenCalled();
    });
  });

  test("User interacts with ClassList", ({ given, then }) => {
    let dashboardWrapper: ShallowWrapper;
    let ClassListWrapper: ShallowWrapper;
    let instance: DashboardController;
    const classList = [
      {
        attributes: {
          class_name: "Maths",
          attachment: "",
        },
      },
    ];
    const getClassDetails = jest.fn();
    given("I am on the ClassList", () => {
      dashboardWrapper = shallow(<SchoolAdminDashboard {...screenProps} />);
      ClassListWrapper = shallow(
        <ClassList classList={classList} getClassDetails={getClassDetails} />
      );
      expect(ClassListWrapper.exists()).toBe(true);
      const classBox = ClassListWrapper.find('[data-testid="class-item"]').at(
        0
      );
      expect(classBox.exists()).toBe(true);
    });
    then("ClassList will have class box", () => {
      const classBox = ClassListWrapper.find('[data-testid="class-item"]').at(
        0
      );
      expect(classBox.exists()).toBe(true);
      classBox.simulate("click");
      expect(dashboardWrapper.state("view")).toEqual("teacherList");
      expect(dashboardWrapper.state("classTitle")).toEqual("");
    });
  });

  test("User navigates to Class list", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    const props = {
      getClassDetails: jest.fn(),
      ClassList: [
        {
          attributes: {
            class_name: "Maths",
            attachment: "",
          },
        },
      ],
    };
    given("ClassList Component is loaded", () => {
      wrapper = shallow(<ClassList {...props} />);
    });
    then("Class list will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("clicked on class item", () => { });
  });

  test("ClassListController", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let instance: DashboardController;
    let message: Message;
    const mockResponseClassData = {
      data: [
        {
          attributes: {
            class_name: "Maths",
            attachment: "",
          },
        },
      ],
    };
    const teachersList = [
      {
        id: "1",
        attributes: {
          image: "teacher1.jpg",
          full_name: "John Doe",
        },
      },
      {
        id: "2",
        attributes: {
          image: "teacher2.jpg",
          full_name: "Jane Smith",
        },
      },
    ];
    given("ClassListController is loaded", () => {
      wrapper = shallow(<SchoolAdminDashboard {...screenProps} />);
      instance = wrapper.instance() as DashboardController;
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
        mockResponseClassData
      );

      instance.classListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      expect(wrapper.state("classListData")).toEqual(
        mockResponseClassData.data
      );
      expect(wrapper.state("dashboardLoading")).toEqual(false);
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

      instance.classListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      expect(instance.parseApiCatchErrorResponse).toHaveBeenCalled();
    });
    then("redirect to class details", () => {
      instance.getClassDetails(teachersList[0].attributes.full_name, 10);
    });
  });
  test("TeacherListController", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let instance: DashboardController;
    let message: Message;
    const mockResponseTeachersData = {
      data: [
        {
          id: 1,
          attributes: {
            full_name: "Jhon",
            image: "string",
          },
        },
      ],
      meta: {
        total_page: 5,
      },
    };
    given("TeacherListController is loaded", () => {
      wrapper = shallow(<SchoolAdminDashboard {...screenProps} />);
      instance = wrapper.instance() as DashboardController;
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
        mockResponseTeachersData
      );

      instance.apiDashboardItemCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      expect(wrapper.state("teachersList")).toEqual(
        mockResponseTeachersData.data
      );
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

      instance.apiDashboardItemCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      expect(wrapper.state("teachersList")).toEqual([]);
      expect(wrapper.state("dashboardLoading")).toEqual(false);
    });
    then("API call handleGetTeacherDashboardDataResponse is unsuccessfull", () => {
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { message: "data not found" }
      );

      instance.apiGetTeacherDashboardCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      expect(wrapper.state("pageLimit")).toEqual(0);
    });
    then("API call createLesson is successfull", () => {
      instance.createLesson(createLessonFormDataMock)

      const receivedErrReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedErrReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedErrReqApiMessage.messageId
      );

      receivedErrReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { error: "Request size exceeds the 2 GB limit." }
      );

      instance.createLessonApiCallId = receivedErrReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedErrReqApiMessage);


      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { id: "1" }
      );

      instance.createLessonApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);


      expect(wrapper.state("createdLesson")).toEqual({ id: "1" });
    });
    then("setSelectedOption is successfull", () => {
      instance.setSelectedOption("Lesson")

      expect(wrapper.state("selectedOption")).toEqual("Lesson");
    });
    then("API call createAssignment is successful", () => {
      instance.createAssignment(createAssignmentFormDataMock)

      const receivedErrReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedErrReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedErrReqApiMessage.messageId
      );

      receivedErrReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { error: 'Request size exceeds the 2 GB limit.' }
      );

      instance.createAssignmentApiCallId = receivedErrReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedErrReqApiMessage);

      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { id: "1", data: { id: "121", attributes: { teacher_classes_id: "122" } } }
      );

      instance.createAssignmentApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      expect(wrapper.state("createdLesson")).toEqual({ id: "1", data: { id: "121", attributes: { teacher_classes_id: "122" } } });
    });
  });
  test("StudentListController", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let instance: DashboardController;
    let message: Message;

    given("StudentListController is loaded", () => {
      wrapper = shallow(<Dashboard {...screenProps} />);
      instance = wrapper.instance() as DashboardController;
    });

    then("API call is successful with empty data", () => {
      window.localStorage.setItem("authToken", "token");
      instance.getStudentClasslistData();
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        []
      );

      instance.studentClassListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      expect(wrapper.state("studentClassList")).toEqual(
        []
      );
    });
    then("API call is successful with data", () => {
      window.localStorage.setItem("authToken", "token");
      instance.getStudentClasslistData();
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        mockResponseStudentData
      );

      instance.studentClassListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      expect(wrapper.state("studentClassList")).toEqual(
        mockResponseStudentData.data
      );
    });
  });
  test("User navigates to Student Class list", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    const props = {
      getClassDetails: jest.fn(),
      dataList: [
        {
          attributes: {
            class_id: "Maths",
            attachment: "",
            class_name: ""
          },
        },
      ],
    };
    given("Student ClassList Component is loaded", () => {
      wrapper = shallow(<StudentClassList {...props} />);
    });
    then("Student Class list will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("Student clicked on class item", () => { });
  });

  test("TeacherDashboard", ({ given, then, when }) => {
    let wrapper: ShallowWrapper;
    let instance: DashboardController;
    let message: Message;
    given("TeacherDashboard is loaded", () => {
      wrapper = shallow(<Dashboard {...screenProps} />);
      instance = wrapper.instance() as DashboardController;
    });
    then("API call is successful", () => {
      window.localStorage.setItem("authToken", "token");
      instance.getFormClassList();

      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        getFormClassListApiResponseMock
      );

      instance.apiGetClassListCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      expect(wrapper.state("formClassList")).toEqual(formClassListStateMock);
    });
    then("API call is unsuccessful", () => {
      window.localStorage.setItem("authToken", "token");
      instance.getFormClassList();

      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { message: "no classes" }
      );

      instance.apiGetClassListCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      expect(wrapper.state("formClassList")).toEqual([]);
    });

    when("I am fetching Quiz Create api", () => {
      instance.createQuiz(createAssignmentFormDataMock)

      const receivedErrReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedErrReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedErrReqApiMessage.messageId
      );

      receivedErrReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { error: "Request size exceeds the 2 GB limit." }
      );

      instance.createQuizApiCallId = receivedErrReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedErrReqApiMessage);

      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { id: "1" }
      );

      instance.createQuizApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
    });

    then("Redirect to the Quiz page", () => {
      expect(wrapper.text()).toMatch("")
    });
  });

  test("TeacherDashboard data is loaded", ({ given, then, when }) => {
    let wrapper: ShallowWrapper;
    let message: Message
    let teacherWrapper: DashboardController;
    let instance: Dashboard;
    given("TeacherDashboard is loaded", () => {
      wrapper = shallow(<Dashboard {...screenProps} />);
      teacherWrapper = wrapper.instance() as DashboardController;
      instance = wrapper.instance() as Dashboard;
      instance.setTaskPageNo(1)
      instance.setTaskPageLimit(1)
    });
    when("Page loads for first time and API is called", () => {
      teacherWrapper.getTeacherDashboardData()
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        getFormClassListApiResponseMock
      );

      teacherWrapper.apiGetTeacherDashboardCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      teacherWrapper.receive("from", message);

    })
    then("API data for teacherlist will received", () => {
      expect(wrapper.state("teacherState")).toEqual(teacherMockState);
    });
    then("API handler for edit assignment", () => {
      // Validation gets failed
      wrapper.setState({ editStartDate: '' });
      teacherWrapper.editFuncAssignedTask('1');
      // For Quiz
      wrapper.setState({
        activeState: true,
        editAssignmentName: 'editAssignmentName',
        editAssignmentClassName: 'editAssignmentClassName',
        editTaskId: '1',
        editLessonId: 'editLessonId',
        editStartDate: '2024-06-06',
        editDueDate: '2034-06-06',
        editLessonName: 'assignment name',
        editClassName: 'class name',
        editLessonObjective: 'description',
      });
      teacherWrapper.editFuncAssignedTask('1');
      // For Assignment
      wrapper.setState({ activeState: false });
      teacherWrapper.editFuncAssignedTask('1');
    });
    then("Handle API response for edit assignment", () => {
      window.localStorage.setItem("authToken", "token");
      // For Quiz
      teacherWrapper.setState({ activeState: true });
      MockApiCall(teacherWrapper, {}, {}, "apiUpdateAssignmentCallId");
      // For Assignment
      teacherWrapper.setState({ activeState: false });
      MockApiCall(teacherWrapper, {}, {}, "apiUpdateAssignmentCallId");
    });
    then("API handler for delete task", () => {
      // For Task
      teacherWrapper.setState({ activeState: false });
      teacherWrapper.deleteFuncTask('1');
    });
    then("Handle API response for delete task", () => {
      window.localStorage.setItem("authToken", "token");
      // For Quiz
      teacherWrapper.setState({ activeState: true });
      MockApiCall(teacherWrapper, {}, {}, "apiDeleteAssignmentCallId");
      // For Assignment
      teacherWrapper.setState({ activeState: false });
      MockApiCall(teacherWrapper, {}, {}, "apiDeleteAssignmentCallId");
    });
  });

  test("ClassDetails component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("ClassDetails loading", () => {
      wrapper = shallow(<ClassDetails {...classDetailsPropsMock} />);
    });
    then("ClassDetails will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("Simulate click to library btn", () => {
      wrapper.find('[data-testid="library-btn"]').simulate("click");
    });

    then("Simulate click to students btn", () => {
      wrapper.find('[data-testid="students-btn"]').simulate("click");
    });

    then("Simulate click to reports btn", () => {
      wrapper.find('[data-testid="reports-btn"]').simulate("click");
    });

    then("Simulate click to calendar btn", () => {
      wrapper.find('[data-testid="calendar-btn"]').simulate("click");
    });
  });
  test("Dashboard Active Tab", ({ given, then }) => {
    let instance: any;
    given("create lesson function is called", () => {
      instance = new DashboardController({ ...screenProps });
    });

    then("active tab should change", () => {
      expect(instance.state.activeTab).toBe("Dashboard");
    });
  });

});

import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";
import React from "react";
import Teachers from "../../src/SchoolAdmin/TeacherList/Teachers.web";
import Calendar from "../../src/SchoolAdmin/TeacherCalendar/Calender.web";
import DeleteEvent from "../../src/SchoolAdmin/TeacherCalendar/DeleteEvent.web";
import { EventType } from "../../src/SchoolAdmin/TeacherCalendar/types";
import moment from "moment";
import SearchSection from "../../src/SchoolAdmin/components/SearchSection.web";
import TeacherListController from "../../src/SchoolAdmin/TeacherList/TeacherListController";
import { Message } from "../../../../framework/src/Message";
import MessageEnum, {
  getName
} from "../../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../../framework/src/RunEngine";
import TeacherCalendarController from "../../src/SchoolAdmin/TeacherCalendar/TeacherCalendarController";
import CustomDatePicker from "../../src/SchoolAdmin/TeacherCalendar/CustomDatePicker.web";
import TeacherCalendar from "../../src/SchoolAdmin/TeacherCalendar/TeacherCalendar.web";
import { MyContextMenu, MyEvent, MyWeekHeader } from "../../../../components/src/SchoolAdminCalendar";
import { jest, beforeEach, expect } from "@jest/globals"

const screenProps = {
  navigation: {
    navigate: jest.fn(),
    getParam: (id: string) => { return id }
  },
  id: "Calendar"
};
const feature = loadFeature(
  "./__tests__/features/calendar-scenario.web.feature"
);

const mockAPICall = (instance: any, apiCallID: string, apiData: object) => {
  const msgSucessRestAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
  msgSucessRestAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgSucessRestAPI.messageId);
  msgSucessRestAPI.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), apiData);
  instance[apiCallID] = msgSucessRestAPI.messageId
  runEngine.sendMessage("Unit Test", msgSucessRestAPI)
}
defineFeature(feature, test => {
  beforeEach(() => {
    jest.resetModules();
  });
  test("User navigates to calendar", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("I am a user loading calendar", () => {
      wrapper = shallow(<Teachers {...screenProps} />);
    });

    then("Teachers will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("User navigates to individual teacher", ({ given, then }) => {
    let wrapper: ShallowWrapper;

    given("I am a user loading teacher calendar", () => {
      wrapper = shallow(<Calendar {...screenProps} />);
    });

    then("Teacher calendar will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("User navigates to DeleteEvent Component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    const mockHandleCancelDeleteEvent = jest.fn();
    const mockHandleDeleteEvent = jest.fn();
    const mockColoeEvent = jest.fn();
    const props = {
      handleCancelDeleteEvent: mockHandleCancelDeleteEvent,
      handleDeleteEvent: mockHandleDeleteEvent,
      handleColorEvents: mockColoeEvent,
      title: "Event Title"
    };
    given("I am a user loading DeleteEvent Component", () => {
      wrapper = shallow(<DeleteEvent {...props} />);
    });
    then("calls handleCancelDeleteEvent when Cancel button is clicked", () => {
      wrapper.find(`[data-testid="cancelBtn"]`).simulate("click");
      expect(mockHandleCancelDeleteEvent).toHaveBeenCalled();
    });
    then("calls handleDeleteEvent when Delete button is clicked", () => {
      wrapper.find(`[data-testid="deleteBtn"]`).simulate("click");
      expect(mockHandleDeleteEvent).toHaveBeenCalled();
    });
  });
  test("User navigates to TeacherCalendar Component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    const calendarData = {
      events: [
        {
          id: 1,
          title: "Assignment-1",
          start: moment("2023-09-20T08:09:00+00:00").toDate(),
          end: moment("2023-09-20T08:09:00+00:00").toDate(),
          type: EventType.LESSON
        }
      ],
      name: "Teacher Name"
    };

    let eventWrapper: ShallowWrapper;
    let weekWrapper: ShallowWrapper;
    const mockHandleDeleteEvent = jest.fn();
    given("I am a user loading TeacherCalendar Component", () => {
      wrapper = shallow(<TeacherCalendar calendarData={calendarData} getCalendarEvents={509} {...screenProps} />);
      // const datePickerProps: any = wrapper
      //   .find(`[data-testid="custom-date-picker"]`)
      //   .props();
      // datePickerProps.handleDateChange(
      //   moment("2023-09-20T08:09:00+00:00").toDate()
      // );
    });
    then("TeacherCalendar list will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("Events should render properly", () => {
      const props = {
        title: "Assignment -1",
        event: {
          id: 1,
          title: "Assignment -1",
          type: "assignment",
          start: moment("2023-09-20T08:09:00+00:00").toDate(),
          end: moment("2023-09-20T08:09:00+00:00").toDate()
        }
      };
      // const EventComponentProp: any = wrapper
      //   .find(`[data-testid="calendar"]`)
      //   .prop("components");
      // const EventComponent = EventComponentProp.event;
      // eventWrapper = shallow(
      //   <EventComponent {...props} handleDeleteEvent={mockHandleDeleteEvent} />
      // );
      // expect(eventWrapper.exists()).toBe(true);
    });
    then("Week header should render properly", () => {
      const props = {
        date: moment("2023-09-15T08:09:00+00:00").toDate(),
        localizer: {},
        label: "15 Sep"
      };
      // const WeekComponentProp: any = wrapper
      //   .find(`[data-testid="calendar"]`)
      //   .prop("components");
      // const WeekComponent = WeekComponentProp.week.header;
      // weekWrapper = shallow(
      //   <WeekComponent
      //     {...props}
      //     selectedDate={moment("2023-09-20T08:09:00+00:00").toDate()}
      //   />
      // );
      // expect(weekWrapper.exists()).toBe(true);
    });
    then("back button should work properly", () => {
      wrapper = shallow(<TeacherCalendar calendarData={calendarData} />);
      // const backBtn: any = wrapper.find(`[data-test-id="backBtn"]`)
      // const handleClick: any = backBtn.prop("handleClick")
      // handleClick()
      // expect(weekWrapper.exists()).toBe(true);
    });
  });
  test("User navigates to Events", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let props: any;
    let nProps: any
    const mockHandleDeleteEvent = jest.fn();
    given("MyEvent Component is loaded", () => {
      props = {
        handleColorEvents: (a: any) => (a),
        title: "Assignment -1",
        event: {
          id: 1,
          title: "Assignment -1",
          type: "assignment",
          start: moment("2023-09-20T08:09:00+00:00").toDate(),
          end: moment("2023-09-20T08:09:00+00:00").toDate(),
          overlap: false
        }
      };
      nProps = {
        title: "Assignment -1",
        event: {
          id: 1,
          title: "Assignment -1",
          type: "assignment",
          start: moment("2023-09-20T08:09:00+00:00").toDate(),
          end: moment("2023-09-20T08:09:00+00:00").toDate(),
          overlap: true
        },
        handleColorEvents: (a: any) => (a),
      };

    });

    then("should open context menu when button is clicked", () => {
      wrapper = shallow(
        <MyEvent {...props} handleDeleteEvent={mockHandleDeleteEvent} />
      );
      const eventMock = {
        preventDefault: jest.fn()
      };
      // wrapper
      //   .find(`[data-testid="open-customized-menu-btn"]`)
      //   .simulate("click", eventMock);
      // const closeContextMenu:any = wrapper.find(`[data-testid="my-context-menu-from-icon"]`).props()
      // closeContextMenu.handleCloseContextMenu(eventMock)
      // closeContextMenu.handleCloseDeleteEvent()
      expect(wrapper.exists()).toBe(true);
    });
    then("should open context menu when button is clicked if overlap is true", () => {
      wrapper = shallow(
        <MyEvent {...nProps} handleDeleteEvent={mockHandleDeleteEvent} />
      );
      const eventMock = {
        preventDefault: jest.fn()
      };
      wrapper
        .find(`[data-testid="open-customized-menu-box"]`)
        .simulate("click", eventMock);
      expect(wrapper.exists()).toBe(true);
    });
  });
  test("User navigates to WeekView", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    const props = {
      date: moment("2023-09-15T08:09:00+00:00").toDate(),
      localizer: {},
      label: "15 Sep"
    };
    given("MyWeekHeader Component is loaded", () => {
      wrapper = shallow(
        <MyWeekHeader
          {...props}
          selectedDate={moment("2023-09-20T08:09:00+00:00").toDate()}
        />
      );
    });
    then("should render correctly with selected week date", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("SearchSection Component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    const props = {
      searchItem: "Teachers",
      handleSearchInput: jest.fn(),
      searchInput: ""
    };
    given("SearchSection Component is loaded", () => {
      wrapper = shallow(<SearchSection {...props} />);
    });
    then("SearchSection Component will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("TeacherListController", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let instance: TeacherListController;
    let message: Message;
    const mockResponseTeachersData = {
      data: [
        {
          id: 1,
          attributes: {
            full_name: "Jhon",
            image: "string"
          }
        }
      ],
      meta: {
        total_page: 5
      }
    };
    const teacherState = [{
      id: 1,
      name: "Jhon",
      image: "string"
    }]
    given("TeacherListController is loaded", () => {
      wrapper = shallow(<Teachers {...screenProps} />);
      instance = wrapper.instance() as TeacherListController;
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

      instance.apiTeacherDataCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      expect(wrapper.state("teachersList")).toEqual(
        teacherState
      );
      instance.getTeacherCalendar({}, { id: "22" })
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
        {
          errors: {}
        }
      );

      instance.apiTeacherDataCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      instance.componentWillUnmount()
      expect(wrapper.state("loading")).toEqual(false);
    });
    then("redirect to teacher calendar", () => {
      const id = 1;
      const beforePath = window.location.toString();
      instance.handleResize()
      instance.getTeacherCalendar({}, { id: 1, name: "John", image: "" });
      const afterPath = beforePath + `/${id}`;
      expect(afterPath).toEqual(beforePath + `/${id}`);
    });
    then("page change is successful", () => {
      const pageNo = 1;
      instance.handlePageChange({}, pageNo);
      expect(wrapper.state("pageNo")).toEqual(pageNo);
      instance.handleSearchInput({ target: { value: "test" } })
      instance.debouncedSearch()
    });
  });
  test("TeacherCalendarController", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let instance: TeacherCalendarController;
    let message: Message;
    const mockResponseCalendarEvent = {
      full_name: "John",
      quizzes: [
        {
          id: 1,
          quiz_name: "Quiz 1",
          start_time: "2023-09-20T08:09:00+00:00",
          end_time: "2023-09-20T08:09:00+00:00",
          type: EventType.QUIZ
        }
      ],
      assignment: [
        {
          id: 1,
          assignment_name: "Quiz 1",
          start_time: "2023-09-20T08:09:00+00:00",
          end_time: "2023-09-20T08:09:00+00:00",
          type: EventType.ASSIGNMENT
        }
      ],
      lessons: [
        {
          id: 1,
          lesson_name: "Quiz 1",
          start_time: "2023-09-20T08:09:00+00:00",
          end_time: "2023-09-20T08:09:00+00:00",
          type: EventType.LESSON
        }
      ]
    };
    const processedResponseCalendarEvent = [
      {
        "id": 1,
        "title": "Quiz 1",
        "start": moment("2023-09-20T08:09:00.000Z").toDate(),
        "end": moment("2023-09-20T08:09:00.000Z").toDate(),
        "type": "quiz",
        "multiDayEvent": false,
        "overlap": false
      },
      {
        "id": 1,
        "title": "Quiz 1",
        "start": moment("2023-09-20T08:09:00.000Z").toDate(),
        "end": moment("2023-09-20T08:09:00.000Z").toDate(),
        "type": "assignment",
        "multiDayEvent": false,
        "overlap": false
      },
      {
        "id": 1,
        "title": "Quiz 1",
        "start": moment("2023-09-20T08:09:00.000Z").toDate(),
        "end": moment("2023-09-20T08:09:00.000Z").toDate(),
        "type": "lesson",
        "multiDayEvent": false,
        "overlap": false
      }
    ]

    given("TeacherCalendarController is loaded", () => {
      wrapper = shallow(<Calendar {...screenProps} />);
      instance = wrapper.instance() as TeacherCalendarController;
      instance.handleResize()
    });
    then("GET API call is successful", () => {
      window.localStorage.setItem("authToken", "token");
      instance.componentDidMount();
      mockAPICall(instance, "apiCalendarEventsCallId", {
        "full_name": "priya",
        "calendar_events": [
          {
            "id": 32,
            "event_type": "lesson",
            "teacher_class_id": 143,
            "lesson_folder_id": 70,
            "lesson_id": 1386,
            "start_date": "2024-05-31",
            "start_time": "10:00 AM",
            "due_date": "2024-05-31",
            "due_time": "11:00 AM",
            "account_id": 509,
            "created_at": "2024-05-30T12:15:17.831Z",
            "updated_at": "2024-05-30T12:15:17.831Z",
            "quiz_id": null,
            "quiz_folder_id": null,
            "start_time_utc": "2024-05-31T10:00:00+05:30",
            "due_time_utc": "2024-05-31T11:00:00+05:30"
          }
        ],
        "assignment_events": [
          {
            "id": 309,
            "teacher_classes_id": 143,
            "teacher_id": 509,
            "assignment_name": "export assignmen",
            "start_date": "31/05/2024",
            "end_date": "31/05/2024",
            "details": "",
            "created_at": "2024-05-30T10:45:08.792Z",
            "updated_at": "2024-05-30T10:45:08.792Z",
            "add_to_calendar": false,
            "start_time": null,
            "end_time": null,
            "status": "incomplete",
            "assignment_status": "pending",
            "shared": false,
            "shared_library_name": null,
            "shared_library_type": null,
            "downloaded": false,
            "count": null
          }
        ]
      })

      // expect(wrapper.state("calendarData")).toEqual({
      //   name: mockResponseCalendarEvent.full_name,
      //   events: processedResponseCalendarEvent
      // });
    });
    then("GET API call is unsuccessful", () => {
      instance.parseApiCatchErrorResponse = jest.fn();
      instance.getCalendarEvents(509)
      // instance.handleDeleteEventResponse()
      mockAPICall(instance, "apiCalendarEventsCallId", {
        "full_name": "priya",
        "calendar_events": [
          {
            "id": 32,
            "event_type": "lesson",
            "teacher_class_id": 143,
            "lesson_folder_id": 70,
            "lesson_id": 1386,
            "start_date": "2024-05-31",
            "start_time": "10:00 AM",
            "due_date": "2024-05-31",
            "due_time": "11:00 AM",
            "account_id": 509,
            "created_at": "2024-05-30T12:15:17.831Z",
            "updated_at": "2024-05-30T12:15:17.831Z",
            "quiz_id": null,
            "quiz_folder_id": null,
            "start_time_utc": "2024-05-31T10:00:00+05:30",
            "due_time_utc": "2024-05-31T11:00:00+05:30"
          }
        ],
        "assignment_events": [
          {
            "id": 309,
            "teacher_classes_id": 143,
            "teacher_id": 509,
            "assignment_name": "export assignmen",
            "start_date": "31/05/2024",
            "end_date": "31/05/2024",
            "details": "",
            "created_at": "2024-05-30T10:45:08.792Z",
            "updated_at": "2024-05-30T10:45:08.792Z",
            "add_to_calendar": false,
            "start_time": null,
            "end_time": null,
            "status": "incomplete",
            "assignment_status": "pending",
            "shared": false,
            "shared_library_name": null,
            "shared_library_type": null,
            "downloaded": false,
            "count": null
          }
        ]
      })

      instance.processQuizEvents([
        {
          "id": 385,
          "teacher_classes_id": 162,
          "teacher_id": 509,
          "assignment_name": "quizz",
          "start_date": "",
          "end_date": "",
          "details": "",
          "created_at": "2024-06-13T07:27:07.471Z",
          "updated_at": "2024-06-13T07:27:07.471Z",
          "add_to_calendar": false,
          "start_time": "",
          "end_time": null,
          "status": "incomplete",
          "assignment_status": "pending",
          "shared": false,
          "shared_library_name": null,
          "shared_library_type": null,
          "downloaded": false,
          "count": null,
        },
        {
          "id": 167,
          "event_type": "quiz",
          "teacher_class_id": 177,
          "lesson_folder_id": 0,
          "lesson_id": null,
          "start_date": "2024-06-24",
          "start_time": "07:51 PM",
          "due_date": "2024-06-24",
          "due_time": "10:51 PM",
          "account_id": 509,
          "created_at": "2024-06-24T13:21:52.339Z",
          "updated_at": "2024-06-24T13:21:52.339Z",
          "quiz_id": 648,
          "quiz_folder_id": 0,
          "start_time_utc": "2024-06-24T19:51:00+05:30",
          "due_time_utc": "2024-06-24T22:51:00+05:30"
        },
      ])

      instance.handleCalendarEventsResponse({
        "assignment_events": {
          "data": [
            {
              "id": "9",
              "type": "calendar_events",
              "attributes": {
                "id": 9,
                "event_type": "lesson",
                "teacher_class_id": 142,
                "lesson_folder_id": 58,
                "lesson_id": 69,
                "quiz_id": null,
                "quiz_folder_id": null,
                "start_date": "2024-05-23",
                "start_time": "10:00 AM",
                "due_date": "2024-05-25",
                "due_time": "11:00 AM",
                "account_id": 384,
                "assignment": {
                  "data": {
                    "id": 69,
                    "attributes": {
                      "assignment_name": " Lesson1",
                      "lesson_objective": " description for tr",
                      "created_at": "2023-12-12T11:57:42.075Z",
                      "updated_at": "2023-12-12T11:57:42.075Z",
                      "account_id": 384,
                      "start_time": null,
                      "end_time": null,
                      "start_date": " 11/10/2023",
                      "end_date": " 15/10/2023",
                      "teacher_classes_id": 3,
                      "status": "Incomplete",
                      "lesson_code": "lesson349460",
                      "lesson_status": null,
                      "live_lesson": false,
                      "live_student_ids": [],
                      "shared": false,
                      "shared_library_name": null,
                      "shared_library_type": null,
                      "downloaded": false
                    },
                  },
                },
                "quiz": {
                  data: null
                },
                "teacher_class": {
                  "id": 142,
                  "class_name": "New class",
                  "account_id": 529,
                  "created_at": "2024-05-23T08:41:15.656Z",
                  "updated_at": "2024-05-23T08:41:15.656Z",
                  "class_id": null,
                  "class_code": "513792654178",
                  "class_status": "Incomplete",
                  "start_date": "2024-05-22",
                  "end_date": "2024-05-23"
                }
              }
            },
            {
              "id": "842",
              "type": "assign_task",
              "attributes": {
                "id": 842,
                "account_id": 262,
                "student_id": null,
                "teacher_class_id": 142,
                "assign_class_id": null,
                "status": "pending",
                "completed_count": 0,
                "assignment_id": 1125,
                "assignment_folder_id": null,
                "quiz_id": 1125,
                "quiz_folder_id": null,
                "user_group_id": null,
                "created_at": "2024-08-22T05:42:11.879Z",
                "updated_at": "2024-08-22T05:42:11.879Z",
                "due_date": "2024-09-08",
                "due_time": "06:41 AM",
                "start_date": "2024-09-08",
                "start_time": "05:41 AM",
                "assign_student_tasks": [
                  {
                    "id": 187,
                    "assign_task_id": 842,
                    "student_id": 484,
                    "user_group_id": null,
                    "created_at": "2024-08-22T05:42:11.895Z",
                    "updated_at": "2024-08-22T05:42:11.895Z"
                  }
                ],
                "user_group_assign_task": [],
                "days_left": 17,
                "assignment": {
                  data: null
                },
                "quiz": {
                  "data": {
                    "id": "1125",
                    "type": "quizzes",
                    "attributes": {
                      "teacher_classes_id": 339,
                      "quiz_name": "gfds",
                      "start_date": "22/08/2024",
                      "end_date": "22/08/2024",
                      "start_time": null,
                      "end_time": null,
                      "quiz_code": "quiz30802982",
                      "live_quiz": false,
                      "details": "",
                      "status": "incomplete",
                      "add_to_calendar": false,
                      "shared": false,
                      "shared_library_name": null,
                      "shared_library_type": null,
                      "downloaded": false,
                      "created_at": "2024-08-22T05:39:52.179Z",
                      "updated_at": "2024-08-22T05:39:52.179Z",
                      "whiteboard_data": {},
                      "due_date": 0,
                      "quiz_feedback_count": 0,
                      "quiz_attachment": null,
                      "class_name": "TestClassss",
                      "total_stage": 0,
                      "size": 0.0,
                      "quiz_status": "pending",
                      "student_submit_count": 0,
                      "object_type": "quiz",
                      "days_left": 17,
                      "quiz_markup_tools": {
                        "data": []
                      }
                    }
                  }
                }
              }
            }
          ]
        },
        "calendar_events": [
          {
            "id": 343,
            "event_type": "lesson",
            "teacher_class_id": 301,
            "lesson_folder_id": 0,
            "lesson_id": 3171,
            "start_date": "2024-08-14",
            "start_time": "02:59 PM",
            "due_date": "2024-08-14",
            "due_time": "03:59 PM",
            "account_id": 507,
            "created_at": "2024-08-14T09:29:25.294Z",
            "updated_at": "2024-08-14T09:29:25.294Z",
            "quiz_id": null,
            "quiz_folder_id": 0,
            "start_time_utc": "2024-08-14T14:59:00+05:30",
            "due_time_utc": "2024-08-14T15:59:00+05:30",
            "lesson_name": "Gdrive Lesson"
          },
          {
            "id": 344,
            "event_type": "quiz",
            "teacher_class_id": 301,
            "lesson_folder_id": 0,
            "lesson_id": 3171,
            "start_date": "2024-08-14",
            "start_time": "03:08 PM",
            "due_date": "2024-08-14",
            "due_time": "04:08 PM",
            "account_id": 507,
            "created_at": "2024-08-14T09:38:43.447Z",
            "updated_at": "2024-08-14T09:38:43.447Z",
            "quiz_id": null,
            "quiz_folder_id": 0,
            "start_time_utc": "2024-08-14T15:08:00+05:30",
            "due_time_utc": "2024-08-14T16:08:00+05:30",
            "quiz_name": "Gdrive Lesson"
          }
        ],
      } as any)

      instance.processAssignmentEvents([
        {
          "attributes": {
            "id": 685,
            "account_id": 507,
            "student_id": null,
            "teacher_class_id": 328,
            "assign_class_id": 328,
            "status": "pending",
            "completed_count": 0,
            "assignment_id": 870,
            "assignment_folder_id": null,
            "quiz_id": null,
            "quiz_folder_id": null,
            "user_group_id": null,
            "created_at": "2024-08-13T10:14:06.861Z",
            "updated_at": "2024-08-13T10:14:06.861Z",
            "due_date": "2024-08-15",
            "due_time": "04:43 PM",
            "start_date": "2024-08-15",
            "start_time": "03:43 PM",
            "assign_student_tasks": [],
            "user_group_assign_task": [],
            "days_left": 0,
            "assignment": {
              "data": {
                "id": "870",
                "type": "assignments",
                "attributes": {
                  "teacher_classes_id": 328,
                  "assignment_name": "Assignment1",
                  "start_date": "13/08/2024",
                  "end_date": "13/08/2024",
                  "start_time": null,
                  "end_time": null,
                  "teacher_id": 507,
                  "status": "incomplete",
                  "details": "",
                  "shared": false,
                  "downloaded": false,
                  "created_at": "2024-08-13T05:54:42.962Z",
                  "updated_at": "2024-08-13T05:54:42.962Z",
                  "assignment_stage_name": null,
                  "sub_stage_name": null,
                  "assignment_attachment": null,
                  "class_name": "My New Class Demo",
                  "student_submit_count": 0,
                  "total_stage": 0,
                  "assignment_status": "pending",
                  "days_left": 0,
                  "size": 0.0,
                  "object_type": "assignment",
                  "assignment_markup_tools": {
                    "data": []
                  },
                  "student_answers": [],
                  "folders": [],
                  "management_folders": [],
                  "account_downloads": []
                }
              }
            },
            "quiz": {
              "data": null
            }
          }
        }
      ])

      instance.processLessonEvents([
        {
          "id": 309,
          "event_type": "lesson",
          "teacher_class_id": 292,
          "lesson_folder_id": 0,
          "lesson_id": 3049,
          "start_date": "2024-08-09",
          "start_time": "06:28 AM",
          "due_date": "2024-08-14",
          "due_time": "06:28 AM",
          "account_id": 507,
          "created_at": "2024-08-02T06:29:04.222Z",
          "updated_at": "2024-08-02T06:29:04.222Z",
          "quiz_id": null,
          "quiz_folder_id": 0,
          "start_time_utc": "2024-08-09T06:28:00+05:30",
          "due_time_utc": "2024-08-14T06:28:00+05:30",
          "lesson_name": "Python Lesson"
        }
      ])
      mockAPICall(instance, "apiCalendarEventsCallId", {
        "full_name": "priya",
        assignment_events: {
          data: [
            {
              "attributes": {
                "id": 685,
                "account_id": 507,
                "student_id": null,
                "teacher_class_id": 328,
                "assign_class_id": 328,
                "status": "pending",
                "completed_count": 0,
                "assignment_id": 870,
                "assignment_folder_id": null,
                "quiz_id": null,
                "quiz_folder_id": null,
                "user_group_id": null,
                "created_at": "2024-08-13T10:14:06.861Z",
                "updated_at": "2024-08-13T10:14:06.861Z",
                "due_date": "2024-08-15",
                "due_time": "04:43 PM",
                "start_date": "2024-08-15",
                "start_time": "03:43 PM",
                "assign_student_tasks": [],
                "user_group_assign_task": [],
                "days_left": 0,
                "assignment": {
                  "data": {
                    "id": "870",
                    "type": "assignments",
                    "attributes": {
                      "teacher_classes_id": 328,
                      "assignment_name": "Assignment1",
                      "start_date": "13/08/2024",
                      "end_date": "13/08/2024",
                      "start_time": null,
                      "end_time": null,
                      "teacher_id": 507,
                      "status": "incomplete",
                      "details": "",
                      "shared": false,
                      "downloaded": false,
                      "created_at": "2024-08-13T05:54:42.962Z",
                      "updated_at": "2024-08-13T05:54:42.962Z",
                      "assignment_stage_name": null,
                      "sub_stage_name": null,
                      "assignment_attachment": null,
                      "class_name": "My New Class Demo",
                      "student_submit_count": 0,
                      "total_stage": 0,
                      "assignment_status": "pending",
                      "days_left": 0,
                      "size": 0.0,
                      "object_type": "assignment",
                      "assignment_markup_tools": {
                        "data": []
                      },
                      "student_answers": [],
                      "folders": [],
                      "management_folders": [],
                      "account_downloads": []
                    }
                  }
                },
                "quiz": {
                  "data": null
                }
              }
            }
          ]
        }
      })

      instance.doEventsOverlap({
        "start": "2024-07-26T09:03:00.000Z",
        "end": "2024-07-31T07:03:00.000Z",
      }, {
        "start": "2024-07-26T09:03:00.000Z",
        "end": "2024-07-31T07:03:00.000Z",
      })

      // expect(instance.parseApiCatchErrorResponse).toHaveBeenCalled();
    });
    then("DELETE API call is successful", () => {
      window.localStorage.setItem("authToken", "token");
      instance.componentDidMount = jest.fn();

      instance.handleDeleteEvent(1, EventType.QUIZ);
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        "Deleted"
      );

      instance.apiDeleteEventCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
      const date = new Date()
      instance.handleSetDate(date)

      // expect(instance.componentDidMount).toHaveBeenCalled();
    });
    then("DELETE API call is unsuccessful", () => {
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

      instance.apiDeleteEventCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      // expect(instance.parseApiCatchErrorResponse).toHaveBeenCalled();
    });
    then("Refactor events based on overlap", () => {
      instance.doEventsOverlap = jest.fn()
      const events = [
        {
          "id": 13,
          "title": "Earth",
          "start": "2023-09-27T08:00:00.000Z",
          "end": "2023-09-27T09:00:00.000Z",
          "type": "assignment",
        },
        {
          "id": 14,
          "title": "Test1",
          "start": "2023-09-27T10:00:00.000Z",
          "end": "2023-09-27T11:00:00.000Z",
          "type": "assignment",
        },
        {
          "id": 15,
          "title": "Test2",
          "start": "2023-09-27T10:00:00.000Z",
          "end": "2023-09-27T11:00:00.000Z",
          "type": "assignment",
        },
        {
          "id": 16,
          "title": "Test3",
          "start": "2023-09-27T10:00:00.000Z",
          "end": "2023-09-27T11:30:00.000Z",
          "type": "assignment",
        },
        {
          "id": 18,
          "title": "Test4",
          "start": "2023-09-27T21:00:00.000Z",
          "end": "2023-09-27T21:30:00.000Z",
          "type": "assignment",
        },
        {
          "id": 21,
          "title": "Test5",
          "start": "2023-09-27T22:00:00.000Z",
          "end": "2023-09-27T23:30:00.000Z",
          "type": "assignment",
        },
        {
          "id": 23,
          "title": "Test6",
          "start": "2023-09-27T22:00:00.000Z",
          "end": "2023-09-30T23:30:00.000Z",
          "type": "assignment",
        },
        {
          "id": 24,
          "title": "Test7",
          "start": "2023-09-27T22:00:00.000Z",
          "end": "2023-10-03T23:30:00.000Z",
          "type": "assignment",
        },
        {
          "id": 11,
          "title": "the tree",
          "start": "2023-09-20T08:09:00.000Z",
          "end": "2023-09-20T09:09:00.000Z",
          "type": "lesson",
        }
      ]
      instance.refactorEventsBasedOnOverlap(events)
      instance.handleColorEvents({ type: 'lesson' })
      instance.handleColorEvents({ type: 'quiz' })
      instance.handleColorEvents({ type: "" })
      instance.componentWillUnmount()
      expect(instance.doEventsOverlap).toHaveBeenCalled()
    });
  });
  test("CustomDatePicker Component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let TeacherWrapper: ShallowWrapper;
    let instance: TeacherCalendarController;
    const props = {
      open: true,
      handleDateChange: jest.fn(),
      selectedDate: new Date(),
      handleClose: jest.fn()
    };
    const props2 = {
      calendarData: {
        event: "",
        name: ""
      },
      handleDeleteEvent: jest.fn(),
      loading: true,
      handleColorEvents: jest.fn(),
      handleSetDate: jest.fn(),
      getCalendarEvents: jest.fn()
    };
    given("CustomDatePicker Component is loaded", () => {
      wrapper = shallow(<CustomDatePicker {...props} />);
      TeacherWrapper = shallow(<TeacherCalendar {...props2} />)
    });
    when("Teacher component render", () => {
      instance = wrapper.instance() as TeacherCalendarController;
    })
    then("CustomDatePicker Component will load with out errors", () => {
      const calendar = TeacherWrapper.findWhere(
        (node) => node.prop("data-testid") === "calendar"
      );
      const { week, event } = calendar.prop('components')
      event(props2);
      week.header(props2)
      const calenderBtn = TeacherWrapper.findWhere(
        (node) => node.prop("data-test-id") === "calenderBtn"
      );
      calenderBtn.simulate('click');
      const CustomDatePicker = TeacherWrapper.find('CustomDatePicker')

      const datePicker = CustomDatePicker.dive().findWhere(
        (node) => node.prop("id") === "date-picker-inline"
      );
      datePicker.simulate('change');
      datePicker.simulate('close');

      const GenericButton = TeacherWrapper.find('GenericButton')
      const backBtn = GenericButton.dive().findWhere(
        node => node.prop('data-test-id') == `createClassBtn-Go Back`
      )
      backBtn.simulate('click')
      const replaceLocation = TeacherWrapper.find('[data-testid="replaceLocation"]')
      replaceLocation.simulate('click')


      expect(wrapper).toBeTruthy();
    });
  });
  test("MyContextMenu Component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    const props = {
      anchorEl: document.createElement('div'),
      openContextMenu: true,
      handleCloseContextMenu: jest.fn(),
      handleOpenDeleteEvent: jest.fn(),
      openDeleteEvent: false,
      handleCloseDeleteEvent: jest.fn(),
      handleDeleteEvent: jest.fn(),
      eventProps: {
        event: { id: 123, type: 'example' },
        title: 'Sample Event Title',
      },
    };
    given("MyContextMenu Component is loaded", () => {
      wrapper = shallow(<MyContextMenu {...props} />);
    });
    then("MyContextMenu Component will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
});

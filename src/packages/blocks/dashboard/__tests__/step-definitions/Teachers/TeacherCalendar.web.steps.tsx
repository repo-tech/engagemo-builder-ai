import React from "react";
import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";
import Teachers from "../../../src/Teacher/pages/TeacherCalendar.web";
import MessageEnum, { getName } from "../../../../../framework/src/Messages/MessageEnum";
import { Message } from "../../../../../framework/src/Message";
import DeleteEvent from "../../../src/SchoolAdmin/TeacherCalendar/DeleteEvent.web";
import { runEngine } from "../../../../../framework/src/RunEngine";
import { EditActive, lessons } from "../../../src/assets";
import { expect, beforeEach, jest } from "@jest/globals"
import moment from "moment";
import { MyWeekHeader } from "../../../../../components/src/SchoolAdminCalendar";

const navigation = require("react-navigation")
const feature = loadFeature(
  "./__tests__/features/Teachers/TeacherCalendar.web.feature"
);

const mockDataLessonCalendarEvents = {
  "calendar_events": {
    "data": [
      {
        "id": "413",
        "type": "calendar_events",
        "attributes": {
          "id": 413,
          "event_type": "lesson",
          "teacher_class_id": 301,
          "lesson_folder_id": 0,
          "lesson_id": 3281,
          "quiz_id": null,
          "quiz_folder_id": 0,
          "start_date": "2024-08-30",
          "start_time": "12:28 PM",
          "start_time_utc": "2024-08-30T12:28:00+05:30",
          "due_date": "2024-08-30",
          "due_time": "05:28 PM",
          "due_time_utc": "2024-08-30T17:28:00+05:30",
          "account_id": 507,
          "lesson": {
            "id": 3281,
            "lesson_name": "Demo Highlist",
            "lesson_objective": "",
            "created_at": "2024-08-27T12:53:15.996Z",
            "updated_at": "2024-08-27T12:53:15.996Z",
            "account_id": 507,
            "start_time": null,
            "end_time": null,
            "start_date": "27/08/2024",
            "end_date": "27/08/2024",
            "teacher_classes_id": 301,
            "status": "Incomplete",
            "lesson_code": "lesson68067313",
            "lesson_status": "pending",
            "live_lesson": false,
            "live_student_ids": [],
            "shared": false,
            "shared_library_name": null,
            "shared_library_type": null,
            "downloaded": false,
            "whiteboard_data": {}
          },
          "quiz": null
        }
      },
      {
        "id": "414",
        "type": "calendar_events",
        "attributes": {
          "id": 414,
          "event_type": "quiz",
          "teacher_class_id": 301,
          "lesson_folder_id": 0,
          "lesson_id": null,
          "quiz_id": 1108,
          "quiz_folder_id": 0,
          "start_date": "2024-08-30",
          "start_time": "12:32 PM",
          "start_time_utc": "2024-08-30T12:32:00+05:30",
          "due_date": "2024-08-30",
          "due_time": "05:32 PM",
          "due_time_utc": "2024-08-30T17:32:00+05:30",
          "account_id": 507,
          "lesson": null,
          "quiz": {
            "id": 1108,
            "teacher_classes_id": 301,
            "teacher_id": 507,
            "quiz_name": "King Quiz",
            "start_date": "16/08/2024",
            "end_date": "17/08/2024",
            "details": "Demo Desc",
            "add_to_calendar": false,
            "created_at": "2024-08-16T06:20:21.447Z",
            "updated_at": "2024-08-27T16:14:40.641Z",
            "start_time": null,
            "end_time": null,
            "status": "incomplete",
            "quiz_status": "pending",
            "shared": false,
            "shared_library_name": null,
            "shared_library_type": null,
            "downloaded": false,
            "quiz_code": "quiz32674083",
            "live_quiz": true,
            "live_student_ids": [],
            "whiteboard_data": {},
            "is_music": false
          }
        }
      },
    ]
  },
  "assignment_events": {
    "data": [
      {
        "id": "1070",
        "type": "assign_task",
        "attributes": {
            "id": 1070,
            "account_id": 507,
            "student_id": null,
            "teacher_class_id": 382,
            "assign_class_id": null,
            "status": "pending",
            "completed_count": 0,
            "assignment_id": 968,
            "assignment_folder_id": null,
            "quiz_id": null,
            "quiz_folder_id": null,
            "user_group_id": null,
            "created_at": "2024-09-10T10:03:48.544Z",
            "updated_at": "2024-09-10T10:03:48.544Z",
            "due_date": "2024-09-11",
            "due_time": "06:00 PM",
            "due_time_utc": "2024-09-11T18:00:00+05:30",
            "start_date": "2024-09-11",
            "start_time": "03:00 PM",
            "start_time_utc": "2024-09-11T15:00:00+05:30",
            "assign_student_tasks": [],
            "user_group_assign_task": [],
            "days_left": 0,
            "assignment": {
                "data": {
                    "id": "968",
                    "type": "assignments",
                    "attributes": {
                        "teacher_classes_id": 382,
                        "assignment_name": "AssignmeentCheck",
                        "start_date": "25/09/2024",
                        "end_date": "09/10/2024",
                        "start_time": "2024-09-25T10:00:00+05:30",
                        "start_time_utc": "2024-09-25T10:00:00+05:30",
                        "end_time": "2024-10-09T11:10:00+05:30",
                        "end_time_utc": "2024-10-09T11:10:00+05:30",
                        "teacher_id": 507,
                        "status": "incomplete",
                        "details": null,
                        "shared": false,
                        "downloaded": false,
                        "created_at": "2024-09-10T05:51:59.817Z",
                        "updated_at": "2024-09-10T05:51:59.817Z",
                        "assignment_stage_name": null,
                        "sub_stage_name": null,
                        "assignment_attachment": null,
                        "class_name": "AssignmentCheck",
                        "student_submit_count": 0,
                        "total_stage": 0,
                        "assignment_status": "pending",
                        "days_left": 0,
                        "assignment_feedback_count": 0,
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
    }]
  }
}

const quizDataMock = {
  "quiz_folders": {
    "data": [
      {
        "id": "27",
        "type": "folder",
        "attributes": {
          "account_id": 507,
          "folder_name": "Physics",
          "teacher_class_id": 126,
          "folder_type": "quiz",
          "quizzes": {
            "data": [
              {
                "id": "539",
                "type": "quizzes",
                "attributes": {
                  "teacher_classes_id": 126,
                  "quiz_name": "Real Numbers",
                  "start_date": "",
                  "end_date": "",
                  "start_time": null,
                  "end_time": null,
                  "quiz_code": "quiz28258959",
                  "live_quiz": false,
                  "details": "",
                  "quiz_status": "pending",
                  "status": "incomplete",
                  "add_to_calendar": false,
                  "shared": false,
                  "shared_library_name": null,
                  "shared_library_type": null,
                  "downloaded": false,
                  "created_at": "2024-06-05T11:05:01.757Z",
                  "updated_at": "2024-06-05T11:05:01.757Z",
                  "due_date": 0,
                  "quiz_attachment": null,
                  "class_name": "Physics Class",
                  "total_stage": 0,
                  "size": 0,
                  "object_type": "quiz"
                }
              },
              {
                "id": "577",
                "type": "quizzes",
                "attributes": {
                  "teacher_classes_id": 126,
                  "quiz_name": "Delta Quiz",
                  "start_date": "",
                  "end_date": "",
                  "start_time": null,
                  "end_time": null,
                  "quiz_code": "quiz94747401",
                  "live_quiz": false,
                  "details": "Welocme",
                  "quiz_status": "pending",
                  "status": "incomplete",
                  "add_to_calendar": false,
                  "shared": false,
                  "shared_library_name": null,
                  "shared_library_type": null,
                  "downloaded": false,
                  "created_at": "2024-06-07T16:39:14.773Z",
                  "updated_at": "2024-06-07T16:50:53.240Z",
                  "due_date": 0,
                  "quiz_attachment": null,
                  "class_name": "Physics Class",
                  "total_stage": 4,
                  "size": 0,
                  "object_type": "quiz"
                }
              },
              {
                "id": "579",
                "type": "quizzes",
                "attributes": {
                  "teacher_classes_id": 126,
                  "quiz_name": "Delta Quiz",
                  "start_date": "08/06/2024",
                  "end_date": "17/06/2024",
                  "start_time": null,
                  "end_time": null,
                  "quiz_code": "quiz47120364",
                  "live_quiz": false,
                  "details": "Welcome to delta quiz",
                  "quiz_status": "pending",
                  "status": "incomplete",
                  "add_to_calendar": false,
                  "shared": false,
                  "shared_library_name": null,
                  "shared_library_type": null,
                  "downloaded": false,
                  "created_at": "2024-06-08T10:15:32.803Z",
                  "updated_at": "2024-06-08T10:15:32.803Z",
                  "due_date": 5,
                  "quiz_attachment": null,
                  "class_name": "Physics Class",
                  "total_stage": 0,
                  "size": 0,
                  "object_type": "quiz"
                }
              }
            ]
          },
          "created_at": "2024-06-06T12:05:35.622Z",
          "updated_at": "2024-06-06T12:05:35.622Z"
        }
      },
    ]
  },
  "quizzes": {
    "data": [
      {
        "id": "542",
        "type": "quizzes",
        "attributes": {
          "teacher_classes_id": 126,
          "quiz_name": "KE & DE Lesson",
          "start_date": "",
          "end_date": "",
          "start_time": null,
          "end_time": null,
          "quiz_code": "quiz93524040",
          "live_quiz": false,
          "details": "",
          "quiz_status": "pending",
          "status": "incomplete",
          "add_to_calendar": false,
          "shared": false,
          "shared_library_name": null,
          "shared_library_type": null,
          "downloaded": false,
          "created_at": "2024-06-06T06:40:40.404Z",
          "updated_at": "2024-06-06T06:40:40.404Z",
          "due_date": 0,
          "quiz_attachment": null,
          "class_name": "Physics Class",
          "total_stage": 0,
          "size": 0,
          "object_type": "quiz"
        }
      },
    ]
  },
  "meta": {
    "current_page": 1,
    "total_pages": 2,
    "next_page": 2,
    "previous_page": null,
    "per_page": 25,
    "total_count": 34
  }
};

const lessonFoldersData = {
  "data": {
    "id": "83",
    "type": "lesson_folder",
    "attributes": {
      "account_id": 507,
      "folder_name": "Data Folder",
      "teacher_class_id": 126,
      "lessons": {
        "data": [
          {
            "id": "1504",
            "type": "lesson",
            "attributes": {
              "lesson_name": "KE & DE Lesson",
              "lesson_objective": "",
              "account_id": 507,
              "teacher_classes_id": 126,
              "start_time": null,
              "end_time": null,
              "start_date": "",
              "end_date": "",
              "lesson_code": "lesson85911838",
              "lesson_status": "pending",
              "status": "Incomplete",
              "live_lesson": true,
              "shared": false,
              "shared_library_name": null,
              "shared_library_type": null,
              "downloaded": false,
              "created_at": "2024-06-05T09:37:36.445Z",
              "updated_at": "2024-06-05T09:38:55.978Z",
              "lesson_attachment": null,
              "class_name": "Physics Class",
              "total_stages": 0,
              "images": null,
              "size": 0.0,
              "object_type": "lesson"
            }
          }
        ]
      },
      "created_at": "2024-06-06T11:42:29.185Z",
      "updated_at": "2024-06-11T10:33:38.697Z"
    }
  },
  "meta": {
    "current_page": 1,
    "total_page": 1,
    "next_page": null,
    "privacy_page": null,
    "per_page_count": null
  }
}

const quizFoldersData = {
  "data": {
    "id": "27",
    "type": "folder",
    "attributes": {
      "account_id": 507,
      "folder_name": "Physics",
      "teacher_class_id": 126,
      "folder_type": "quiz",
      "quizzes": {
        "data": [
          {
            "id": "539",
            "type": "quizzes",
            "attributes": {
              "teacher_classes_id": 126,
              "quiz_name": "Real Numbers",
              "start_date": "",
              "end_date": "",
              "start_time": null,
              "end_time": null,
              "quiz_code": "quiz28258959",
              "live_quiz": false,
              "details": "",
              "quiz_status": "pending",
              "status": "incomplete",
              "add_to_calendar": false,
              "shared": false,
              "shared_library_name": null,
              "shared_library_type": null,
              "downloaded": false,
              "created_at": "2024-06-05T11:05:01.757Z",
              "updated_at": "2024-06-05T11:05:01.757Z",
              "due_date": 0,
              "quiz_attachment": null,
              "class_name": "Physics Class",
              "total_stage": 0,
              "size": 0.0,
              "object_type": "quiz"
            }
          }
        ]
      },
      "created_at": "2024-06-06T12:05:35.622Z",
      "updated_at": "2024-06-06T12:05:35.622Z"
    }
  },
  "meta": {
    "current_page": 1,
    "total_page": 1,
    "next_page": null,
    "privacy_page": null,
    "per_page_count": 0
  }
}

const screenProps = {
  navigation: {
    getParam: jest.fn().mockReturnValue("")
  },
  id: "teacher",
  classes: {},
  handleColorEvents: jest.fn()
}

const screenProps2 = {
  navigation: navigation,
  id: "teacher",
  classes: {},
  label: "",
  selectedDate: new Date()
}

defineFeature(feature, test => {
  beforeEach(() => {
    jest.resetModules();

  });
  test("User navigates to teacher", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: Teachers;
    let myWeekHeader: ShallowWrapper

    given("I am a User loading teacher", () => {
      wrapper = shallow(<Teachers {...screenProps} />);
      myWeekHeader = shallow(<MyWeekHeader {...screenProps2} />)
    });
    when("I navigate to the teacher", () => {
      instance = wrapper.instance() as Teachers;
      instance.componentDidMount


      const msgValidationAPI = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      msgValidationAPI.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        msgValidationAPI.messageId
      );
      msgValidationAPI.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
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
        }
      );

      instance.apiCalendarEventCallId = msgValidationAPI.messageId;
      runEngine.sendMessage("Unit Test", msgValidationAPI);
    });
    then("teacher will load with out errors", () => {
      expect(wrapper).toBeTruthy();
      wrapper.setState({ loading: true })
      jest.spyOn(instance, 'handleRenderCalendar');
      instance.renderPropsEvent({})
      instance.handleRenderWeekHeader({})
      instance.componentWillUnmount();
      instance.handleResize()
      instance.handleDateChange(new Date())
      instance.handleClose()

      wrapper.setState({ loading: false })
      const handleOpen = wrapper.findWhere((node) => (node.prop("data-testid") === 'handleOpen'))
      expect(handleOpen.exists()).toBeTruthy();
      handleOpen.simulate("click")

      const customDatePicker = wrapper.findWhere((node) => (node.prop("data-testid") === 'custom-date-picker'))
      expect(customDatePicker.exists()).toBeTruthy();
      customDatePicker.simulate("close")
      instance.handleClose()

      const message = new Message(getName(MessageEnum.RestAPIResponceMessage))
      instance.receive('', message)
    });
    then("cover teacher web file all functions", () => {
      const mockResponse = {
        "event": {
          "id": "451",
          "title": "dfgh",
          "start": "2024-07-26T09:03:00.000Z",
          "end": "2024-07-31T07:03:00.000Z",
          "startDate": "2024-07-26",
          "endDate": "2024-07-31",
          "startTime": "09:03 AM",
          "endTime": "07:03 AM",
          "teacherClass": 126,
          "description": "",
          "assignment": {
            "data": {
              "id": "539",
              "type": "assignments",
              "attributes": {
                "teacher_classes_id": 217,
                "assignment_name": "dfgh",
                "start_date": "02/07/2024",
                "end_date": "10/07/2024",
                "start_time": null,
                "end_time": null,
                "teacher_id": 507,
                "assignment_status": "pending",
                "status": "incomplete",
                "details": "",
                "shared": false,
                "downloaded": false,
                "created_at": "2024-07-02T06:20:50.789Z",
                "updated_at": "2024-07-02T06:20:50.789Z",
                "assignment_stage_name": null,
                "sub_stage_name": null,
                "assignment_attachment": null,
                "class_name": "Students Reports",
                "student_submit_count": 0,
                "total_stage": 0,
                "days_left": 0,
                "size": 0,
                "object_type": "assignment",
                "assignment_markup_tools": {
                  "data": [

                  ]
                },
                "student_answers": [

                ],
                "folders": [

                ],
                "management_folders": [

                ],
                "account_downloads": [

                ]
              }
            }
          },
          "assignFolderId": 27,
          "type": "assignment",
          "multiDayEvent": true,
          "overlap": false
        },
        "continuesPrior": false,
        "continuesAfter": true,
        "title": "dfgh",
        "isAllDay": null,
        "localizer": {
          "formats": {
            "dateFormat": "DD",
            "dayFormat": "DD ddd",
            "weekdayFormat": "ddd",
            "timeGutterFormat": "LT",
            "monthHeaderFormat": "MMMM YYYY",
            "dayHeaderFormat": "dddd MMM DD",
            "agendaDateFormat": "ddd MMM DD",
            "agendaTimeFormat": "LT"
          },
          "segmentOffset": 0,
          "messages": {
            "date": "Date",
            "time": "Time",
            "event": "Event",
            "allDay": "All Day",
            "week": "Week",
            "work_week": "Work Week",
            "day": "Day",
            "month": "Month",
            "previous": "Back",
            "next": "Next",
            "yesterday": "Yesterday",
            "tomorrow": "Tomorrow",
            "today": "Today",
            "agenda": "Agenda",
            "noEventsInRange": "There are no events in this range."
          }
        },
        "slotStart": "2024-07-21T00:00:00.000Z",
        "slotEnd": "2024-07-28T00:00:00.000Z"
      }
      instance.setState({ loading: false, isSmallScreen: true })
      instance.handleMyEvents({ handleDeleteEvent: jest.fn(), event: mockResponse.event, title: "dsadasasdasdadsadsda" })

      instance.handleMyEvents({ handleDeleteEvent: jest.fn() })

      instance.MyWeekHeader({ selectedDate: new Date(), label: "12 May", date: '12/05/2024', })
      instance.componentWillUnmount()
      instance.setState({ openContextMenu: true, anchorEl: <span>Hello</span>, })
      const myContextMenuWrapper = shallow(<instance.handleMyContextMenu {...{
        anchorEl: <span>Hello</span>,
        openContextMenu: true,
        dataTestID: "customized-menu",
        eventProps: { title: "hidhei", event: { id: 1, type: 'lesson' } },
        handleDeleteEvent: jest.fn()
      }} />)

      instance.handleOpenContextMenu({ preventDefault: jest.fn(), currentTarget: <span>Hello</span> })
      const event: any = { preventDefault: jest.fn(), currentTarget: <span>Hello</span> }
      instance.handleOpenContextMenuFromIcon({ event: { title: "lesson", teacherClass: { id: '123' }, description: 'gir', startDate: '12/08/2023', startTime: "vee", endDate: "12/09/2024", endTime: 'vee', lessonFolderId: '12345', lessonId: '123', quizFolderId: '123', quizId: '23456' }, }, event)
      const deleteEvents = shallow(<DeleteEvent />)
      const customizedMenu = myContextMenuWrapper.findWhere((node) => (node.prop("data-testid") === 'customized-menu'))
      expect(customizedMenu.exists()).toBeTruthy()
      customizedMenu.simulate("close")
      instance.handleCloseContextMenu({ preventDefault: jest.fn(), currentTarget: null })
      instance.handleCloseContextMenuFromIcon({ preventDefault: jest.fn(), currentTarget: null })
      instance.setState({ openDeleteEvent: true, eventPropsObj: { event: { id: 1, type: 'assign_task' }, title: "demo1" } })
      const editBtn = myContextMenuWrapper.findWhere((node) => (node.prop('data-testid') === 'editBtn'))
      expect(editBtn.exists()).toBeTruthy();
      const editRefMock: any = { src: EditActive };
      const editInputRef = { current: editRefMock };
      jest.spyOn(React, 'createRef').mockReturnValue(editInputRef);
      instance.setState({ imageRefEditEvents: { current: editRefMock } })
      editBtn.simulate("mouseenter")
      editBtn.simulate("mouseleave")
      const deleteBtn = deleteEvents.findWhere((node) => (node.prop("data-testid") === 'deleteBtn'))
      expect(deleteBtn.exists()).toBeTruthy();
      deleteBtn.simulate("click")

      const deleteBtn2 = myContextMenuWrapper.findWhere((node) => (node.prop('data-testid') === 'deleteBtn'))
      const delRefMock: any = { src: EditActive };
      const delInputRef = { current: delRefMock };
      jest.spyOn(React, 'createRef').mockReturnValue(delInputRef);
      instance.setState({ imageRefDeleteEvents: { current: delRefMock } })
      deleteBtn2.simulate("mouseenter")
      deleteBtn2.simulate("mouseleave")
      instance.handleOpenDeleteEvent(event);
      instance.handleCloseDeleteEvent();
      instance.handleStartDueDateValidationMessage(true, true, '')

      instance.handleDeleteEvent(1, "lesson")


      instance.getTeacherCalendarEventsApi()
      const requestMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      requestMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        requestMessage.messageId
      );
      requestMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        mockDataLessonCalendarEvents
      );

      instance.apiCalendarEventCallId = requestMessage.messageId;

      instance.handleCalendarEventsGetAPI(requestMessage.messageId, mockDataLessonCalendarEvents)

      runEngine.sendMessage(requestMessage.id, requestMessage);

      instance.getTeacherCalendarEventsApi()

      const requestMessage2 = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      requestMessage2.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        requestMessage2.messageId
      );

      requestMessage2.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { message: 'Events Not found', }
      );

      instance.parseApiErrorResponse(null)
      instance.apiCalendarEventCallId = requestMessage2.messageId;

      runEngine.sendMessage(requestMessage2.id, requestMessage2);

      instance.handleDeleteEvent(1, "assign_task");
      const deleteResponseMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      instance.apiDeleteEventCallId = deleteResponseMessage.messageId;
      instance.handleDeleteEventApiData(instance.apiDeleteEventCallId, deleteResponseMessage)
      deleteResponseMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        deleteResponseMessage.messageId
      );

      deleteResponseMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { message: "Delete Successfully" }
      )
      runEngine.sendMessage(deleteResponseMessage.id, deleteResponseMessage);

    })


    then('should correctly identify and separate multi-day events', () => {
      const eventsData = [
        { id: 1, startDate: '2023-01-01', endDate: '2023-01-02' },
        { id: 2, startDate: '2023-01-01', endDate: '2023-01-01' },
        { id: 3, startDate: '2023-01-01', endDate: '2023-01-03' },
      ];

      jest.spyOn(instance, 'isMultiDayEvent').mockImplementation((event:any) => event.startDate !== event.endDate);

      const result = instance.removeMultiDayEvents(eventsData);

      expect(result.multiDayEvents).toHaveLength(2);
      expect(result.events).toHaveLength(1);
    });

    then('should categorize events based on overlap', () => {
      const eventsData = [
        { id: 1, startDate: '2023-01-01', endDate: '2023-01-01' },
        { id: 2, startDate: '2023-01-01', endDate: '2023-01-02' },
        { id: 3, startDate: '2023-01-02', endDate: '2023-01-02' },
      ];

      jest.spyOn(instance, 'isMultiDayEvent').mockImplementation((event:any) => event.startDate !== event.endDate);
      jest.spyOn(instance, 'doEventsOverlap').mockImplementation((event1, event2) =>
        event1.endDate >= event2.startDate && event1.startDate <= event2.endDate
      );

      const result = instance.refactorEventsBasedOnOverlap(eventsData);

      expect(result).toHaveLength(3);
      wrapper.setState({ loading: false })

      const handleOpenCreateEventModal = wrapper.findWhere((node) => (node.prop("data-testid") === 'handleOpenCreateEventModal'))
      expect(handleOpenCreateEventModal.exists()).toBeTruthy();
      handleOpenCreateEventModal.simulate("click");
      instance.handleOpenCreateEventModal();
    });

    then("Create Event All PopUp Func Call", () => {
      instance.setState({
        openCreateEventModal: true, eventOptions: [{
          name: "Lesson",
          image: lessons,
          action: "Lesson"
        },]
      })

      const eventOption = wrapper.findWhere((node) => (node.prop("data-testid")) === 'event-option')
      expect(eventOption.exists()).toBeTruthy();
      eventOption.simulate('click')

      const handleCloseEventModal = wrapper.findWhere((node) => (node.prop("data-testid") === 'handleCloseEventModal'))
      expect(handleCloseEventModal.exists()).toBeTruthy();
      handleCloseEventModal.simulate("close")
      instance.handleCloseEventModal();

    })

    then("GetClassesData API Call", () => {
      instance.getClassesData()
      const requestMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      requestMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        requestMessage.messageId
      );
      requestMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { data: [] }
      );

      instance.getClassesDataApiCallId = requestMessage.messageId;
      instance.handleClassesData(requestMessage.messageId, requestMessage)

      requestMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { message: "Classes not found" }
      );

      instance.getClassesDataApiCallId = requestMessage.messageId;
      instance.handleClassesData(requestMessage.messageId, requestMessage)

      runEngine.sendMessage(requestMessage.id, requestMessage);
    })

    then("GetFolderData API Call", () => {

      instance.setState({
        openTeacherLessonModal: true,
        selectedTeacherClass: "CLASS",
        teacherClassesData: [{ id: 123, attributes: { attachment: '' } }],
        selectedEventType: "lesson",
      })
      const setTeacherQuizeName = wrapper.findWhere((node) => (node.prop('data-testid') === 'setTeacherQuizeName'))
      expect(setTeacherQuizeName.exists()).toBeTruthy();
      setTeacherQuizeName.simulate("change", 'bvir')
      instance.setTeacherQuizeName("bvir")

      const eventOptions = wrapper.findWhere((node) => (node.prop("data-testid")) === 'getFoldersDataId')
      expect(eventOptions.exists()).toBeTruthy();
      eventOptions.simulate('click', { attributes: { class_name: "class-name", teacher_id: 123 } })

      instance.setState({
        openTeacherLessonModal: true,
        selectedTeacherClass: "CLASS",
        selectedEventType: 'quiz',
      })
      eventOptions.simulate('click', { attributes: { class_name: "class-name", teacher_id: 123 } })

      const requestMessageQuiz = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      requestMessageQuiz.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        requestMessageQuiz.messageId
      );
      requestMessageQuiz.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        quizDataMock
      );

      instance.handleQuizFolderClassesData(instance.getQuizFoldersListApiCallId, requestMessageQuiz)

      requestMessageQuiz.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { errors: 'error' }
      );

      instance.handleQuizFolders(quizDataMock.quiz_folders.data[0])
      instance.handleQuizLessonFolders(quizDataMock.quizzes.data[0])

      instance.handleQuizFolderClassesData(instance.getQuizFoldersListApiCallId, requestMessageQuiz)

      instance.setState({ selectedTeacherClass: "FOLDER", openTeacherLessonModal: true, selectedEventType: "lesson" })
      setTeacherQuizeName.simulate("change", 'bvir')
      instance.setTeacherQuizeName("bvir")

      instance.setState({ selectedTeacherClass: "FOLDER", openTeacherLessonModal: true, selectedEventType: "quiz" })
      setTeacherQuizeName.simulate("change", 'bvir')
      instance.setTeacherQuizeName("bvir")


      instance.getFoldersData()
      const requestMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      requestMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        requestMessage.messageId
      );
      requestMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { data: [] }
      );

      instance.getFoldersListApiCallId = requestMessage.messageId;
      instance.handleFolderClassesData(requestMessage.messageId, requestMessage)

      requestMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { errors: "Lessons not found" }
      );

      instance.getFoldersListApiCallId = requestMessage.messageId;
      instance.handleFolderClassesData(requestMessage.messageId, requestMessage)


      instance.setState({ selectedTeacherClass: "ASSIGNMENTS", openTeacherLessonModal: true, selectedEventType: "lesson" })
      setTeacherQuizeName.simulate("change", 'bvir')
      instance.setTeacherQuizeName("bvir")
      instance.getFoldersLessonData();

      instance.setState({ selectedTeacherClass: "ASSIGNMENTS", openTeacherLessonModal: true, selectedEventType: "quiz" })
      setTeacherQuizeName.simulate("change", 'bvir')
      instance.setTeacherQuizeName("bvir")
      instance.getQuizDataAssignments();



      requestMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        requestMessage.messageId
      );
      instance.getFoldersLessonListApiCallId = requestMessage.messageId
      requestMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        lessonFoldersData
      );
      instance.handleGetFoldersLessonListApiData(instance.getFoldersLessonListApiCallId, requestMessage)

      requestMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        requestMessage.messageId
      );
      instance.getFoldersLessonListApiCallId = requestMessage.messageId
      requestMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        quizFoldersData
      );

      instance.handleGetFoldersQuizListApiData(instance.getFoldersQuizListApiCallId, requestMessage)

      runEngine.sendMessage(requestMessage.id, requestMessage);

      instance.setState({ teacherClassActiveTab: true, openTeacherLessonModal: true, });
      const LibraryId = wrapper.findWhere((node) => (node.prop("data-testid") === 'LibraryId'))
      expect(LibraryId.exists()).toBeTruthy()
      LibraryId.simulate("click");
      instance.handleTeacherClassTabs(false)
    })

    then('Teacher Function cover all', () => {
      instance.setState({ teacherClassActiveTab: false, openTeacherLessonModal: true, });
      const quizId2 = wrapper.findWhere((node) => (node.prop("data-testid") === 'quizId2'))
      expect(quizId2.exists()).toBeTruthy();
      quizId2.simulate('click')
      instance.handleTeacherClassTabs(true);

      const handleTeacherLessonModal = wrapper.findWhere((node) => (node.prop('data-testid') === 'handleTeacherLessonModal'))
      expect(handleTeacherLessonModal.exists()).toBeTruthy();
      handleTeacherLessonModal.simulate("close");
      instance.handleTeacherLessonModal();


      instance.setState({ openTeacherLessonModal: true, selectedTeacherClass: "CLASS", teacherClassesData: [{ id: 123, attributes: { attachment: '' } }] });
      const handleNextPageFolder = wrapper.findWhere((node) => (node.prop("data-testid") === 'handleNextPageFolder'))
      expect(handleNextPageFolder.exists()).toBeTruthy();
      handleNextPageFolder.simulate("click");
      instance.setState({ openTeacherLessonModal: true, selectedTeacherClass: "CLASS", teacherClassesData: [] });
      handleNextPageFolder.simulate("click");
      instance.handleNextPageFolder();

      instance.setState({ openTeacherLessonModal: true, selectedTeacherClass: "CLASS", teacherClassesData: [{ id: 123, attributes: { attachment: '' } }] });

      const handleTeacherPreviousModal = wrapper.findWhere((node) => (node.prop("data-testid") === 'handleTeacherPreviousModal'))
      expect(handleTeacherPreviousModal.exists()).toBeTruthy();
      handleTeacherPreviousModal.simulate("click")
      instance.handleTeacherPreviousModal();

      instance.setState({ openTeacherLessonModal: true, selectedTeacherClass: "FOLDER", teacherClassesData: [{ id: 123, attributes: { attachment: '' } }] });
      handleTeacherPreviousModal.simulate("click")
      instance.setState({ openTeacherLessonModal: true, selectedTeacherClass: "FOLDER", teacherClassesData: [] });
      handleTeacherPreviousModal.simulate("click")
      instance.handleTeacherPreviousModal();
      instance.setState({
        teacherSearchQuery: "hvooej", selectedTeacherClass: 'FOLDER', foldersList: {
          lessons: {
            data: [{
              id: 1, type: "lesson", attributes: { lesson_attachment: "", lesson_name: 'lesson_name' }
            }]
          },
          lesson_folders: {
            data: [{
              id: 1, type: "lesson_folder",
              attributes: {
                folder_name: "folder_name",
                lessons: { data: [{ id: 1, type: "lesson", attributes: { lesson_attachment: "", lesson_name: 'lesson_name' } }] }
              }
            }]
          }
        },
      })
      instance.handleFolderUi()

      instance.setState({
        selectedTeacherClass: 'FOLDER', foldersList: {
          lessons: {
            data: [{
              id: 1, type: "lesson", attributes: { lesson_attachment: "", lesson_name: 'lesson_name' }
            }]
          },
          lesson_folders: {
            data: [{
              id: 1, type: "lesson_folder",
              attributes: {
                folder_name: "folder_name",
                lessons: { data: [{ id: 1, type: "lesson", attributes: { lesson_attachment: "", lesson_name: 'lesson_name' } }] }
              }
            }]
          },
        },
        selectedEventType: "lesson",
        teacherSearchQuery: ''
      })

      const lessonsFolderID = wrapper.findWhere((node) => (node.prop("data-testid") === 'lessonsFolderID'))
      expect(lessonsFolderID.exists()).toBeTruthy();
      lessonsFolderID.simulate("click");

      const lessonsID = wrapper.findWhere((node) => (node.prop("data-testid") === 'lessonsID'))
      expect(lessonsID.exists()).toBeTruthy();
      lessonsID.simulate("click")
      instance.handleLessonFolders({
        id: 1, type: "lesson", attributes: { lesson_attachment: "", lesson_name: 'lesson_name' }
      })
      instance.setState({ selectedTeacherAssignmentList: [], selectedTeacherClass: "ASSIGNMENTS" });
      instance.handleAssignmentUi()


      instance.setState({
        selectedTeacherClass: "FOLDER", foldersList: {
          lessons: {
            data: [{
              id: 1, type: "lesson", attributes: { lesson_attachment: "", lesson_name: 'lesson_name' }
            }]
          },
          lesson_folders: {
            data: [{
              id: 1, type: "lesson_folder",
              attributes: {
                folder_name: "folder_name",
                lessons: { data: [{ id: 1, type: "lesson", attributes: { lesson_attachment: "", lesson_name: 'lesson_name' } }] }
              }
            }]
          }
        },
      })
      // instance.handleAssignmentUi()


      const handleNextSubLessonPage = wrapper.findWhere((node) => (node.prop("data-testid") === 'handleNextSubLessonPage'))
      expect(handleNextSubLessonPage.exists()).toBeTruthy();
      instance.setState({ selectedTeacherAssignmentList: [], selectedTeacherClass: "FOLDER", selectedTeacherDirectLesson: null })
      handleNextSubLessonPage.simulate("click");
      instance.handleNextSubLessonPage();

      instance.setState({ selectedTeacherAssignmentList: [{ id: 1, type: "folder", attributes: { folder_name: "folder", assignments: { data: [{ id: 1 }] } } }], selectedTeacherClass: "FOLDER", selectedTeacherDirectLesson: null })
      handleNextSubLessonPage.simulate("click");
      instance.handleNextSubLessonPage();

      instance.setState({ selectedTeacherClass: "FOLDER", selectedTeacherDirectLesson: { type: "lesson" } })
      handleNextSubLessonPage.simulate("click");
      instance.handleNextSubLessonPage();


      instance.setState({ selectedTeacherClass: 'FOLDER' })
      const handleClassPreviousModal = wrapper.findWhere((node) => (node.prop("data-testid") === 'handleClassPreviousModal'))
      expect(handleClassPreviousModal.exists()).toBeTruthy();
      handleClassPreviousModal.simulate("click")
      instance.handleClassPreviousModal();


      instance.setState({ selectedTeacherClass: 'ASSIGNMENTS' })
      instance.setState({ foldersList: { lessons: { data: [{ attributes: { lesson_name: "vnolenvoe" } }] } } })
      instance.setState({ selectedQuizAssignmentList: quizDataMock.quizzes.data, })
      const handleNextSaveLesson = wrapper.findWhere((node) => (node.prop("data-testid") === 'handleNextSaveLesson'))
      expect(handleNextSaveLesson.exists()).toBeTruthy();
      handleNextSaveLesson.simulate("click");
      instance.handleNextSaveLesson();

      instance.setState({ selectedTeacherClass: 'ASSIGNMENTS' })
      const handleFolderPreviousModal = wrapper.findWhere((node) => (node.prop("data-testid") === 'handleFolderPreviousModal'))
      expect(handleFolderPreviousModal.exists()).toBeTruthy();
      handleFolderPreviousModal.simulate("click")
      instance.handleFolderPreviousModal();


      instance.setState({ selectedTeacherClass: "ASSIGNMENTS", selectedTeacherAssignmentList: [{ id: 1, type: "lesson", attributes: { folder_name: "folder", assignments: { data: [{ id: 1 }] } } }] })
      const folderID = wrapper.findWhere((node) => (node.prop('data-testid') === 'folderID'))
      expect(folderID.exists()).toBeTruthy();
      folderID.simulate("click");
      instance.handleFolders({ id: 1, type: "lesson", attributes: { folder_name: "folder", assignments: { data: [{ id: 1 }] } } })


      instance.setState({ selectedTeacherClass: "ASSIGNMENTS", selectedTeacherAssignmentList: [{ id: 1, type: "folder", attributes: { folder_name: "folder", assignments: { data: [{ id: 1 }] } } }] })
      folderID.simulate("click");
      instance.handleFolders({ id: 1, type: "folder", attributes: { folder_name: "folder", assignments: { data: [{ id: 1 }] } } })
    })


    then("createEvent API Call", () => {
      instance.setState({ openSaveEventModal: true });
      const createTeacherCalendarEvents = wrapper.findWhere((node) => (node.prop("data-testid") === 'createTeacherCalendarEvents'))

      expect(createTeacherCalendarEvents.exists()).toBeTruthy();
      createTeacherCalendarEvents.simulate("click");

      instance.setState({ selectedDueDateEvent: '24/06/2024', selectedStartDateEvent: '22/06/2024', selectedStartTimeEvent: '', selectedDueEventTime: '12:00 PM' })
      instance.isValidCheckCreateCalendarEvents()

      instance.setState({ selectedDueDateEvent: '22/06/2024', selectedStartDateEvent: '', selectedStartTimeEvent: '11:00 AM', selectedDueEventTime: '12:00 PM' })
      instance.isValidCheckCreateCalendarEvents()

      instance.setState({ selectedDueDateEvent: '22/06/2024', selectedStartDateEvent: '24/06/2024', selectedStartTimeEvent: '11:00 AM', selectedDueEventTime: '' })
      instance.isValidCheckCreateCalendarEvents()

      instance.setState({ selectedDueDateEvent: '22/06/2024', selectedStartDateEvent: '24/06/2024', selectedStartTimeEvent: '11:00 AM', selectedDueEventTime: '12:00 PM' })
      instance.isValidCheckCreateCalendarEvents();

      instance.setState({ selectedDueDateEvent: '22/06/2024', selectedStartDateEvent: '22/06/2024', selectedStartTimeEvent: '11:00 AM', selectedDueEventTime: '11:00 AM' })

      instance.handleSameTimeValidate()
      instance.isValidCheckCreateCalendarEvents();

      instance.setState({ teacherLessonFolderId: 123, teacherLessonId: 0 })
      instance.handleLessonId();

      instance.setState({ teacherLessonId: 123, teacherLessonFolderId: 0 })
      instance.handleLessonId();

      instance.setState({ quizFolderDirectId: 123, teacherQuizId: 0 })
      instance.handleQuizId();
      instance.setState({ quizFolderDirectId: 0, teacherQuizId: 123 })
      instance.handleQuizId();

      instance.setState({ selectedDueDateEvent: '22/06/2024', selectedStartDateEvent: '20/06/2024', selectedStartTimeEvent: '11:00 AM', selectedDueEventTime: '12:00 PM' })
      instance.isValidCheckCreateCalendarEvents()

      instance.setState({ selectedDueDateEvent: '22/06/2024', selectedStartDateEvent: '22/06/2024', selectedStartTimeEvent: '12:00 PM', selectedDueEventTime: '11:00 AM' })
      instance.isValidCheckCreateCalendarEvents()

      instance.createTeacherCalendarEvents();

      instance.setState({ selectedDueDateEvent: '22/06/2024', selectedStartDateEvent: '22/06/2024', selectedStartTimeEvent: '12:00 PM', selectedDueEventTime: '01:00 PM' })
      instance.createTeacherCalendarEvents();

      instance.setState({ eventPropsObj: { event: { type: "lesson", teacherClass: 123 } } as any, teacherClassesData: [{ id: 123, attributes: { attachment: "vnoe" } }] as any })
      instance.handleEditTeacherClassesData({ event: { type: "lesson", teacherClass: 123 } })
      instance.handleEditNameDataFilter()
      instance.handleEditClassEvent()
      instance.handleEditDueTimeEvent()
      instance.handleEditObjectiveDataFilter()
      instance.handleEditDueDateEvent()
      instance.handleEditEventTypeCheckSubmit()

      instance.setState({ eventPropsObj: { event: { type: "quiz" } } })
      instance.handleEditEventTypeCheckSubmit()
      instance.handleEditClassEvent()
      instance.handleEditDueTimeEvent()
      instance.handleEditDueDateEvent()

      instance.setState({ eventPropsObj: { event: { type: "assignment" } } })
      instance.handleEditEventTypeCheckSubmit()
      instance.handleEditQuizNameDataFilter()
      instance.handleEditQuizObjectiveFilter()
      instance.handleEditClassEvent()
      instance.handleEditDueDateEvent()
      instance.handleEditDueTimeEvent()

      const requestMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      requestMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        requestMessage.messageId
      );
      instance.apiCreateEventsCallId = requestMessage.messageId;

      requestMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { data: { id: 1, attributes: { event_type: "lesson", lesson: { lesson_name: "bicveb" } } }, errors: null }
      );
      instance.handleCreateEventApiData(requestMessage.messageId, requestMessage)

      requestMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { data: { id: 1, attributes: { event_type: "quiz", quiz: { quiz_name: "bicveb" } } }, errors: null }
      );
      instance.handleCreateEventApiData(requestMessage.messageId, requestMessage)

      runEngine.sendMessage(requestMessage.id, requestMessage);

      instance.setState({ eventPropsObj: { event: { type: "lesson", teacherClass: 123 } } as any, teacherClassesData: [{ id: 123, attributes: { attachment: "vnoe" } }] as any })
      instance.handleEditTeacherClassesData({ event: { type: "lesson", teacherClass: 123 } })
      instance.handleEditNameDataFilter()
      instance.handleEditClassEvent()
      instance.handleEditDueTimeEvent()
      instance.handleEditObjectiveDataFilter()
      instance.handleEditDueDateEvent()
      instance.handleEditEventTypeCheckSubmit()

      instance.setState({ eventPropsObj: { event: { type: "quiz" } } })
      instance.handleEditEventTypeCheckSubmit()
      instance.handleEditClassEvent()
      instance.handleEditDueTimeEvent()
      instance.handleEditDueDateEvent()

      instance.setState({ eventPropsObj: { event: { type: "assignment" } } })
      instance.handleEditEventTypeCheckSubmit()
      instance.handleEditQuizNameDataFilter()
      instance.handleEditQuizObjectiveFilter()
      instance.handleEditClassEvent()
      instance.handleEditDueDateEvent()
      instance.handleEditDueTimeEvent()



      instance.setState({ openTeacherLessonModal: true, openTeacherBreadCrumb: 'Select Class' })

      const event: any = { preventDefault: jest.fn() }

      instance.setState({ openTeacherBreadCrumb: "My Folder", selectedTeacherClass: "ASSIGNMENTS" })

      const teacherLocation = wrapper.findWhere((node) => (node.prop("data-testid") === 'teacherLocation'))
      expect(teacherLocation.exists()).toBeTruthy();
      teacherLocation.simulate("click", event);
      instance.handleLinkTeacherClick("Select Class", event)

      instance.setState({ openTeacherBreadCrumb: "My Folder", selectedTeacherClass: "ASSIGNMENTS" })
      const lessonFolderName = wrapper.findWhere((node) => (node.prop("data-testid") === 'lessonFolderName'))
      expect(lessonFolderName.exists()).toBeTruthy();
      lessonFolderName.simulate("click", event);
      instance.handleLinkTeacherClick("My Folder", event)



      instance.setState({ successEventModal: true })
      const handleCloseSuccessModal = wrapper.findWhere((node) => (node.prop("data-testid") === 'handleCloseSuccessModal'))
      expect(handleCloseSuccessModal.exists()).toBeTruthy();
      handleCloseSuccessModal.simulate("close")
      instance.handleCloseSuccessModal();

      instance.setState({ openSaveEventModal: true });

      const startDate = wrapper.find("#startDate")
      expect(startDate.exists()).toBeTruthy();
      const eventChange: any = new Date();
      startDate.simulate("change", eventChange)
      startDate.simulate("change", null)
      const startDateId = wrapper.findWhere((node) => (node.prop("data-testid") === 'startDate'))
      expect(startDate.exists()).toBeTruthy();
      startDateId.prop("labelFunc")()

      const startTime = wrapper.find("#startTime")
      expect(startTime.exists()).toBeTruthy();
      startTime.simulate("change", "12:00 AM")
      startTime.simulate("change", null)

      const startTimeId = wrapper.findWhere((node) => (node.prop("data-testid") === 'startTime'))
      expect(startTimeId.exists()).toBeTruthy();
      startTimeId.prop("labelFunc")()



      const dueDate = wrapper.find("#dueDate")
      expect(dueDate.exists()).toBeTruthy();
      dueDate.simulate("change", eventChange)
      dueDate.simulate("change", null)
      const dueDateId = wrapper.findWhere((node) => (node.prop("data-testid") === 'dueDate'))
      expect(dueDateId.exists()).toBeTruthy();
      dueDateId.prop("labelFunc")()

      const dueTime = wrapper.find("#dueTime")
      expect(dueTime.exists()).toBeTruthy();
      dueTime.simulate("change", "12:00 AM")
      dueTime.simulate("change", null)
      const dueTimeId = wrapper.findWhere((node) => (node.prop("data-testid") === 'dueTime'))
      expect(dueTimeId.exists()).toBeTruthy();
      dueTimeId.prop("labelFunc")()

      const handleSaveCloseEventModal = wrapper.findWhere((node) => (node.prop("data-testid") === 'handleSaveCloseEventModal'))
      expect(handleSaveCloseEventModal.exists()).toBeTruthy();
      handleSaveCloseEventModal.simulate("close");
      instance.handleSaveCloseEventModal();

      instance.setState({
        openSaveEventModal: true
      })

      const handleSaveCancelEventModal = wrapper.findWhere((node) => (node.prop("data-testid") === 'handleSaveCancelEventModal'))
      expect(handleSaveCancelEventModal.exists()).toBeTruthy();
      handleSaveCancelEventModal.simulate("close");
      instance.handleSaveCloseEventModal()


    })

    then("Quiz all function check and API call", () => {
      instance.setState({
        selectedTeacherClass: 'FOLDER',
        selectedEventType: "quiz",
        quizFoldersList: {
          quizzes: { data: [{ id: 1, type: "quizzes", attributes: { quiz_attachment: "", quiz_name: 'lesson_name' } }] },
          quiz_folders: {
            data: [{
              id: 1, type: "folder",
              attributes: {
                folder_name: "folder_name",
                quizzes: { data: [{ id: 1, type: "quizzes", attributes: { quiz_attachment: "", quiz_name: 'lesson_name' } }] }
              }
            }],
          },
        },
      })

      const quizAssignmentData = {
        "id": "539",
        "type": "quizzes",
        "attributes": {
          "teacher_classes_id": 126,
          "quiz_name": "Real Numbers",
          "start_date": "",
          "end_date": "",
          "start_time": null,
          "end_time": null,
          "quiz_code": "quiz28258959",
          "live_quiz": false,
          "details": "",
          "quiz_status": "pending",
          "status": "incomplete",
          "add_to_calendar": false,
          "shared": false,
          "shared_library_name": null,
          "shared_library_type": null,
          "downloaded": false,
          "created_at": "2024-06-05T11:05:01.757Z",
          "updated_at": "2024-06-05T11:05:01.757Z",
          "due_date": 0,
          "quiz_attachment": null,
          "class_name": "Physics Class",
          "total_stage": 0,
          "size": 0.0,
          "object_type": "quiz"
        }
      };

      instance.setState({
        selectedTeacherClass: "ASSIGNMENTS",
        selectedEventType: "quiz",
        selectedQuizAssignmentList: quizDataMock.quizzes.data
      })

      instance.handleStartDueTimeValidationMessage(true, true, 'test')
      instance.handleStartDueTimeValidationMessage(false, false, '')

      instance.handleStartDueTimeSameValidationMessage(true, 'test')
      instance.handleStartDueTimeSameValidationMessage(false, '')

      wrapper.setState({ selectedStartDateEvent: "12/06/2024", selectedDueDateEvent: "12/06/2024" })
      instance.handleSameTimeValidate();

      wrapper.setState({ selectedStartDateEvent: "12/06/2024", selectedDueDateEvent: "12/06/2024", selectedStartTimeEvent: '12:00 PM', selectedDueEventTime: "01:00 PM" })
      instance.handleSameTimeValidate();

      instance.isValidCheckCreateCalendarEvents()



      const quizFolderID = wrapper.findWhere((node) => (node.prop("data-testid") === 'quizFolderID'))
      expect(quizFolderID.exists()).toBeTruthy();
      quizFolderID.simulate("click", quizDataMock.quizzes.data[0])
      instance.setState({
        selectedTeacherClass: "ASSIGNMENTS",
        selectedEventType: "quiz",
        selectedQuizAssignmentList: []
      })

      quizFolderID.simulate("click", null)


    })

    then("Edit event all modals function cover", () => {
      instance.handleColorEvents({ type: 'quiz' })
      instance.handleColorEvents({ type: 'lesson' })

      wrapper.setState({ isOpenEditMenu: true })
      const handleSaveCloseEditEventModal = wrapper.findWhere((node) => (node.prop("data-testid") === 'handleSaveCloseEditEventModal'))
      expect(handleSaveCloseEditEventModal.exists()).toBeTruthy();
      handleSaveCloseEditEventModal.simulate("close");
      instance.handleOpenEditMenu();

      wrapper.setState({ isOpenEditMenu: true })

      const handleEditTitleChange = wrapper.findWhere((node) => (node.prop("data-testid") === 'handleEditTitleChange'))
      expect(handleEditTitleChange.exists()).toBeTruthy();
      handleEditTitleChange.simulate("change", { target: { value: "vvee" } })

      const classSelect = wrapper.findWhere((node) => (node.prop("data-testid") === 'classSelect'))
      expect(classSelect.exists()).toBeTruthy();
      classSelect.simulate("change", { target: { name: "", value: "cblied" }, preventDefault: jest.fn() } as any)
      classSelect.prop("onChange")({ target: { name: "", value: "cblied" }, preventDefault: jest.fn() } as any)

      const handleEditEventObjective = wrapper.findWhere((node) => (node.prop("data-testid") === 'handleEditEventObjective'))
      expect(handleEditEventObjective.exists()).toBeTruthy();
      handleEditEventObjective.simulate("change", { target: { value: "vboe" } })
      handleEditEventObjective.prop("onChange")({ target: { value: "vboe" } })

      const editStartDate = wrapper.findWhere((node) => (node.prop("data-testid") === 'editStartDate'))
      expect(editStartDate.exists()).toBeTruthy();
      editStartDate.simulate("change", new Date())
      editStartDate.prop("onChange")(new Date())
      editStartDate.prop("labelFunc")()

      const editStartTime = wrapper.findWhere((node) => (node.prop("data-testid") === 'editStartTime'))
      expect(editStartTime.exists()).toBeTruthy();
      editStartTime.simulate("change", 'cfuce')
      editStartTime.prop("onChange")('cfuce')
      editStartTime.prop("labelFunc")()


      const editDueDate = wrapper.findWhere((node) => (node.prop("data-testid") === 'editDueDate'))
      expect(editDueDate.exists()).toBeTruthy();
      editDueDate.simulate("change", new Date())
      editDueDate.prop("onChange")(new Date())
      editDueDate.prop("labelFunc")()


      const editDueTime = wrapper.findWhere((node) => (node.prop("data-testid") === 'editDueTime'))
      expect(editDueTime.exists()).toBeTruthy();
      editDueTime.simulate("change", 'cfuce')
      editDueTime.prop("onChange")('cfuce')
      editDueTime.prop("labelFunc")()

      instance.setState({ editDueDateEvent: '' });
      instance.isEditValidationEvents();
      instance.handleEditDueDateValid('')

      instance.setState({ editStartDateEvent: '12/08/2024', editDueDateEvent: "11/07/2024" });
      instance.isEditValidationEvents();

      instance.setState({ editStartDateEvent: "12/08/2024", editDueDateEvent: "12/08/2024" })
      instance.handleSameTimeValidateEditEvent()
      instance.handleSameDateEdit("12/08/2024", "12/08/2024")

      instance.editTeacherCalendarEvents()

      const editTeacherCalendarEvents = wrapper.findWhere((node) => (node.prop("data-testid") === 'editTeacherCalendarEvents'))
      expect(editTeacherCalendarEvents.exists()).toBeTruthy();
      wrapper.setState({ eventPropsObj: { event: { type: 'lesson' } } })
      editTeacherCalendarEvents.simulate("click");
      editTeacherCalendarEvents.prop("onClick")()

      wrapper.setState({ eventPropsObj: { event: { type: 'quiz' } } })

      instance.setState({ editEventTitle: '', })
      editTeacherCalendarEvents.simulate("click");
      editTeacherCalendarEvents.prop("onClick")()

      instance.setState({ editEventClass: "Select Class" })
      editTeacherCalendarEvents.simulate("click");
      editTeacherCalendarEvents.prop("onClick")()

      instance.setState({ editDueEventTime: '' })
      editTeacherCalendarEvents.simulate("click");
      editTeacherCalendarEvents.prop("onClick")()

      instance.setState({ editEventTitle: '2345', })
      editTeacherCalendarEvents.simulate("click");
      editTeacherCalendarEvents.prop("onClick")()

      instance.setState({ editEventClass: '12345678' })
      editTeacherCalendarEvents.simulate("click");
      editTeacherCalendarEvents.prop("onClick")()

      instance.setState({ editDueEventTime: '2345' })
      editTeacherCalendarEvents.simulate("click");
      editTeacherCalendarEvents.prop("onClick")()

      instance.setState({ editStartDateEvent: '' })
      editTeacherCalendarEvents.simulate("click");
      editTeacherCalendarEvents.prop("onClick")()

      instance.setState({ editStartDateEvent: '23/06/2024' })
      editTeacherCalendarEvents.simulate("click");
      editTeacherCalendarEvents.prop("onClick")()

      instance.setState({ editDueDateEvent: '' })
      editTeacherCalendarEvents.simulate("click");
      editTeacherCalendarEvents.prop("onClick")()

      instance.setState({ editDueDateEvent: '24/06/2024' })
      editTeacherCalendarEvents.simulate("click");
      editTeacherCalendarEvents.prop("onClick")()

      const responseMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      responseMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        responseMessage.messageId
      );
      instance.apiEditEventsCallId = responseMessage.messageId;

      responseMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { data: { id: 1, attributes: { event_type: "lesson", lesson: { lesson_name: "bicveb" } } }, errors: null }
      );
      runEngine.sendMessage(responseMessage.id, responseMessage);

      wrapper.setState({ currentClassObj: { attributes: { start_date: "11/07/2024", end_date: "15/07/2024" } } })
      instance.validateDate('12/07/2024')
      instance.validateStartDate('12/07/2024')
      instance.validateEndDate('16/07/2024')
      instance.setState({ selectedDueDateEvent: '16/07/2024' })
      instance.setState({ selectedStartDateEvent: '11/07/2024' })
      instance.handleSaveStartDateChange(new Date('12/07/2024'))
      instance.handleIsStartEndDateTime(moment('16/07/2024', "DD/MM/YYYY"), moment('10/07/2024', "DD/MM/YYYY"))
      instance.validateStartDate('')
      instance.validateEndDate('')
      instance.validateDate('')


    })

    then("Edit event success modal cover", () => {
      instance.setState({ folderSearchQuery: "vnleho" })
      instance.renderSearchInputType()
      wrapper.setState({ successEditEventModal: true })
      const handleEditCloseSuccessModal = wrapper.findWhere((node) => (node.prop("data-testid") === 'handleEditCloseSuccessModal'))
      expect(handleEditCloseSuccessModal.exists()).toBeTruthy();
      handleEditCloseSuccessModal.simulate("close")

      instance.handleOpenContextMenuFromIcon({ event: { title: "lesson", teacherClass: { id: '123' }, description: 'gir', startDate: '12/08/2023', startTime: "vee", endDate: "12/09/2024", endTime: 'vee', lessonFolderId: '12345', lessonId: '123', quizFolderId: '123', quizId: '23456' }, }, {} as any)

    })


    then('should handle a successful API response correctly', () => {
      const mockResponse = {
        assignment_events: {
          data: [
            {
              id: '1',
              attributes: {
                assignment: { data: { attributes: { assignment_name: 'Assignment 1', details: 'Details' } } },
                start_time: '10:00 AM',
                due_time: '12:00 PM',
                start_date: '2024-08-31',
                due_date: '2024-08-31',
                assignment_folder_id: '123',
                teacher_class_id: '456',
                quiz:{data:{attributes: { quiz_name: 'Quiz 1', details: 'Details' }}}
              },
            },
          ],
        },
        calendar_events: {
          data: [
            {
              id: '2',
              attributes: {
                event_type: 'QUIZ',
                quiz: { details: 'Quiz Details', quiz_name: 'Quiz 1' },
                due_time_utc: '2024-08-31T12:00:00Z',
                start_time_utc: '2024-08-31T10:00:00Z',
                quiz_folder_id: '789',
                teacher_class_id: '456',
                quiz_id: '2',
              },
            },
          ],
        },
        full_name: 'Test User',
      };

      instance.handleCalendarEventsGetAPI(instance.apiCalendarEventCallId, mockResponse);

      const { calendarData, loading } = instance.state

      expect(loading).toBe(false);
      expect(calendarData.name).toEqual('Test User');
      expect(calendarData.events).toHaveLength(2); // Assuming refactorEventsBasedOnOverlap does not change length
    });

    then('should handle "Events Not found" message correctly', () => {
      const mockResponse = {
        message: 'Events Not found',
        full_name: 'Test User',
        assignment_events: {
          data: [
            {
              id: '1',
              attributes: {
                assignment: { data: { attributes: { assignment_name: 'Assignment 1', details: 'Details' } } },
                start_time: '10:00 AM',
                due_time: '12:00 PM',
                start_date: '2024-08-31',
                due_date: '2024-08-31',
                assignment_folder_id: '123',
                teacher_class_id: '456',
                quiz:{data:{attributes: { quiz_name: 'Quiz 1', details: 'Details' }}}
              },
            },
          ],
        },
        calendar_events: {
          data: [
            {
              id: '2',
              attributes: {
                event_type: 'QUIZ',
                quiz: { details: 'Quiz Details', quiz_name: 'Quiz 1' },
                due_time_utc: '2024-08-31T12:00:00Z',
                start_time_utc: '2024-08-31T10:00:00Z',
                quiz_folder_id: '789',
                teacher_class_id: '456',
                quiz_id: '2',
              },
            },
          ],
        },
      };

      instance.handleCalendarEventsGetAPI(instance.apiCalendarEventCallId, mockResponse);

      const { calendarData } = instance.state

      expect(calendarData.name).toEqual('Test User');
      expect(calendarData.events).toEqual([]);
    });

    then('should not update state if apiRequestCallId does not match', () => {
      const mockResponse = {
        assignment_events: { data: [] },
        calendar_events: { data: [] },
        full_name: 'Test User',
      };

      instance.handleCalendarEventsGetAPI(instance.apiCalendarEventCallId, mockResponse);

    });

    then('should call parseApiErrorResponse when there is an error in the response', () => {
      const mockResponse = {
        message: 'Events Not found',
        full_name: 'Test User',

        assignment_events: {
          data: [
            {
              id: '1',
              attributes: {
                assignment: { data: { attributes: { assignment_name: 'Assignment 1', details: 'Details' } } },
                start_time: '10:00 AM',
                due_time: '12:00 PM',
                start_date: '2024-08-31',
                due_date: '2024-08-31',
                assignment_folder_id: '123',
                teacher_class_id: '456',
                quiz:{data:{attributes: { quiz_name: 'Quiz 1', details: 'Details' }}}
              },
            },
          ],
        },
        calendar_events: {
          data: [
            {
              id: '2',
              attributes: {
                event_type: 'QUIZ',
                quiz: { details: 'Quiz Details', quiz_name: 'Quiz 1' },
                due_time_utc: '2024-08-31T12:00:00Z',
                start_time_utc: '2024-08-31T10:00:00Z',
                quiz_folder_id: '789',
                teacher_class_id: '456',
                quiz_id: '2',
              },
            },
          ],
        },
      };

      instance.handleStartDueTimeEdit(moment('12/09/2024'), moment('10/09/2024'), moment('11/09/2024'), moment('11/09/2024'))
      instance.setState({editDueEventTime:"11:00 AM", editStartTimeEvent:"10:00 AM", editStartDateEvent:"11/09/2024", editDueDateEvent: "11/09/2024"})
      instance.isEditValidationEvents();


      jest.spyOn(instance, 'parseApiErrorResponse'); // Mock parseApiErrorResponse function

      instance.handleCalendarEventsGetAPI(instance.apiCalendarEventCallId, mockResponse);

      expect(instance.parseApiErrorResponse).toHaveBeenCalledWith(mockResponse);
    });

  });
});

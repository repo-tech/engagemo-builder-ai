import React from "react";
import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";
import Student from "../../../src/Student/pages/StudentCalendar.web";
import MessageEnum, { getName } from "../../../../../framework/src/Messages/MessageEnum";
import { Message } from "../../../../../framework/src/Message";
import { expect, jest, beforeEach, } from "@jest/globals";
import { runEngine } from "../../../../../framework/src/RunEngine";

const navigation = require("react-navigation")
const feature = loadFeature(
  "./__tests__/features/Students/StudentCalendar.web.feature"
);

const screenProps = {
  navigation: navigation,
  id: "Students",
  classes: {}
}

const studentLessonCalendarData = {
  "calendar_events": {
    "data": [
      {
        "id": "46",
        "type": "calendar_events",
        "attributes": {
          "id": 46,
          "event_type": "lesson",
          "teacher_class_id": 126,
          "lesson_folder_id": 63,
          "lesson_id": 1375,
          "quiz_id": 230,
          "quiz_folder_id": 1,
          "start_date": "2024-06-03",
          "start_time": "10:31 AM",
          "start_time_utc": "2024-06-03T10:31:00+05:30",
          "due_date": "2024-06-03",
          "due_time": "11:31 AM",
          "due_time_utc": "2024-06-03T11:31:00+05:30",
          "account_id": 507,
          "lesson": {
            "id": 1375,
            "lesson_name": "edit event2",
            "lesson_objective": "",
            "created_at": "2024-05-29T13:05:41.905Z",
            "updated_at": "2024-06-24T13:08:00.758Z",
            "account_id": 507,
            "start_time": null,
            "end_time": null,
            "start_date": "29/05/2024",
            "end_date": "31/05/2024",
            "teacher_classes_id": 126,
            "status": "Complete",
            "lesson_code": "lesson42218853",
            "lesson_status": "pending",
            "live_lesson": false,
            "live_student_ids": [
              513,
              515,
              558,
              557,
              578
            ],
            "shared": true,
            "shared_library_name": null,
            "shared_library_type": null,
            "downloaded": false
          },
          "quiz": {
            "id": 230,
            "teacher_classes_id": 142,
            "teacher_id": 384,
            "quiz_name": "Dynamics Quiz",
            "start_date": "23/05/2024",
            "end_date": "24/05/2024",
            "details": "",
            "add_to_calendar": false,
            "created_at": "2024-05-24T13:17:53.221Z",
            "updated_at": "2024-06-24T09:29:07.647Z",
            "start_time": "2024-05-23T11:00:00+05:30",
            "end_time": "2024-05-24T12:00:00+05:30",
            "status": "incomplete",
            "quiz_status": "pending",
            "shared": false,
            "shared_library_name": null,
            "shared_library_type": null,
            "downloaded": false,
            "quiz_code": null,
            "live_quiz": false,
            "live_student_ids": []
          },
          "teacher_class": {
            "id": 126,
            "class_name": "Physics Class",
            "account_id": 507,
            "created_at": "2024-05-16T07:48:51.183Z",
            "updated_at": "2024-05-16T07:48:51.183Z",
            "class_id": null,
            "class_code": "654878706327",
            "class_status": "pending",
            "start_date": null,
            "end_date": null
          }
        }
      },
      {
        "id": "331",
        "type": "calendar_events",
        "attributes": {
          "id": 331,
          "event_type": "quiz",
          "teacher_class_id": 301,
          "lesson_folder_id": 0,
          "lesson_id": null,
          "quiz_id": 955,
          "quiz_folder_id": 0,
          "start_date": "2024-08-07",
          "start_time": "01:09 PM",
          "start_time_utc": "2024-08-07T13:09:00+05:30",
          "due_date": "2024-08-07",
          "due_time": "02:09 PM",
          "due_time_utc": "2024-08-07T14:09:00+05:30",
          "account_id": 507,
          "lesson": null,
          "quiz": {
            "id": 955,
            "teacher_classes_id": 301,
            "teacher_id": 507,
            "quiz_name": "test quiz 123",
            "start_date": "01/08/2024",
            "end_date": "05/08/2024",
            "details": "",
            "add_to_calendar": false,
            "created_at": "2024-08-01T07:30:41.715Z",
            "updated_at": "2024-08-01T07:31:38.928Z",
            "start_time": null,
            "end_time": null,
            "status": "incomplete",
            "quiz_status": "pending",
            "shared": true,
            "shared_library_name": null,
            "shared_library_type": null,
            "downloaded": false,
            "quiz_code": "quiz66978849",
            "live_quiz": false,
            "live_student_ids": [],
            "whiteboard_data": {}
          }
        }
      }
    ]
  },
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
            data:null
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
              data:null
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
  }
}

const studentQuizCalendarData = {
  "calendar_events": {
    "data": [{
      "id": "46",
      "type": "calendar_events",
      "attributes": {
        "id": 46,
        "event_type": "quiz",
        "teacher_class_id": 126,
        "lesson_folder_id": 63,
        "lesson_id": 1375,
        "quiz_id": 230,
        "quiz_folder_id": 1,
        "start_date": "2024-06-03",
        "start_time": "10:31 AM",
        "start_time_utc": "2024-06-03T10:31:00+05:30",
        "due_date": "2024-06-03",
        "due_time": "11:31 AM",
        "due_time_utc": "2024-06-03T11:31:00+05:30",
        "account_id": 507,
        "lesson": null,
        "quiz": {
          "id": 230,
          "teacher_classes_id": 142,
          "teacher_id": 384,
          "quiz_name": "Dynamics Quiz",
          "start_date": "23/05/2024",
          "end_date": "24/05/2024",
          "details": "",
          "add_to_calendar": false,
          "created_at": "2024-05-24T13:17:53.221Z",
          "updated_at": "2024-06-24T09:29:07.647Z",
          "start_time": "2024-05-23T11:00:00+05:30",
          "end_time": "2024-05-24T12:00:00+05:30",
          "status": "incomplete",
          "quiz_status": "pending",
          "shared": false,
          "shared_library_name": null,
          "shared_library_type": null,
          "downloaded": false,
          "quiz_code": null,
          "live_quiz": false,
          "live_student_ids": []
        },
        "teacher_class": {
          "id": 126,
          "class_name": "Physics Class",
          "account_id": 507,
          "created_at": "2024-05-16T07:48:51.183Z",
          "updated_at": "2024-05-16T07:48:51.183Z",
          "class_id": null,
          "class_code": "654878706327",
          "class_status": "pending",
          "start_date": null,
          "end_date": null
        }
      }
    },]
  },
}

const studentAssignmentData = {
  "assignment_events": {
    "data": [
      {
        "id": "506",
        "type": "assign_task",
        "attributes": {
          "id": 506,
          "account_id": 507,
          "student_id": null,
          "teacher_class_id": 218,
          "assign_class_id": null,
          "status": "pending",
          "completed_count": 0,
          "assignment_id": 700,
          "assignment_folder_id": null,
          "quiz_id": null,
          "quiz_folder_id": null,
          "user_group_id": null,
          "created_at": "2024-07-31T06:29:15.557Z",
          "updated_at": "2024-07-31T06:29:15.557Z",
          "due_date": "2024-07-31",
          "due_time": "12:58 PM",
          "start_date": "2024-07-31",
          "start_time": "11:58 AM",
          "assign_student_tasks": [
            {
              "id": 126,
              "assign_task_id": 506,
              "student_id": 612,
              "user_group_id": null,
              "created_at": "2024-07-31T06:29:15.570Z",
              "updated_at": "2024-07-31T06:29:15.570Z"
            }
          ],
          "user_group_assign_task": [],
          "days_left": 0,
          "assignment": {
            "data": {
              "id": "700",
              "type": "assignments",
              "attributes": {
                "teacher_classes_id": 218,
                "assignment_name": "Right",
                "start_date": "24/07/2024",
                "end_date": "24/07/2024",
                "start_time": null,
                "end_time": null,
                "teacher_id": 507,
                "status": "incomplete",
                "details": null,
                "shared": false,
                "downloaded": false,
                "created_at": "2024-07-17T12:24:04.219Z",
                "updated_at": "2024-07-24T16:05:00.379Z",
                "assignment_stage_name": "MCQ",
                "sub_stage_name": null,
                "assignment_attachment": null,
                "class_name": "C Class",
                "student_submit_count": 0,
                "total_stage": 2,
                "assignment_status": "pending",
                "days_left": 0,
                "size": 0.0,
                "object_type": "assignment",
                "assignment_markup_tools": {
                  "data": [
                    {
                      "id": "9447",
                      "type": "assignment_markup_tool",
                      "attributes": {
                        "assignment_stage_id": 9525,
                        "assignments_id": 700,
                        "stage_number": "2",
                        "canvas_data": {},
                        "title": "OpenEnded",
                        "question": null,
                        "videos_url": [],
                        "description": "",
                        "countdown_timer": null,
                        "assignment_stage_name": "open_ended_question",
                        "assignment_sub_stage_name": [],
                        "pairs": [],
                        "questions": [],
                        "background_image": null,
                        "images": null,
                        "videos": null
                      }
                    },
                    {
                      "id": "9446",
                      "type": "assignment_markup_tool",
                      "attributes": {
                        "assignment_stage_id": 9524,
                        "assignments_id": 700,
                        "stage_number": "1",
                        "canvas_data": {},
                        "title": null,
                        "question": null,
                        "videos_url": [],
                        "description": null,
                        "countdown_timer": null,
                        "assignment_stage_name": "MCQ",
                        "assignment_sub_stage_name": [],
                        "pairs": [],
                        "questions": [
                          {
                            "question": {
                              "id": 6158,
                              "assignment_markup_tools_id": 9446,
                              "question": "MATCH",
                              "created_at": "2024-07-17T12:24:23.608Z",
                              "updated_at": "2024-07-17T12:24:23.608Z"
                            },
                            "question_background_image": null,
                            "options": [
                              {
                                "id": 9719,
                                "assignment_mcq_questions_id": 6158,
                                "answer": "1",
                                "marked_as_right_answer": false,
                                "order_no": null,
                                "created_at": "2024-07-17T12:24:23.624Z",
                                "updated_at": "2024-07-17T12:24:23.624Z"
                              },
                              {
                                "id": 9720,
                                "assignment_mcq_questions_id": 6158,
                                "answer": "2",
                                "marked_as_right_answer": true,
                                "order_no": null,
                                "created_at": "2024-07-17T12:24:23.633Z",
                                "updated_at": "2024-07-17T12:24:23.633Z"
                              }
                            ]
                          }
                        ],
                        "background_image": null,
                        "images": null,
                        "videos": null
                      }
                    }
                  ]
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
}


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




defineFeature(feature, test => {
  beforeEach(() => {
    jest.resetModules();
  });
  test("User navigates to Students", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let studentInstance: Student;

    given("I am a User loading Students", () => {
      wrapper = shallow(<Student {...screenProps} />);
    });
    when("I navigate to the Students", () => {
      studentInstance = wrapper.instance() as Student
    });
    then("Students will load with out errors", () => {
      studentInstance.componentWillUnmount()
      studentInstance.handleResize()
      expect(wrapper).toBeTruthy();
      wrapper.setState({ loading: true })
      jest.spyOn(studentInstance, 'handleRenderCalendar');
      studentInstance.handleStudentEventCalendar({})
      studentInstance.handleStudentWeekHeader({})
      studentInstance.handleStudentDateChange(new Date())

      wrapper.setState({ loading: false })
      const handleOpen = wrapper.findWhere((node) => (node.prop("data-testid") === 'handleStudentOpen'))
      expect(handleOpen.exists()).toBeTruthy();
      handleOpen.simulate("click")

      const customDatePicker = wrapper.findWhere((node) => (node.prop("data-testid") === 'custom-date-picker'))
      expect(customDatePicker.exists()).toBeTruthy();
      customDatePicker.simulate("close")
      studentInstance.handleStudentClose()

      studentInstance.getStudentCalendarEvents()
      MockApiCall(studentInstance, studentLessonCalendarData, {}, studentInstance.apiCalendarEventsCallId,)
      studentInstance.handleGetStudentEventsData(studentInstance.apiCalendarEventsCallId, studentLessonCalendarData, {})

      MockApiCall(studentInstance, {message:"Events Not found"}, {}, studentInstance.apiCalendarEventsCallId,)
      studentInstance.handleGetStudentEventsData(studentInstance.apiCalendarEventsCallId, {message:"Events Not found"}, {})

      studentInstance.myWeekHeader({ selectedDate: new Date(), label: "12 May", date: '12/05/2024', })
      studentInstance.handleMyEvents({ event: { overlap: false, endDate: '12/06/2024', startDate: "10/06/2024", startTime: "12:00 AM", endTime: "01:00 PM" } })
      studentInstance.handleColorEvents({ type: "lesson" })
      studentInstance.handleColorEvents({ type: "quiz" })

      const eventsData = [
        { id: 3, start: '12/06/2024', end: '13/06/2024', multiDayEvent: true, overlap: false, },
      ];
      studentInstance.refactorEventsBasedOnOverlap(eventsData);
      studentInstance.doEventsOverlap({ start: "13/06/2024", end: "14/06/2024" }, { start: "14/06/2024", end: "13/06/2024" })

      studentInstance.removeMultiDayEvents(eventsData)
      studentInstance.isMultiDayEvent({ id: 3, start: '12/06/2024', end: '13/06/2024', multiDayEvent: true, overlap: true, },)
      studentInstance.handleEditEventTypeCheck({ event: { type: "lesson" } })
      studentInstance.handleEditEventTypeCheck({ event: { type: "quiz" } })
      studentInstance.handleOpenAssignment({
        "event": {
          "endTime": '',
          "startTime": '',
          "id": '',
          "start": '',
          "end": '',
          "endDate": '',
          "type": 'assignment',
          "startDate": '',
          "title": '',
          "multiDayEvent": true,
          "overlap": true,
          lessonLive: true,
          quizLive: true,
          assignment: { data: { id:'1', attributes: { class_name: "ve", details: "ceve" } } },
          lessonCode: "vce",
          quizCode: "we"
        },
        "title": ''
      }, {} as any)
      studentInstance.handleOpenAssignment({
        "event": {
          "endTime": '',
          "startTime": '',
          "id": '',
          "start": '',
          "end": '',
          "endDate": '',
          "type": 'lesson',
          "startDate": '',
          lessonLive: true,
          quizLive: true,
          "title": '',
          "multiDayEvent": true,
          "overlap": true,
          assignment: { data: {id:'1', attributes: { class_name: "ve", details: "ceve" } } },
          lessonCode: "vce",
          quizCode: "we"
        },
        "title": ''
      }, {} as any)
      studentInstance.handleOpenAssignment({
        "event": {
          "endTime": '',
          "startTime": '',
          "id": '',
          "start": '',
          "end": '',
          "endDate": '',
          "type": 'quiz',
          "startDate": '',
          "title": '',
          "multiDayEvent": true,
          lessonLive: true,
          quizLive: true,
          "overlap": true,
          assignment: { data: { id:'1',attributes: { class_name: "ve", details: "ceve" } } },
          lessonCode: "vce",
          quizCode: "we"
        },
        "title": ''
      }, {} as any)

      studentInstance.setState({ openAssignment: true });
      const closeAssignment = wrapper.findWhere((node) => (node.prop("data-testid") === 'closeAssignment'))
      expect(closeAssignment.exists()).toBeTruthy();
      closeAssignment.simulate("close");
      closeAssignment.prop("onClose")()

      studentInstance.handleLesssonToLive({event:{lessonLive: true}} as any)
      studentInstance.handleLesssonToLive({event:{lessonLive: false}} as any)

      studentInstance.handleQuizToLive({event:{quizLive: true}} as any)
      studentInstance.handleQuizToLive({event:{quizLive: false}} as any)
      studentInstance.handleCloseLiveModal()
      const openAssignment = wrapper.findWhere((node) => (node.prop("data-testid") === 'editTeacherCalendarEvents'))
      openAssignment.simulate("click");
      
    });
  });
});

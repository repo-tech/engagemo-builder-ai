export const teacherDashboardPropsMock = {
  teacherState: {
    classList: [],
    searchInputClassName: "",
    totalStudentCount: 0,
    selectedView: "dashboard", // Assuming the selected view is 'dashboard'
  },
  handlePageChange: jest.fn(),
  handleSearchClassName: jest.fn(),
  pageLimit: 10,
  pageNo: 1,
};

export const teacherInfoPropsMock = {
  classList: [],
  handleSearchClassName: jest.fn(),
  searchInputClassName: "",
  handlePageChange: jest.fn(),
  pageLimit: 10,
  totalStudentCount: 0,
  pageNo: 1,
};

export const classListPropsMock = {
  dataList: [],
};

export const classListDataMock = {
  dataList: [{
    id: "1a2b3c",
    image: "https://example.com/image1.jpg",
    name: "Mathematics",
    studentCount: "25",
    classCode: 101
  },
],
  isTeacher:true,
  showMore:true,
  deleteClassCallback:jest.fn()
}

export const classDetailsPropsMock = {
  teacher: { id: 1 },
  navigateToSection: () => {}
}

export const actionItemsPropsMock = {
  totalStudentCount: 1,
  setSelectedOption: jest.fn(),
  getFormClassList: jest.fn(),
  formClassList: [],
  redirectToLibrary: jest.fn(),
  redirectToLibraryassignment:jest.fn()
};

export const createModalPropsMock: any = {
  handleCloseModal: jest.fn(),
  createLesson: jest.fn(),
  formClassList: [],
  selectedOption: "Lesson",
};

export const optionModalPropsMock: any = {
  handleCloseModal: jest.fn(),
  handleCreateOpenModal: jest.fn(),
};
export const createLessonFormDataMock = {
  optionName: "Lesson",
  class: "1",
  startDate: "23/11/2023",
  endDate: "23/11/2023",
  objective: "test",
  attachment:"image"
};


export const mockResponseStudentData = {
  data: {
    id: "264",
    type: "student",
    attributes: {
      full_name: "elvish",
      activated: true,
      course: "",
      email: "elvish223@gmail.com",
      gender: "male",
      full_phone_number: "919283098740",
      teacher_id: 262,
      school_admin: 218,
      grade_id: "",
      user_password: "Password@123",
      account_type: null,
      updated_at: "2023-11-02T07:31:37.925Z",
      date_of_birth: null,
      role: "Student",
      classes: [
        {
          id: "49",
          type: "teacher_class",
          attributes: {
            class_name: "Physics",
            class_id: "physics",
            created_at: "2023-11-02T07:26:49.605Z",
            updated_at: "2023-11-02T07:26:49.627Z",
            attachment:
              "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBZlE9IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--041eec73b9ffcb1d94f2e325f5b37787c5821118/image_BgCopy134.png",
            full_name: null,
            student_count: null,
            teacher_id: 262,
          },
        },
      ],
      profile_status: "complete",
      date_created: "02/11/2023",
    },
  },
};

export const formClassListStateMock=[{
    id:"1",
    name:"maths",
    studentCount:10,
    image:"image"
}]

export const getFormClassListApiResponseMock = {
  data: [
    {
      id: "1",
      attributes: {
        class_name: "maths",
        student_count: 10,
        attachment: "image",
      },
    },
  ],
};

export const getUserGroupApiResponseMock = {
  data: [
    {
      "0": {
        "id": "66",
        "type": "user_group",
        "attributes": {
          "teacher_classes_id": 126,
          "lessons_id": null,
          "quiz_id": null,
          "user_group_name": "Delta_Group",
          "group_alias": "654878706327",
          "group_link": "Delta_Group/invite4",
          "account_id": 507,
          "teacher_classes_name": "Physics Class",
          "lesson_name": null,
          "quiz_name": null,
          "no_of_student": 9,
          "assignment": [],
          "students": [],
          "teacher_name": "Tomd",
          "date_created": "10/06/2024",
          "last_updated": "10/06/2024"
        }
      }
    }
  ]
};

export const getStudentsEmailApiResponseMock = {
  students: [
    {
      "0": {
        "id": 512,
        "email": "yash9@yopmail.com"
      }
    },
    {
      "1": {
        "id": 514,
        "email": "teja9@yopmail.com"
      }
    }
  ]
};

export const createAssignmentFormDataMock = {
  optionName: "Assignment",
  class: "1",
  startDate: "23/11/2023",
  endDate: "23/11/2023",
  objective: "test",
  attachment:"image",
  startTime:'12:00 AM',
  endTime:'12:00 AM',
};

export const teacherMockState = {"classList": [], "searchInputClassName": "", "selectedView": "Dashboard", "totalStudentCount": 0}

export const assignmentClassListMyLibraryMock = [
  {
    "id": "271",
    "type": "teacher_class",
    "attributes": {
      "class_name": "New Rohit",
      "attachment": null,
      "student_count": 0,
      "teacher_id": 507
    }
  }
];
export const assignmentClassListSharedLibraryMock = [
  {
    "id": "421",
		"type": "assignments",
		"attributes": {
			"teacher_classes_id": 126,
			"assignment_name": "Public Assignment",
			"teacher_id": 507,
			"assignment_stage_name": "add_text",
			"assignment_attachment": null,
			"class_name": "Physics Class",
			"student_submit_count": 0,
		}
  }
];

export const quizClassListMyLibraryMock = [
  {
    "id": "271",
    "type": "teacher_class",
    "attributes": {
      "class_name": "New Rohit",
      "attachment": null,
      "student_count": 0,
      "teacher_id": 507
    }
  }
];
export const quizClassListSharedLibraryMock = [
  {
    "id": "699",
		"type": "quizzes",
		"attributes": {
			"teacher_classes_id": 165,
			"quiz_name": "Perfect Quiz",
			"quiz_attachment": null,
			"class_name": "Khalid's Class",
			"student_submit_count": 0,
		}
  }
];

export const foldersListMock = {
  assignment_folders: {
    data: [
      {
        "id": "33",
        "type": "assignment_folder",
        "attributes": {
          "account_id": 507,
          "folder_name": "Data Folder",
          "teacher_class_id": 126,
          "folder_type": "assignment",
          "assignments": {
            "data": [
              {
                "id": "421",
                "type": "assignments",
                "attributes": {
                  "teacher_classes_id": 126,
                  "assignment_name": "Public Assignment",
                  "teacher_id": 507,
                  "details": "Public assignment",
                  "assignment_attachment": null,
                  "class_name": "Physics Class",
                  "student_submit_count": 0,
                }
              }
            ]
          },
        }
      }
    ]
  },
  assignments: {
    data: [
      {
        "id": "739",
        "type": "assignments",
        "attributes": {
          "teacher_classes_id": 271,
          "assignment_name": "rohit",
          "teacher_id": 507,
          "assignment_attachment": null,
          "class_name": "New Rohit",
          "student_submit_count": 0,
        }
      }
    ]
  },
  quiz_folders: {
    data: [
      {
        "id": "30",
        "type": "folder",
        "attributes": {
          "account_id": 507,
          "folder_name": "Data Lesson",
          "teacher_class_id": 126,
          "folder_type": "quiz",
          "quizzes": {
            "data": []
          }
        }
      }
    ]
  },
  quizzes: {
    data: [
      {
        "id": "689",
        "type": "quizzes",
        "attributes": {
          "teacher_classes_id": 126,
          "quiz_name": "Dynamics Quiz",
          "quiz_attachment": null,
          "class_name": "Physics Class",
          "student_submit_count": 0,
        }
      }
    ]
  }
}

export const mockTeacherAssignTaskListForAssignment = {
  "data": [
      {
          "id": "504",
          "type": "assign_task",
          "attributes": {
              "id": 504,
              "teacher_class_id": 126,
              "assign_class_id": 191,
              "assignment_id": 335,
              "assignment_folder_id": null,
              "quiz_id": null,
              "quiz_folder_id": null,
              "days_left": 4,
              "start_date": "2024-06-06",
              "due_date": "2034-06-06",
              "assignment": {
                  "data": {
                      "id": "335",
                      "type": "assignments",
                      "attributes": {
                          "teacher_classes_id": 126,
                          "assignment_name": "HTML Assignment",
                          "details": "Welcome to the crew",
                          "class_name": "Physics Class",
                          "student_submit_count": 0,
                      }
                  }
              },
              "quiz": {
                  "data": null
              }
          }
      }
  ],
  "meta": {
    "total_pages": 1,
  }
}

export const mockTeacherAssignTaskListForQuiz = {
  "data": [
      {
          "id": "502",
          "type": "assign_task",
          "attributes": {
              "id": 502,
              "teacher_class_id": 225,
              "assign_class_id": 269,
              "assignment_id": null,
              "assignment_folder_id": null,
              "quiz_id": 928,
              "quiz_folder_id": null,
              "days_left": 3,
              "start_date": "2024-06-06",
              "due_date": "2034-06-06",
              "assignment": {
                  "data": null
              },
              "quiz": {
                  "data": {
                      "id": "928",
                      "type": "quizzes",
                      "attributes": {
                          "teacher_classes_id": 225,
                          "quiz_name": "k",
                          "details": ",;lmmlk",
                          "due_date": 0,
                          "class_name": "Significant Class",
                          "student_submit_count": 0,
                      }
                  }
              }
          }
      }
  ]
}

export const mockTeacherNoAssignTaskList = {
  message : "No assign task list found"
}

import { jest } from "@jest/globals";
import { ACTIONS, Roles } from "../../../components/src/types";
export const teacherListPropsMock: any = {
  callback: jest.fn(),
  teachersList: [
    {
      id: "1",
      attributes: {
        full_name: "John Doe",
        image: "image",
      },
    },
    {
      id: "2",
      attributes: {
        full_name: "John Snow",
        image: "",
      },
    },
  ],
};
export const teacherListPagePropsMock: any = {
  searchInput: "",
  searchItem: "",
  handleSearchInput: jest.fn(),
  teachersList: [
    {
      id: "1",
      attributes: {
        full_name: "John Doe",
        image: "image",
      },
    },
    {
      id: "2",
      attributes: {
        full_name: "John Snow",
        image: "",
      },
    },
  ],
  handlePageChange: jest.fn(),
  pageLimit: 10,
  getClasses: jest.fn(),
  loading: false,
};
export const customContextMenuPropsMock: any = {
  anchorEl: null,
  
  openContextMenu: false,
  handleCloseContextMenu: jest.fn(),
  handleOpenDeleteModal:jest.fn(),
  openDeleteConfirmationModal:false,
  handleOpenNoMobileModal: jest.fn(),
  contextMenuData:{
    id: "1",
    type: "Lessons",
    name: "Lesson 1",
    itemType:"lesson"
  },
  selectedLessons:jest.fn(),
  lessons:[
    {
      id: 1,
      name: "lesson name",
      objective:"dummy objective",
      startDate: "12/04/2024",
      endDate: "12/04/2024",
      startTime:"12/04/2024",
      endTime:"12/04/2024",
      classId:112
  }
  ],
  downloadLesson:jest.fn(),
  deliverLessonApi:jest.fn(),
  handleOpenFolderList:jest.fn(),
  editPractice:jest.fn(),
  viewMyLibraryLesson: jest.fn(),
  viewMyLibraryAssignment: jest.fn(),
  handleOpenEditModal: jest.fn(),
  viewMyLibraryQuiz: jest.fn(),
};
export const customTablePropsMock: any = {
  practiceData: {
    type: "Lessons",
    data: [
      {
        id: "1",
        name: "Lesson 1",
        status: "Incomplete",
      },
      {
        id: "2",
        name: "Lesson 2",
        status: "Incomplete",
      },
    ],
  },
  deleteTableData: jest.fn(),
};
export const deleteEntryModalPropsMock: any = {
  handleCloseModal: jest.fn(),
  handleDeleteEntry: jest.fn(),
  contextMenuData: {
    id: "1",
    type: "Lessons",
    name: "Lesson 1",
  },
};
export const deleteEntryModalAssignmentsPropsMock: any = {
  handleCloseModal: jest.fn(),
  handleDeleteEntry: jest.fn(),
  contextMenuData: {
    id: "1",
    type: "Assignments",
    name: "Lesson 1",
  },
};
export const deleteEntryModalQuizPropsMock: any = {
  handleCloseModal: jest.fn(),
  handleDeleteEntry: jest.fn(),
  contextMenuData: {
    id: "1",
    type: "Quizzes",
    name: "Lesson 1",
  },
};
export const selectedPracticePropsMock: any = {
  locations: ["Location 1", "Location 2"],
  currentLocation: "Current Location",
  tableSearchInput: "Search Input",
  handleSearchInputTable: jest.fn(),
  redirect: jest.fn(),
  practiceData: {
    type: "Lessons",
    data: [
      { id: 1, name: "Item 1", status: "Complete" },
      { id: 2, name: "Item 2", status: "Complete" },
    ],
  },
  loading: false,
  handlePageChange: jest.fn(),
  pageLimit: 10,
  deleteTableData: jest.fn(),
};
export const shareLinkModalPropsMock: any = {
  handleCloseModal: jest.fn(),
  role:Roles.SUB_ADMIN
};
export const selectedClassPropsMock: any = {
  callback: jest.fn(),
  locations: ["Location 1", "Location 2"],
  currentLocation: "Current Location",
  redirect: jest.fn(),
};
export const classListPropsMock: any = {
  currentLocation: "Current Location",
  locations: ["Location 1", "Location 2"],
  teacherClasses: [
    {
      id: "1",
      name: "Maths",
      image: "image",
    },
    {
      id: "2",
      name: "Physics",
      image: "",
    },
  ],
  callback: jest.fn(),
  redirect: jest.fn(),
  loading: false,
};
export const getTeacherListResponseMock: any = {
  data: [
    {
      id: "1",
      attributes: {
        full_name: "John Snow",
        attachment: "image",
      },
    },
    {
      id: "2",
      attributes: {
        full_name: "John Doe",
        attachment: "",
      },
    },
  ],
  meta: {
    total_page: 1,
  },
};
export const teachersStateMock: any = [
  {
    id: '1',
    name: 'John Snow',
    image: {
      testUri: '../../../packages/blocks/catalogue/assets/default_image.jpg'
    }
  },
  {
    id: '2',
    name: 'John Doe',
    image: {
      testUri: '../../../packages/blocks/catalogue/assets/default_image.jpg'
    }
  }
];
export const getTeacherClassesResponseMock: any = {
  data: [
    {
      id: "1",
      attributes: {
        class_name: "Physics",
        attachment: "image",
      },
    },
    {
      id: "2",
      attributes: {
        class_name: "Maths",
        attachment: "",
      },
    },
  ],
};
export const classesStateMock: any = [
  { id: '1', name: 'Physics', image: 'image' },
  {
    id: '2',
    name: 'Maths',
    image: {
      testUri: '../../../packages/blocks/catalogue/assets/default_image.jpg'
    }
  }
] ;

export const newClassesState = [
  { id: '1', name: 'Physics', image: 'image' },
  {
    id: '2',
    name: 'Maths',
    image: {
      testUri: '../../../packages/blocks/catalogue/assets/noClassImg.svg'
    }
  }
]


export const getPracticeTableDataLessonsResponseMock: any = {
  data: [
    {
      id: "1",
      attributes: {
        lesson_name: "Lesson 1",
        status: "Complete",
      },
    },
    {
      id: "2",
      attributes: {
        lesson_name: "Lesson 2",
        status: "",
      },
    },
  ],
  meta: {
    total_page: 1,
  },
};
export const lessonData: any = {
  type: "Lessons",
  data: [
    {
      id: "1",
      name: "Lesson 1",
      status: "Complete",
    },
    {
      id: "2",
      name: "Lesson 2",
      status: "Incomplete",
    },
  ],
};
export const getPracticeTableDataAssignmentsResponseMock: any = {
  data: [
    {
      id: "1",
      attributes: {
        assignment_name: "Assignment 1",
        status: "Complete",
      },
    },
    {
      id: "2",
      attributes: {
        assignment_name: "Assignment 2",
        status: "",
      },
    },
  ],
  meta: {
    total_page: 4,
  },
};
export const assignmentData: any = {
  type: "Assignments",
  data: [
    {
      id: "1",
      name: "Assignment 1",
      status: "Complete",
    },
    {
      id: "2",
      name: "Assignment 2",
      status: "Incomplete",
    },
  ],
};
export const getPracticeTableDataQuizzesResponseMock: any = {
  data: [
    {
      id: "1",
      attributes: {
        quiz_name: "Quiz 1",
        status: "Complete",
      },
    },
    {
      id: "2",
      attributes: {
        quiz_name: "Quiz 2",
        status: "",
      },
    },
  ],
  meta: {
    total_page: 4,
  },
};
export const quizData: any = {
  type: "Quizzes",
  data: [
    {
      id: "1",
      name: "Quiz 1",
      status: "Complete",
    },
    {
      id: "2",
      name: "Quiz 2",
      status: "Incomplete",
    },
  ],
};
export const quizInitialState = {
  type: "Quizzes",
  data: [
    {
      id: "1",
      name: "Quiz 1",
      status: "Complete",
    },
    {
      id: "2",
      name: "Quiz 2",
      status: "Incomplete",
    },
  ],
};
export const afterDeleteQuizState: any = {
  type: "Quizzes",
  data: [
    {
      id: "2",
      name: "Quiz 2",
      status: "Incomplete",
    },
  ],
};
export const assignmentInitialState: any = {
  type: "Assignments",
  data: [
    {
      id: "1",
      name: "Assignment 1",
      status: "Complete",
    },
    {
      id: "2",
      name: "Assignment 2",
      status: "Incomplete",
    },
  ],
};
export const afterDeleteAssignmentState: any = {
  type: "Assignments",
  data: [
    {
      id: "2",
      name: "Assignment 2",
      status: "Incomplete",
    },
  ],
};

export const lessonInitialState: any = {
  type: "Lessons",
  data: [
    {
      id: "1",
      name: "Lesson 1",
      status: "Complete",
    },
    {
      id: "2",
      name: "Lesson 2",
      status: "Incomplete",
    },
  ],
};
export const afterDeleteLessonState: any = {
  type: "Lessons",
  data: [
    {
      id: "2",
      name: "Lesson 2",
      status: "Incomplete",
    },
  ],
};

export const classListPagePropsMock: any = {
    callback: jest.fn(),
    classList:[
      {
        id: "1",
        attributes: {
          class_name: "Physics",
          attachment: "image",
        },
      },
      {
        id: "2",
        attributes: {
          class_name: "Maths",
          attachment: "",
        },
      },
    ],
    handleTeacherClassPageChange:jest.fn(),
    searchInput: "",
    handleSearchInput: jest.fn(),
    pageLimit: 10,
    loading: false,
};

export const customTableForTeacherRolePropsMock: any = {
  practiceData: {
    type: "Lessons",
    data: [
      {
        itemType: 'folder',
        id: "16",
        name: "Physics",
        createdAt: "2024-03-07T05:24:03.434Z",
        updatedAt: "2024-03-07T05:24:03.434Z",
      },
      {
        itemType: 'lesson',
        id: "471",
        name: "Demo 1",
        totalStage:0,
        createdAt:"2024-03-05T07:14:31.703Z",
        updatedAt:"2024-03-05T07:14:31.716Z"
      },
      {
        itemType: 'lesson',
        id: "472",
        name: "Demo 2",
        totalStage:5,
        createdAt:"2024-03-05T07:14:31.703Z",
        updatedAt:"2024-03-05T07:14:31.716Z"
      },
    ],
  },
  showLessonsForSelectedFolder:jest.fn()
};

export const selectedPracticeForTeacherPropsMock: any = {
  handleSearchInputTableForTeacher:jest.fn(),
  locations: ["Location 1", "Location 2"],
  currentLocation: "Current Location",
  tableSearchInput: "Search Input",
  redirect: jest.fn(),
  practiceData: {
    type: "Lessons",
    data: [
      { id: 1, name: "Item 1", status: "Complete", totalStage: 0 },
      { id: 2, name: "Item 2", status: "Complete", totalStage: 1 },
    ],
  },
  loading: false,
  handleLessonPageChange: jest.fn(),
  pageLimitPractice: 10,
  deleteTableData: jest.fn(),
  handleOpenAddFolderModal: jest.fn(),
  handleCloseAddFolderModal: jest.fn(),
  openAddFolderModal:false
};
export const contextMenuForTeacheRolePropsMock: any = {
  anchorEl: null,
  openContextMenu: false,
  handleCloseContextMenu: jest.fn(),
  handleOpenDeleteModal:jest.fn(),
  openDeleteConfirmationModal:false,
  handleOpenNoMobileModal: jest.fn(),
  contextMenuData:{
    id: "1",
    type: "Lessons",
    name: "Lesson 1",
    itemType:"lesson"
  },
  selectedLessons:jest.fn(),
  lessons:[
    {
      id: 1,
      name: "lesson name",
      objective:"dummy objective",
      startDate: "12/04/2024",
      endDate: "12/04/2024",
      startTime:"12/04/2024",
      endTime:"12/04/2024",
      classId:112
  }
  ],
  downloadLesson:jest.fn(),
  deliverLessonApi:jest.fn(),
  handleOpenFolderList:jest.fn(),
  editPractice:jest.fn(),
  viewMyLibraryLesson: jest.fn(),
  viewMyLibraryAssignment: jest.fn(),
  handleOpenEditModal: jest.fn(),
  viewMyLibraryQuiz: jest.fn(),
};
export const contextMenuForTeacheRoleAssignmentPropsMock: any = {
  anchorEl: null,
  openContextMenu: false,
  handleCloseContextMenu: jest.fn(),
  handleOpenDeleteModal:jest.fn(),
  openDeleteConfirmationModal:false,
  handleOpenNoMobileModal: jest.fn(),
  contextMenuData:{
    id: "1",
    type: "Assignments",
    name: "Assignment 1",
    itemType:"assignment"
  },
  selectedLessons:jest.fn(),
  downloadLesson:jest.fn(),
  deliverLessonApi:jest.fn(),
  handleOpenFolderList:jest.fn(),
  editPractice:jest.fn(),
  viewMyLibraryLesson: jest.fn(),
  viewMyLibraryAssignment: jest.fn(),
  handleOpenEditModal: jest.fn(),
  viewMyLibraryQuiz: jest.fn(),
};
export const contextMenuForTeacheRolePropsMock2: any = {
  anchorEl: null,
  openContextMenu: false,
  handleCloseContextMenu: jest.fn(),
  handleOpenDeleteModal:jest.fn(),
  openDeleteConfirmationModal:false,
  contextMenuData:{
    id: "1",
    type: "folder",
    name: "Lesson 1",
    itemType:"folder"
  },
  selectedLessons:jest.fn(),
  lessons:[
    {
      id: 1,
      name: "lesson name",
      objective:"dummy objective",
      startDate: "12/04/2024",
      endDate: "12/04/2024",
      startTime:"12/04/2024",
      endTime:"12/04/2024",
      classId:112
  }
  ],
  downloadLesson:jest.fn(),
  deliverLessonApi:jest.fn(),
  handleOpenFolderList:jest.fn(),
  editPractice:jest.fn(),
  handleOpenAddFolderModal:jest.fn()
};
export const getClassListResponseMock: any = {
  data: [
    {
      id: "1",
      attributes: {
        class_name: "Physics",
        attachment: "image",
      },
    },
    {
      id: "2",
      attributes: {
        class_name: "Maths",
        attachment: "",
      },
    },
  ],
  meta: {
    total_page: 1,
  },
};

export const getLessonsFolderForTeacherRoleResponseMock: any = {
    lesson_folders: {
        data: [
            {
                id: "16",
                type: "lesson_folder",
                attributes: {
                    account_id: 262,
                    folder_name: "Physics",
                    teacher_class_id: 49,
                    lessons: [],
                    created_at: "2024-03-07T05:24:03.434Z",
                    updated_at: "2024-03-07T05:24:03.434Z"
                }
            }
        ]
    },
    lessons: {
        data: [
            {
              id: "472",
              type: "lesson",
              attributes: {
                    lesson_name: "Demo",
                    lesson_objective: "Text",
                    account_id: 262,
                    teacher_classes_id: 49,
                    start_time: null,
                    end_time: null,
                    start_date: "05/03/2024",
                    end_date: "09/03/2024",
                    lesson_code: "lesson854748",
                    lesson_status: "pending",
                    status: "Incomplete",
                    add_text: {},
                    created_at: "2024-03-05T07:14:31.703Z",
                    updated_at: "2024-03-05T07:14:31.716Z",
                    lesson_attachment: "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBc29EIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--da0d5974a197172617c136ac5e9c112c99d3e83f/accountsIcon.svg",
                    total_stages: 5,
                    images: null
                }
            }
        ]
    },
    meta: {
        current_page: 1,
        total_pages: 27,
        next_page: 2,
        previous_page: null,
        per_page: 2,
        total_count: 53
    }
}


export const lessonData2: any = {
  type: "Lessons",
  data: [
    {
      itemType: 'folder',
      id: "16",
      name: "Physics",
      createdAt: "2024-03-07T05:24:03.434Z",
      updatedAt: "2024-03-07T05:24:03.434Z"
    },
    {
      itemType: 'lesson',
      id: "472",
      name: "Demo",
      totalStage:5,
      createdAt:"2024-03-05T07:14:31.703Z",
      updatedAt:"2024-03-05T07:14:31.716Z"
    },
  ],
};

export const addFolderModalPropsMock: any = {
  handleCloseAddFolderModal: jest.fn(),
  createLessonFolder:jest.fn(),
  folderName:{
    name:"",
      type:"Add",
      id:""
  }
};
export const folderListStateMock:any = [
  {
    id:"2",
    name:"Physics",
  },
  {
    id:"1",
    name:"Maths",
  },
]
export const folderListPropsMock: any = {
  anchorEl:null,
    open:{ show: false, type: "Add", id: 1, name: "lesson 1" },
    onClose:jest.fn(),
    handleOpenMoveConfirmationPopUp:jest.fn(),
    handleCloseMoveConfirmationPopUp:jest.fn(),
    openMovePopup:false,
    contextMenuData:{
      id: "1",
      type: "Lessons",
      name: "Lesson 1",
    },
    moveLessonToFolder:jest.fn(),
    handleSetFolderId:jest.fn(),
    folderId:"",
    openMoveSuccessPopup:false,
    handleCloseSuccessPopup:jest.fn(),
    folderList:folderListStateMock
}

export const moveConfirmationPopUpPropsMock:any={
  handleClose:jest.fn(), 
  contextMenuData:{
    id: "1",
    type: "Lessons",
    name: "Lesson 1",
    itemType:"lesson"
  },
  moveLessonToFolder:jest.fn(),
  folderId:"2"
}

export const moveSuccessPopupPropsMock:any = {
  handleClose:jest.fn(),
  type:"lesson"
}
export const moveSuccessPopupPropsMock2:any = {
  handleClose:jest.fn(),
  type:"Annotations"
}

export const createLessonFolderResponseMock:any = {
  data: {
      id: "13",
      type: "lesson_folder",
      attributes: {
          account_id: 262,
          folder_name: "Maths",
          teacher_class_id: 98,
          lessons: [],
          created_at: "2024-03-06T10:18:07.571Z",
          updated_at: "2024-03-06T10:18:07.571Z"
      }
  }
}

export const moveLessonToFolderResponseMock:any = {
  data: {
      id: "3",
      type: "lesson_folder",
      attributes: {
          account_id: 262,
          folder_name: "Maths",
          lessons: [
              {
                  id: 28,
                  lesson_name: "Figmentation Classes II",
                  lesson_objective: "Welcome People",
                  teacher_course_id: 6,
                  created_at: "2023-09-29T07:56:15.708Z",
                  updated_at: "2023-09-29T07:56:15.775Z",
                  account_id: 48,
                  start_time: "2023-09-30T09:00:00+05:30",
                  end_time: "2023-09-30T14:30:00+05:30",
                  start_date: "30/09/2023",
                  end_date: "30/09/2023",
                  teacher_classes_id: null,
                  status: null,
                  lesson_code: null,
                  add_text: {},
                  lesson_status: null
              }
          ],
          created_at: "2024-03-04T10:29:04.030Z",
          updated_at: "2024-03-06T10:27:22.362Z"
      }
  }
}

export const getFolderListResponseMock:any = {
  data: [
      {
          id: "2",
          type: "lesson_folder",
          attributes: {
              account_id: 262,
              folder_name: "Physics",
              teacher_class_id: 49,
              lessons: [],
              created_at: "2024-03-04T10:17:07.276Z",
              updated_at: "2024-03-04T10:17:07.276Z"
          }
      },
      {
          id: "1",
          type: "lesson_folder",
          attributes: {
              account_id: 262,
              folder_name: "Maths",
              teacher_class_id: 49,
              lessons: [
                  {
                      id: 28,
                      lesson_name: "Figmentation Classes II",
                      lesson_objective: "Welcome People",
                      teacher_course_id: 6,
                      created_at: "2023-09-29T07:56:15.708Z",
                      updated_at: "2023-09-29T07:56:15.775Z",
                      account_id: 48,
                      start_time: "2023-09-30T09:00:00+05:30",
                      end_time: "2023-09-30T14:30:00+05:30",
                      start_date: "30/09/2023",
                      end_date: "30/09/2023",
                      teacher_classes_id: null,
                      status: null,
                      lesson_code: null,
                      add_text: {},
                      lesson_status: null
                  },
                  {
                      id: 481,
                      lesson_name: "credced",
                      lesson_objective: "cdecdc",
                      teacher_course_id: null,
                      created_at: "2024-03-05T13:39:29.786Z",
                      updated_at: "2024-03-05T13:39:29.798Z",
                      account_id: 262,
                      start_time: null,
                      end_time: null,
                      start_date: "14/03/2024",
                      end_date: "22/03/2024",
                      teacher_classes_id: 104,
                      status: "Incomplete",
                      lesson_code: "lesson563380",
                      add_text: {},
                      lesson_status: "pending"
                  }
              ],
              created_at: "2024-03-04T08:30:02.894Z",
              updated_at: "2024-03-06T10:26:33.561Z"
          }
      },
  ]
}

export const deleteLessonFolderModalPropsMock:any={
  handleCloseModal:jest.fn(),
  contextMenuData:{
    id: "1",
    type: "Lessons",
    name: "Lesson 1",
    itemType:"lesson"
  },
  deleteLessonFolder:jest.fn(),
  deleteStudentLibrary:jest.fn()
}
export const deleteLessonFolderModalPropsMock2:any={
  handleCloseModal:jest.fn(),
  contextMenuData:{
    id: "1",
    type: "folder",
    name: "folder 1",
    itemType:"folder"
  },
  deleteLessonFolder:jest.fn(),
  deleteStudentLibrary:jest.fn()
}
export const selectedFolderViewPropsMock:any={
  redirect:jest.fn(),
  currentLocation:"Current location",
  locations: ["Location 1", "Location 2"],
  lessons:[
    {
      itemType: 'lesson',
      id: "16",
      name: "Physics",
      createdAt: "2024-03-07T05:24:03.434Z",
      updatedAt: "2024-03-07T05:24:03.434Z"
    },
    {
      itemType: 'lesson',
      id: "472",
      name: "Demo",
      totalStage:5,
      createdAt:"2024-03-05T07:14:31.703Z",
      updatedAt:"2024-03-05T07:14:31.716Z"
    },
  ]
}


export const selectedFolderLessonListPropsMock:any={
  lessons:[
    {
      itemType: 'lesson',
      id: "16",
      name: "Physics",
      createdAt: "2024-03-07T05:24:03.434Z",
      updatedAt: "2024-03-07T05:24:03.434Z"
    },
    {
      itemType: 'lesson',
      id: "472",
      name: "Demo",
      totalStage:5,
      createdAt:"2024-03-05T07:14:31.703Z",
      updatedAt:"2024-03-05T07:14:31.716Z"
    },
  ]
}

export const getLessonListByFolderResponsePropsMock:any={
    data:{
      id:"40",
      type:"lesson_folder",
      attributes:{
        account_id:262,
        folder_name:"Maths",
        teacher_class_id:107,
        lessons:{
          data:[
            {
              id:"627",
              type:"lesson",
              attributes:{
                lesson_name:"lesson1",
                lesson_objective:"",
                account_id:262,
                teacher_classes_id:107,
                status:"Incomplete",
                created_at:"2024-03-15T06:55:44.535Z",
                updated_at:"2024-03-15T06:55:44.535Z",
                total_stages:4,
                }},
                ]},
        created_at:"2024-03-22T09:54:24.225Z",
        updated_at:"2024-03-29T10:58:45.519Z"}},
        meta:{
          total_page:1,
        }
}

export const getAssignmentListByFolderResponsePropsMock:any={
  "data": {
      "id": "11",
      "type": "assignment_folder",
      "attributes": {
          "account_id": 262,
          "folder_name": "asd",
          "teacher_class_id": 132,
          "folder_type": "assignment",
          "assignments": {
              "data": [
                  {
                      "id": "262",
                      "type": "assignments",
                      "attributes": {
                          "teacher_classes_id": 132,
                          "assignment_name": "frefer",
                          "start_date": "",
                          "end_date": "",
                          "start_time": null,
                          "end_time": null,
                          "teacher_id": 262,
                          "assignment_status": "pending",
                          "status": "incomplete",
                          "details": "",
                          "shared": false,
                          "downloaded": false,
                          "created_at": "2024-05-20T10:08:55.919Z",
                          "updated_at": "2024-05-20T10:08:55.919Z",
                          "assignment_stage_name": "MCQ",
                          "sub_stage_name": null,
                          "assignment_attachment": null,
                          "class_name": "testeddddd",
                          "total_stage": 1,
                          "days_left": 0,
                          "object_type": "assignment"
                      }
                  }
              ]
          },
          "created_at": "2024-05-29T07:11:02.582Z",
          "updated_at": "2024-05-29T07:11:02.582Z"
      }
  },
  "meta": {
      "current_page": 1,
      "total_page": 2,
      "next_page": 2,
      "privacy_page": null,
      "per_page_count": null
  }
}
export const getQuizListByFolderResponsePropsMock:any={
  "data": {
      "id": "1203",
      "type": "folder",
      "attributes": {
          "account_id": 157,
          "folder_name": "Your folder name",
          "teacher_class_id": 3404,
          "created_at": "2024-05-03T07:46:43.995Z",
          "updated_at": "2024-05-03T07:46:43.995Z",
          "quizzes":{
          "data": [
              {
                  "id": 1491,
                  "teacher_classes_id": 3404,
                  "lessons_id": 1645,
                  "teacher_id": 157,
                  "quiz_name": "Earth",
                  "start_date": "19/02/2024",
                  "end_date": "28/02/2024",
                  "details": "nothignl aeouhn oieghm",
                  "add_to_calendar": false,
                  "created_at": "2024-04-28T16:28:22.917Z",
                  "updated_at": "2024-04-30T12:09:59.772Z",
                  "start_time": "2024-02-19T21:00:00+05:30",
                  "end_time": "2024-02-28T22:00:00+05:30",
                  "total_stage":1
              }
          ]}
      }
  },
  "meta": {
      "current_page": 1,
      "total_page": 2,
      "next_page": 2,
      "privacy_page": null,
      "per_page_count": null
  }
}
export const lessonsMock : any = [
  {
    itemType: 'lesson',
    id: "627",
    name: "lesson1",
    totalStage:4,
    createdAt: "2024-03-15T06:55:44.535Z",
    updatedAt: "2024-03-15T06:55:44.535Z",
  }
]

export const lessonsMock2 : any = [
  {
    itemType: 'assignment',
    id: "262",
    name: "frefer",
    totalStage:1,
    createdAt: "2024-05-20T10:08:55.919Z",
    updatedAt: "2024-05-20T10:08:55.919Z",
  }
]
export const lessonsMock3 : any = [
  {
    itemType: 'quiz',
    id: "1491",
    name: "Earth",
    totalStage:1,
    createdAt: "2024-04-28T16:28:22.917Z",
    updatedAt: "2024-04-30T12:09:59.772Z",
  }
]

export const moveOutApiResponsePropsMock:any={
  data:{
    id:"40",
    type:"lesson_folder",
    attributes:{
      account_id:262,
      folder_name:"Maths",
      teacher_class_id:107,
      lessons:{
        data:[
          {
            id:"1",
            type:"lesson",
            attributes:{
              lesson_name:"lesson1",
              lesson_objective:"",
              account_id:262,
              teacher_classes_id:107,
              status:"Incomplete",
              created_at:"2024-03-15T06:55:44.535Z",
              updated_at:"2024-03-15T06:55:44.535Z",
              total_stages:4,
              }},
              ]},
      created_at:"2024-03-22T09:54:24.225Z",
      updated_at:"2024-03-29T10:58:45.519Z"}},
}
export const profileDataMockResponse = {
  data: {
    id: 1,
    attributes: {
      full_name: "John Doe",
      email: "jhon@yopmail.com",
      gender: "male",
      summary: "test",
      password: "password",
      institution: "IIT",
      image: "string",
    },
  },
};

export const getStudentClassesResponseMock: any = {
  data: {
    id:1,
    attributes: {
      teacher_id:2,
      classes: [
        { class_name: "Physics", attachment: null },
      ],
    },
  },
};

export const studentClassRepsonseAttachment = {
  data : {"id": "557",
  "type": "student",
  "attributes": {
    "full_name": "Satyam Gupta",
    "activated": true,
    "course": null,
    "email": "satyam.gupta2@deeporion.com",
    "gender": "male",
    "full_phone_number": "",
    "teacher_id": 553,
    "school_admin": null,
    "grade_id": null,
    "user_password": "Test@1234",
    "account_type": null,
    "updated_at": "2024-06-07T06:41:35.286Z",
    "date_of_birth": "22/06/2009",
    "role": "Student",
    "classes": [
      {
        "id": "170",
        "type": "teacher_class",
        "attributes": {
          "class_name": "MPSC Class",
          "class_code": "097148589714",
          "start_date": "2024-06-06",
          "end_date": "2024-06-30",
          "class_status": "Incomplete",
          "created_at": "2024-06-06T07:27:06.031Z",
          "updated_at": "2024-06-06T07:27:06.031Z",
          "attachment": "image",
          "full_name": null,
          "student_count": null,
          "teacher_id": 553
        }
      }
    ],
    "profile_status": "complete",
    "date_created": "07/06/2024"
  }}
}

export const studentClassRepsonse = {
  data : {"id": "557",
  "type": "student",
  "attributes": {
    "full_name": "Satyam Gupta",
    "activated": true,
    "course": null,
    "email": "satyam.gupta2@deeporion.com",
    "gender": "male",
    "full_phone_number": "",
    "teacher_id": 553,
    "school_admin": null,
    "grade_id": null,
    "user_password": "Test@1234",
    "account_type": null,
    "updated_at": "2024-06-07T06:41:35.286Z",
    "date_of_birth": "22/06/2009",
    "role": "Student",
    "classes": [
      {
        "id": "170",
        "type": "teacher_class",
        "attributes": {
          "class_name": "MPSC Class",
          "class_code": "097148589714",
          "start_date": "2024-06-06",
          "end_date": "2024-06-30",
          "class_status": "Incomplete",
          "created_at": "2024-06-06T07:27:06.031Z",
          "updated_at": "2024-06-06T07:27:06.031Z",
          "attachment": null,
          "full_name": null,
          "student_count": null,
          "teacher_id": 553
        }
      }
    ],
    "profile_status": "complete",
    "date_created": "07/06/2024"
  }}
}


export const dataTablePropsMock: any = {
  practiceData: {
    type: "Lessons",
    data: [
      {
        id: "1",
        name: "Lesson 1",
        status: "Incomplete",
      },
      {
        id: "2",
        name: "Lesson 2",
        status: "Incomplete",
      },
    ],
  },
   notesList :[
    { lessonId: 1 },
    { lessonId: 2 },
    { lessonId: 3 },
  ]
 
};
export const StudentPracticePropsMock:any={
  locations: ["Location 1", "Location 2"],
  currentLocation: "Current Location",
  tableSearchInput: "Search Input",
  handleSearchInputTable: jest.fn(),
  redirect: jest.fn(),
  handleOpenAddNotesModal:jest.fn(),
  handleCloseContextMenu:jest.fn(),
  practiceData: {
    type: "Lessons",
    data: [
      { id: 1, name: "Item 1", status: "Complete" },
      { id: 2, name: "Item 2", status: "Complete" },
    ],
  },
  loading: false,
  handlePageChange: jest.fn(),
  pageLimit: 10,
}
export const StudentCustomContextMenuPropsMock: any = {
  anchorEl: null,
  openContextMenu: false,
  handleCloseContextMenu: jest.fn(),
  contextMenuData:{
    id:"123",
  },
  selectedLessons:jest.fn(),
  handleOpenNoMobileModal: jest.fn()
};
export const classListMock:any=[
  {
    id: "1",
    name:"Physics",
    attachment: "image",
  },
]
export const mockData={
  data:[{
    "id": "5",
    "type": "annotations",
    "attributes": {
        "lesson_markup_tools_id": 4035,
        "quiz_markup_tool_id": null,
        "assignment_markup_tool_id": null,
        "account_id": 262,
        "highlight_text": "Article",
        "position_data": [
            {
                "offset": 13,
                "container": "",
                "end_offset": 13,
                "containerId": "495c1ee8-9180-4304-84aa-214bf4f1d424",
                "end_container": ""
            }
        ],
        "colour_code": "rgb(58,67,154,0.6)",
        "created_at": "2024-05-27T05:41:58.600Z",
        "updated_at": "2024-05-27T05:41:58.600Z"
    }
},
]
  }
  export const mockData1={
    data:[{
      "id": "5",
      "type": "annotations",
      "attributes": {
          "lesson_markup_tools_id": null,
          "quiz_markup_tool_id": 4035,
          "assignment_markup_tool_id": null,
          "account_id": 262,
          "highlight_text": "Article",
          "position_data": [
              {
                  "offset": 13,
                  "container": "",
                  "end_offset": 13,
                  "containerId": "495c1ee8-9180-4304-84aa-214bf4f1d424",
                  "end_container": ""
              }
          ],
          "colour_code": "rgb(58,67,154,0.6)",
          "created_at": "2024-05-27T05:41:58.600Z",
          "updated_at": "2024-05-27T05:41:58.600Z"
      }
  },
  ]
    }
    export const getStagesResponseMock = {
      data: [
        {
          id: 1,
          attributes: {
            title: "Title",
            stage_number: "1",
            lesson_stage_name: "add_text",
          },
        },
        {
          id: 2,
          attributes: {
            title: "Title",
            stage_number: "1A",
            lesson_stage_name: "add_text",
          },
        },
      ],
    };
export const lessonPreviewPagePropsMock1: any = {
  locations: ["Location 1", "Location 2"],
  currentLocation: "Current Location",
  redirect:jest.fn(),
  stageType:ACTIONS.ADD_TEXT,
  pageStageLimit:2,
  nextStage:jest.fn(),
  prevStage:jest.fn(),
  pageNoStage:1,
  currentStage:{
    id: "2475",
    stageNumber: 1,
    stageType: "add_text",
    title: "Text stage question",
    attributes:{
     description:["description1"],
     videos_url:[null],
     videos:null
   },
   type:"lesson_markup_tool"
 },
 isAnnotate:true,
 highlights:mockData.data,
 highlightedData:[{
  "id": "5",
  "type": "annotations",
  "attributes": {
      "lesson_markup_tools_id": 4035,
      "quiz_markup_tool_id": null,
      "assignment_markup_tool_id": null,
      "account_id": 262,
      "highlight_text": "Article",
      "position_data": [
          {
              "offset": 13,
              "container": "",
              "end_offset": 13,
              "containerId": "495c1ee8-9180-4304-84aa-214bf4f1d424",
              "end_container": ""
          }
      ],
      "colour_code": "rgb(58,67,154,0.6)",
      "created_at": "2024-05-27T05:41:58.600Z",
      "updated_at": "2024-05-27T05:41:58.600Z"
  }
},{
  "id": "5",
  "type": "annotations",
  "attributes": {
      "lesson_markup_tools_id": 4035,
      "quiz_markup_tool_id": null,
      "assignment_markup_tool_id": null,
      "account_id": 262,
      "highlight_text": "Article",
      "position_data": [
          {
              "offset": 9,
              "container": "",
              "end_offset": 9,
              "containerId": "495c1ee8-9180-4304-84aa-214bf4f1d424",
              "end_container": ""
          }
      ],
      "colour_code": "rgb(58,67,154,0.6)",
      "created_at": "2024-05-27T05:41:58.600Z",
      "updated_at": "2024-05-27T05:41:58.600Z"
  }
}],
handleHighlightedTextData:jest.fn(),
applyHighlightDirectly:jest.fn(),
redoHighlight:jest.fn(),
commentData: [{
    id: "1",
    commentDesc: "erdftgyhj",
    hozPos: "339.09999084472656",
    verPos: "0",
    name: "Mary",
    createdAt: "2024-07-01T05:30:41.261Z",
  }],
  stages:getStagesResponseMock.data,
  enableLimitSnackbar:jest.fn()
};
export const lessonPreviewPagePropsMock2: any = {
  locations: ["Location 1", "Location 2"],
  currentLocation: "Current Location",
  redirect:jest.fn(),
  stageType:ACTIONS.OPEN_ENDED_QUESTION,
  pageStageLimit:2,
  nextStage:jest.fn(),
  prevStage:jest.fn(),
  pageNoStage:1,
  currentStage:{
    id: "2475",
    stageNumber: 1,
    stageType: "open_ended_question",
    title: "Text stage question",
   type:"lesson_markup_tool"
 },
 commentData: [{
  id: "1",
  commentDesc: "erdftgyhj",
  hozPos: "339.09999084472656",
  verPos: "0",
  name: "Mary",
  createdAt: "2024-07-01T05:30:41.261Z",
}],
stages:getStagesResponseMock.data
};
export const lessonPreviewPagePropsMock3: any = {
  locations: ["Location 1", "Location 2"],
  currentLocation: "Current Location",
  redirect:jest.fn(),
  stageType:ACTIONS.MCQ,
  pageStageLimit:2,
  nextStage:jest.fn(),
  prevStage:jest.fn(),
  pageNoStage:1,
  currentStage:{
    id: "2475",
    stageNumber: 1,
    stageType: "MCQ",
    title: "Text stage question",
   type:"lesson_markup_tool"
 },
 commentData: [{
  id: "1",
  commentDesc: "erdftgyhj",
  hozPos: "339.09999084472656",
  verPos: "0",
  name: "Mary",
  createdAt: "2024-07-01T05:30:41.261Z",
}],
stages:getStagesResponseMock.data
};
export const lessonPreviewPagePropsMock4: any = {
  locations: ["Location 1", "Location 2"],
  currentLocation: "Current Location",
  redirect:jest.fn(),
  stageType:"polling_question",
  pageStageLimit:2,
  nextStage:jest.fn(),
  prevStage:jest.fn(),
  pageNoStage:1,
  currentStage:{
    id: "2475",
    stageNumber: 1,
    stageType: "polling_question",
    title: "Text stage question",
   type:"lesson_markup_tool"
 },
 commentData: [{
  id: "1",
  commentDesc: "erdftgyhj",
  hozPos: "339.09999084472656",
  verPos: "0",
  name: "Mary",
  createdAt: "2024-07-01T05:30:41.261Z",
}],
stages:getStagesResponseMock.data
};
export const lessonPreviewPagePropsMock5: any = {
  locations: ["Location 1", "Location 2"],
  currentLocation: "Current Location",
  redirect:jest.fn(),
  stageType:"add_multimedia",
  pageStageLimit:2,
  nextStage:jest.fn(),
  prevStage:jest.fn(),
  pageNoStage:1,
  currentStage:{
    id: "2475",
    stageNumber: 1,
    stageType: "add_multimedia",
    title: "Text stage question",
   type:"lesson_markup_tool"
 },
 commentData: [{
  id: "1",
  commentDesc: "erdftgyhj",
  hozPos: "339.09999084472656",
  verPos: "0",
  name: "Mary",
  createdAt: "2024-07-01T05:30:41.261Z",
}],
stages:getStagesResponseMock.data
};
export const lessonPreviewPagePropsMock6: any = {
  locations: ["Location 1", "Location 2"],
  currentLocation: "Current Location",
  redirect:jest.fn(),
  stageType:ACTIONS.ADD_WORD_CLOUD,
  pageStageLimit:2,
  nextStage:jest.fn(),
  prevStage:jest.fn(),
  pageNoStage:1,
  loading:false,
  currentStage:{
    id: "2475",
    stageNumber: 1,
    stageType: "add_word_cloud",
    title: "Text stage question",
   type:"lesson_markup_tool"
 },
 commentData: [{
  id: "1",
  commentDesc: "erdftgyhj",
  hozPos: "339.09999084472656",
  verPos: "0",
  name: "Mary",
  createdAt: "2024-07-01T05:30:41.261Z",
}],
stages:getStagesResponseMock.data
};
export const lessonPreviewPagePropsMock7: any = {
  locations: ["Location 1", "Location 2"],
  currentLocation: "Current Location",
  redirect:jest.fn(),
  stageType:ACTIONS.ADD_MATCHING_Q,
  pageStageLimit:2,
  nextStage:jest.fn(),
  prevStage:jest.fn(),
  pageNoStage:1,
  currentStage:{
    id: "2475",
    stageNumber: 1,
    stageType: "matching_question",
    title: "Text stage question",
   type:"lesson_markup_tool"
 },
 commentData: [{
  id: "1",
  commentDesc: "erdftgyhj",
  hozPos: "339.09999084472656",
  verPos: "0",
  name: "Mary",
  createdAt: "2024-07-01T05:30:41.261Z",
}],
stages:getStagesResponseMock.data
};
export const lessonPreviewPagePropsMock8: any = {
  locations: ["Location 1", "Location 2"],
  currentLocation: "Current Location",
  redirect:jest.fn(),
  stageType:ACTIONS.KWL_CHART,
  pageStageLimit:2,
  nextStage:jest.fn(),
  prevStage:jest.fn(),
  pageNoStage:1,
  currentStage:{
    id: "2475",
    stageNumber: 1,
    stageType: "kwl_chart",
    title: "Text stage question",
   type:"lesson_markup_tool"
 },
 commentData: [{
  id: "1",
  commentDesc: "erdftgyhj",
  hozPos: "339.09999084472656",
  verPos: "0",
  name: "Mary",
  createdAt: "2024-07-01T05:30:41.261Z",
}],
stages:getStagesResponseMock.data
};
export const previewTextStagePagesMock: any = {
  currentStage:{
    id: "2475",
    stageNumber: 1,
    stageType: "add_text",
    title: "Text stage question",
    attributes:{
    description:["description1"],
    canvas_data: "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
   }
 }
};
export const openEndedPreviewPageMock: any = {
  currentStage:{
    title: "Open Ended stage question",
    attributes:{
    canvas_data: "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
    }
 }
};
export const mockPollPreviewPage={
  currentStage:{
     id: 1,
    title: "Title",
    stageNumber: 1,
    stageType: "MCQ",
    attributes: {
      title: "Title",
      stage_number: 1,
      lesson_stage_name: "MCQ",
      questions: [
        {
          question: {
            id: 13,
            lesson_markup_tools_id: 674,
            question: '2+2=5',
          },
        question_background_image: "imageUrl",
        options: [
          {
            id: 25,
            lesson_mcq_questions_id: 13,
            answer: 'true',
            order_no: null
          },
          {
            id: 26,
            lesson_mcq_questions_id: 13,
            answer: 'false',
            order_no: null
          }
        ]
      },
    ],
    canvas_data: "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
  },
  }
}
export const mockMcqPreviewPage={
  currentStage:{
    id: 1,
  title: "Title",
  stageNumber: 1,
  stageType: "MCQ",
  attributes: {
    title: "Title",
    stage_number: 1,
    lesson_stage_name: "MCQ",
    questions: [
      {
        question: {
          id: 13,
          lesson_markup_tools_id: 674,
          question: '2+2=5',
        },
        options: [
          {
            id: 25,
            lesson_mcq_questions_id: 13,
            answer: 'true',
            marked_as_right_answer: false,
            order_no: null
          },
          {
            id: 26,
            lesson_mcq_questions_id: 13,
            answer: 'false',
            marked_as_right_answer: true,
            order_no: null
          }
        ]
      },
    ],
    canvas_data: "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
  },
  }
}
export const mockWordCloudPreviewPage={
  currentStage:{
      id: 1,
      title: "Title",
      stageNumber: 1,
      stageType: ACTIONS.ADD_WORD_CLOUD,
      attributes: {
        title: "Title",
        stage_number: 1,
        lesson_stage_name: ACTIONS.ADD_WORD_CLOUD,
        description:[{"answer1":"A","answer2":"answer"}],
        canvas_data: "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
      },
  }
}

export const mockMultimediaPreviewPage1={
  multiMediaData:{
      id: 1,
      title: "multimedia",
      stageType: "add_multimedia",
      attributes: {
        images:[{
          id:1771,
          url:"image_url"
        }],
        videos: [
          {
              id: 373,
              url:"video_url"
          }
      ],
      videos_url: ["https://youtu.be/22bLNq6iCjU?si=SWQebBxMPwTdfRgV"],
      },
  }
}
export const mockMultimediaPreviewPage2={
  multiMediaData:{
      id: 1,
      title: "multimedia",
      stageType: "add_multimedia",
      attributes: {
        videos_url: ["https://youtu.be/22bLNq6iCjU?si=SWQebBxMPwTdfRgV"],
      },
  }
}

export const mockMatchingQuesPropsmock={
  currentStage:{
    title: "Title",
    attributes: {
      title: "Title",
      stage_number: 1,
      lesson_stage_name: ACTIONS.ADD_MATCHING_Q,
      pairs:[
        {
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
        }
      ],
        canvas_data: "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
    },
  }
}
export const mockMatchingQuesPropsmock2={
  currentStage:{
    title: "Title",
    attributes: {
      title: "Title",
      stage_number: 1,
      quiz_stage_name: ACTIONS.ADD_MATCHING_Q,
      matching_pairs:[
        {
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
        }
      ]
    },
  }
}
export const mockChartPreviewPropsmock={
  currentStage:{
    title: "Title",
    attributes: {
      lesson_stage_name: ACTIONS.KWL_CHART,
      question: "",
      description: [
        { topic: "topic1", answer: "answer1" },
        { topic: "topic2", answer: "answer2" },
      ],
      canvas_data: "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
    },
  }
}
export const mockChartPreviewPropsmock2={
  currentStage:{
    title: "Title",
    attributes: {
      lesson_stage_name: ACTIONS.KWL_CHART,
      question: "",
      description: [
        { topic: "", answer: "answer1" },
        { topic: "", answer: "answer2" },
      ],
      canvas_data: "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
    },
  }
}
export const mockVennDiagramPreviewPropsmock={
  currentStage:{
    title: "Title",
    attributes: {
      lesson_stage_name: ACTIONS.VENN_DIAGRAM,
      question: "",
      canvas_data: "{\"canvas\":\"{\\\"version\\\":\\\"5.3.0\\\",\\\"objects\\\":[{\\\"type\\\":\\\"circle\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":6,\\\"top\\\":14,\\\"width\\\":60,\\\"height\\\":60,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"radius\\\":30,\\\"startAngle\\\":0,\\\"endAngle\\\":360},{\\\"type\\\":\\\"polygon\\\",\\\"version\\\":\\\"5.3.0\\\",\\\"originX\\\":\\\"left\\\",\\\"originY\\\":\\\"top\\\",\\\"left\\\":1256,\\\"top\\\":48,\\\"width\\\":75,\\\"height\\\":67.5,\\\"fill\\\":\\\"red\\\",\\\"stroke\\\":null,\\\"strokeWidth\\\":1,\\\"strokeDashArray\\\":null,\\\"strokeLineCap\\\":\\\"butt\\\",\\\"strokeDashOffset\\\":0,\\\"strokeLineJoin\\\":\\\"miter\\\",\\\"strokeUniform\\\":false,\\\"strokeMiterLimit\\\":4,\\\"scaleX\\\":1,\\\"scaleY\\\":1,\\\"angle\\\":0,\\\"flipX\\\":false,\\\"flipY\\\":false,\\\"opacity\\\":1,\\\"shadow\\\":null,\\\"visible\\\":true,\\\"backgroundColor\\\":\\\"\\\",\\\"fillRule\\\":\\\"nonzero\\\",\\\"paintFirst\\\":\\\"fill\\\",\\\"globalCompositeOperation\\\":\\\"source-over\\\",\\\"skewX\\\":0,\\\"skewY\\\":0,\\\"points\\\":[{\\\"x\\\":37.5,\\\"y\\\":0},{\\\"x\\\":48.75,\\\"y\\\":22.5},{\\\"x\\\":75,\\\"y\\\":22.5},{\\\"x\\\":56.25,\\\"y\\\":37.5},{\\\"x\\\":63.75,\\\"y\\\":67.5},{\\\"x\\\":37.5,\\\"y\\\":52.5},{\\\"x\\\":11.25,\\\"y\\\":67.5},{\\\"x\\\":18.75,\\\"y\\\":37.5},{\\\"x\\\":0,\\\"y\\\":22.5},{\\\"x\\\":26.25,\\\"y\\\":22.5}]}]}\",\"canvasSize\":\"{\\\"height\\\":125,\\\"width\\\":1350}\"}",
    },
  }
}

export const stagePropsMock=[{
  id:1,
  title:"Title",
  stageNumber:"1",
  stageType:"add_text",
  attributes:{
    title: "Title",
    stage_number: "1",
    lesson_stage_name: "add_text",
  },
},
{
  id:2,
  title:"Title",
  stageNumber:"1A",
  stageType:"add_text",
  attributes:{
    title: "Title",
    stage_number: "1A",
    lesson_stage_name: "add_text",
  },
}]

export const getSharedListingResponseMock: any = {
  lessons: {
      data: [
          {
              id: "873",
              type: "lesson",
              attributes: {
                  lesson_name: "dcscds",
                  lesson_code: "lesson191755",
                  lesson_status: "pending",
                  status: "Incomplete",
                  live_lesson: false,
                  shared: true,
                  shared_library_name: null,
                  shared_library_type: null,
                  created_at: "2024-05-02T11:49:13.883Z",
                  updated_at: "2024-05-14T07:20:15.074Z",
                  total_stages: 5,
              }
          },
      ],
      meta: {
          current_page: 1,
          total_pages: 2,
          per_page: 10,
          total_count: 11
      }
  },
  assignments: {
      data: [
          {
              id: "236",
              type: "assignments",
              attributes: {
                  teacher_classes_id: 118,
                  assignment_name: "dfgh",
                  teacher_id: 262,
                  assignment_status: "pending",
                  status: "incomplete",
                  details: "",
                  created_at: "2024-05-10T10:01:30.474Z",
                  updated_at: "2024-05-10T12:36:41.891Z",
                  assignment_stage_name: "add_multimedia",
                  sub_stage_name: null,
                  assignment_attachment: null,
                  class_name: "My Class",
                  days_left: 0
              }
          }
      ],
      meta: {
          current_page: 1,
          total_pages: 1,
          per_page: 15,
          total_count: 1
      }
  },
  quizzes: {
      data: [
        {
          id: "237",
          type: "quizzes",
          attributes: {
              teacher_classes_id: 118,
              quiz_name: "dfgh",
              created_at: "2024-05-10T10:01:30.474Z",
          }
      }
      ],
      meta: {
          current_page: 1,
          total_pages: 1,
          per_page: 0,
          total_count: 0
      }
  }
}

export const getLessonListingResponseMock:any={
  data: [
      {
          id: "14",
          attributes: {
              lesson: {
                  data: {
                      id: "1028",
                      attributes: {
                          lesson_name: "xyz",
                          created_at: "2024-05-15T06:03:00.286Z",
                          updated_at: "2024-05-15T06:03:00.286Z",
                          total_stages: 0,
                      }
                  }
              }
          }
      }
  ],
  meta: {
      current_page: 1,
      total_page: 2,
  }
}
export const getQuizzesListingResponseMock:any={
  data: [
      {
          id: "14",
          attributes: {
            quiz: {
                  data: {
                      id: "1028",
                      attributes: {
                        quiz_name: "xyz",
                          created_at: "2024-05-15T06:03:00.286Z",
                          updated_at: "2024-05-15T06:03:00.286Z",
                          total_stage: 0,
                      }
                  }
              }
          }
      }
  ],
  meta: {
      current_page: 1,
      total_page: 2,
  }
}
export const getAssignmentListingResponseMock:any={
  data: [
      {
          id: "14",
          attributes: {
            assignment: {
                  data: {
                      id: "1028",
                      attributes: {
                        assignment_name: "xyz",
                          created_at: "2024-05-15T06:03:00.286Z",
                          updated_at: "2024-05-15T06:03:00.286Z",
                          total_stage: 0,
                      }
                  }
              }
          }
      }
  ],
  meta: {
      current_page: 1,
      total_page: 2,
  }
}

export const getQuizFolderForTeacherRoleResponseMock: any = {
  quiz_folders: {
      data: [
          {
              id: "16",
              type: "quiz_folders",
              attributes: {
                  account_id: 262,
                  folder_name: "Physics",
                  teacher_class_id: 49,
                  created_at: "2024-03-07T05:24:03.434Z",
                  updated_at: "2024-03-07T05:24:03.434Z"
              }
          }
      ]
  },
  quizzes: {
      data: [
          {
            id: "472",
            type: "quizzes",
            attributes: {
                  quiz_name: "Demo",
                  account_id: 262,
                  teacher_classes_id: 49,
                  start_time: null,
                  end_time: null,
                  start_date: "05/03/2024",
                  end_date: "09/03/2024",
                  created_at: "2024-03-05T07:14:31.703Z",
                  updated_at: "2024-03-05T07:14:31.716Z",
                  total_stage: 5,
              }
          }
      ]
  },
  meta: {
      current_page: 1,
      total_pages: 27,
      next_page: 2,
      previous_page: null,
      per_page: 2,
      total_count: 53
  }
}
export const getAssignmentFolderForTeacherRoleResponseMock: any = {
  assignment_folders: {
      data: [
          {
              id: "16",
              type: "folder",
              attributes: {
                  account_id: 262,
                  folder_name: "Physics",
                  teacher_class_id: 49,
                  created_at: "2024-03-07T05:24:03.434Z",
                  updated_at: "2024-03-07T05:24:03.434Z"
              }
          }
      ]
  },
  assignments: {
      data: [
          {
            id: "472",
            type: "assignments",
            attributes: {
              assignment_name: "Demo",
                  account_id: 262,
                  teacher_classes_id: 49,
                  start_time: null,
                  end_time: null,
                  start_date: "05/03/2024",
                  end_date: "09/03/2024",
                  created_at: "2024-03-05T07:14:31.703Z",
                  updated_at: "2024-03-05T07:14:31.716Z",
                  total_stage: 5,
              }
          }
      ]
  },
  meta: {
      current_page: 1,
      total_pages: 27,
      next_page: 2,
      previous_page: null,
      per_page: 2,
      total_count: 53
  }
}

export const lessonData3: any = {
  type: "Quizzes",
  data: [
    {
      itemType: 'folder',
      id: "16",
      name: "Physics",
      createdAt: "2024-03-07T05:24:03.434Z",
      updatedAt: "2024-03-07T05:24:03.434Z"
    },
    {
      itemType: 'quiz',
      id: "472",
      name: "Demo",
      totalStage:5,
      createdAt:"2024-03-05T07:14:31.703Z",
      updatedAt:"2024-03-05T07:14:31.716Z"
    },
  ],
};
export const lessonData4: any = {
  type: "Assignments",
  data: [
    {
      itemType: 'folder',
      id: "16",
      name: "Physics",
      createdAt: "2024-03-07T05:24:03.434Z",
      updatedAt: "2024-03-07T05:24:03.434Z"
    },
    {
      itemType: 'assignment',
      id: "472",
      name: "Demo",
      totalStage:5,
      createdAt:"2024-03-05T07:14:31.703Z",
      updatedAt:"2024-03-05T07:14:31.716Z"
    },
  ],
};

    export const deleteLessonFolderModalPropsMock3:any={
      handleCloseModal:jest.fn(),
      contextMenuData:{
        id: "1",
        type: "Quizzes",
        name: "folder 1",
        itemType:"quiz"
      },
      deleteLessonFolder:jest.fn()
    }
    export const deleteLessonFolderModalPropsMock4:any={
      handleCloseModal:jest.fn(),
      contextMenuData:{
        id: "1",
        type: "Assignments",
        name: "folder 1",
        itemType:"assignment"
      },
      deleteLessonFolder:jest.fn()
    }

    export const selectedFolderQuizListPropsMock:any={
      lessons:[
        {
          itemType: 'quiz',
          id: "16",
          name: "Physics",
          createdAt: "2024-03-07T05:24:03.434Z",
          updatedAt: "2024-03-07T05:24:03.434Z"
        },
        {
          itemType: 'quiz',
          id: "472",
          name: "Demo",
          totalStage:5,
          createdAt:"2024-03-05T07:14:31.703Z",
          updatedAt:"2024-03-05T07:14:31.716Z"
        },
      ]
    }

    export const selectedFolderAssignmentListPropsMock:any={
      lessons:[
        {
          itemType: 'assignment',
          id: "16",
          name: "Physics",
          createdAt: "2024-03-07T05:24:03.434Z",
          updatedAt: "2024-03-07T05:24:03.434Z"
        },
        {
          itemType: 'assignment',
          id: "472",
          name: "Demo",
          totalStage:5,
          createdAt:"2024-03-05T07:14:31.703Z",
          updatedAt:"2024-03-05T07:14:31.716Z"
        },
      ]
    }
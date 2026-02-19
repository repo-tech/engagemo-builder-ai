import { MY_CLASSES_VIEWS, CLASS_OPTIONS, REPORT_OPTIONS ,ACTIONS} from "../../../components/src/types";

const classListMockData = [
  { id: "1", name: "Maths" },
  { id: "2", name: "Physics" },
];
const studentListMockData = [
  {
    id: "1",
    fullName: "John Doe",
    email: "John@yopmail.com",
    password: "Testing@111",
    creationDate: "22/09/1977",
    profileStatus: "Complete",
    classes: classListMockData,
  },
  {
    id: "2",
    fullName: "John Doe 2",
    email: "John2@yopmail.com",
    password: "Testing@1112",
    creationDate: "22/09/1978",
    profileStatus: "Complete",
    classes: classListMockData,
  },
];
const studentMockData = {
  id: "1",
  fullName: "John Doe 2",
  email: "John2@yopmail.com",
  password: "Testing@1112",
  creationDate: "22/09/1978",
  birthDate: "22-09-1978",
  profileStatus: "Complete",
  classes: classListMockData,
};
const studentMockData2 = {
  id: "1",
  fullName: "John Doe 2",
  email: "John2@yopmail.com",
  password: "Testing@1112",
  creationDate: "22/09/1978",
  birthDate: "22-09-1978",
  profileStatus: "Complete",
  classes: classListMockData,
  confirmPassword:"abc"
};

const locationsMockData = [
  { renderView: "MyClasses", breadcrumbDisplayName: "MyClasses" },
];
const lessonListMockData = [
  {
    id: "1",
    lessonName: "lesson123",
    lessonCode: "lesson678",
    totalStage: 0,
  },
  {
    id: "2",
    lessonName: "lesson342",
    lessonCode: "lesson356",
    totalStage: 1,
  },
];
const quizListMockData = [
  {
    id: "1",
    quizName: "quiz123",
    quizCode: "quiz678",
    totalStage: 0,
  },
  {
    id: "2",
    quizName: "quiz342",
    quizCode: "quiz356",
    totalStage: 1,
  },
];
const assignmentListMockData = [
  {
    id: "1",
    assignmentName: "assignment123",
    assignmentStatus: "pending",
  },
  {
    id: "2",
    assignmentName: "assignment345",
    assignmentStatus: "completed",
  },
];
export const createClassModalPropsMock: any = {
  handleCloseModal: jest.fn(),
  createClass: jest.fn(),
};

export const createStudentSuccessModalPropsMock: any = {
  handleCloseModal: jest.fn(),
  isUpdateRequest: false
};

export const deleteConfirmationPropsMock: any = {
  deleteStudent: jest.fn(),
  handleCloseModal: jest.fn(),
  userData: {
    id: "1",
    name: "John"
  },
};

export const deleteProfileModalPropsMock: any = {
  handleCloseModal: jest.fn(),
  deleteStudent: jest.fn(),
  userData: {
    id: "1",
    name: "John"
  },
  isDeleteSuccess: false,
};

export const reminderConfirmationPropsMock: any = {
  sendReminder: jest.fn(),
  handleCloseModal: jest.fn(),
  userData: {
    id: "1",
    name: "John"
  },
};

export const reminderModalPropsMock: any = {
  handleCloseModal: jest.fn(),
  sendReminder: jest.fn(),
  userData: {
    id: "1",
    name: "John"
  },
  isReminderSuccess: false,
};

export const reminderSuccessModalPropsMock: any = {
  userData: {
    id: "1",
    name: "John"
  },
};


export const viewDetailsModalPropsModal: any = {
  handleCloseModal: jest.fn(),
  selectedStudent: studentMockData,
  contextMenuUserData: {
    classes: ["Maths", "Physics"]
  }
};
export const viewDetailsModalPropsModalusergroup: any = {
  handleCloseModal: jest.fn(),
  selectedStudent: studentMockData,
  Classdata: [{
    attributes:{
      class_name:"physics"
    }
  }]
};
export const studentsTablePropsMock: any = {
  reminderCleanup: jest.fn(),
  sendReminder: jest.fn(),
  deleteCleanup: jest.fn(),
  viewStudent: jest.fn(),
  showAddStudentView: jest.fn(),
  pageNo: 1,
  isReminderSuccess: false,
  isDeleteSuccess: false,
  selectedStudent: studentMockData,
  studentList: studentListMockData,
};

export const studentContextMenuPropsMock: any = {
  anchorEl: "anchor",
  openContextMenu: true,
  contextMenuUserData: {
    id: "1",
    name: "JohnDoe",
    profileStatus: "Incomplete"
  },
  openViewDetailsModal: false,
  openDeleteProfileModal: false,
  isDeleteSuccess: false,
  showPassword: false,
  openReminderModal: false,
  isReminderSuccess: false,
  handleCloseContextMenu: jest.fn(),
  showAddStudentView: jest.fn(),
  handleCloseViewDetailsModal: jest.fn(),
  handleOpenViewDetailsModal: jest.fn(),
  handleOpenDeleteProfileModal: jest.fn(),
  handleCloseDeleteProfileModal: jest.fn(),
  handleOpenReminderModal: jest.fn(),
  handleCloseReminderModal: jest.fn(),
  sendReminder: jest.fn(),
  setShowPassword: jest.fn(),
  visiblePasswords: {
    1: 'Test'
  },
  togglePasswordVisibility: jest.fn()
};

export const addEditStudentPropsMock: any = {
  showStudentListView: jest.fn(),
  createStudent: jest.fn(),
  updateStudent: jest.fn(),
  formClassList: classListMockData,
  studentDetails: studentMockData,
  setCreateUpdateStudentModal:jest.fn()
};
export const addEditStudentPropsMock2: any = {
  showStudentListView: jest.fn(),
  createStudent: jest.fn(),
  updateStudent: jest.fn(),
  formClassList: classListMockData,
  studentDetails: studentMockData2,
  setCreateUpdateStudentModal:jest.fn()
};

export const classDetailsPropsMock: any = {
  destination: 'Test Destination',
  locations: ['Location1', 'Location2'],
  redirect: jest.fn(),
  showStudentListView: jest.fn(),
  showStudentLessonListView: jest.fn(),
  showReportView: jest.fn(),
  openReportModal: false,
  closeReportModal: jest.fn(),
  openReportModalFunc: jest.fn(),
  selectedClass: '126',
  handleParamsNavigation: jest.fn()
};

export const myClassesPropsMock: any = {
  handleSearchClassName: jest.fn(),
  handlePageChangeClassList: jest.fn(),
  showClassDetailView: jest.fn(),
  createClass: jest.fn(),
  classList: classListMockData,
  pageNo: 1,
  pageLimit: 1,
  searchInputClassName: "",
};

export const studentListPropsMock: any = {
  deleteStudent: jest.fn(),
  viewStudent: jest.fn(),
  redirect: jest.fn(),
  showAddStudentView: jest.fn(),
  deleteCleanup: jest.fn(),
  reminderCleanup: jest.fn(),
  sendReminder: jest.fn(),
  classList: classListMockData,
  locations: locationsMockData,
  studentList: studentListMockData,
  destination: "Destination",
  pageNo: 1,
  pageLimit: 1,
  selectedStudent: studentMockData,
  searchInputClassName: "",
  isDeleteSuccess: false,
  isReminderSuccess: false,
};

	
export const studentContentManagementPropsMock2: any = {
  myClassesState: {
    selectedView:  MY_CLASSES_VIEWS.CLASS_DETAILS,
    classList: classListMockData,
    studentList: studentListMockData,
    searchInputClassName: "",
    searchInputLessonName: "",
    searchInputQuizName: "",
    searchInputAssignmentName: "",
    searchInputStudentLessonName: "",
    studentDetails: studentMockData,
    selectedStudent: studentMockData,
    formClassList: classListMockData,
  },

  handleSearchClassName: jest.fn(),
  handlePageChangeClassList: jest.fn(),
  showClassDetailView: jest.fn(),
  createClass: jest.fn(),
  showStudentListView: jest.fn(),
  showAddStudentView: jest.fn(),
  redirect: jest.fn(),
  createStudent: jest.fn(),
  updateStudent: jest.fn(),
  viewStudent: jest.fn(),
  deleteStudent: jest.fn(),
  deleteCleanup: jest.fn(),
  reminderCleanup: jest.fn(),
};

export const studentContentManagementPropsMock3: any = {
  myClassesState: {
    selectedView:  MY_CLASSES_VIEWS.JOIN_LIVE_SESSION,
    classList: classListMockData,
    studentList: studentListMockData,
    searchInputClassName: "",
    searchInputLessonName: "",
    searchInputQuizName: "",
    searchInputAssignmentName: "",
    searchInputStudentLessonName: "",
    studentDetails: studentMockData,
    selectedStudent: studentMockData,
    formClassList: classListMockData,
  },

  handleSearchClassName: jest.fn(),
  handlePageChangeClassList: jest.fn(),
  showClassDetailView: jest.fn(),
  createClass: jest.fn(),
  showStudentListView: jest.fn(),
  showAddStudentView: jest.fn(),
  redirect: jest.fn(),
  createStudent: jest.fn(),
  updateStudent: jest.fn(),
  viewStudent: jest.fn(),
  deleteStudent: jest.fn(),
  deleteCleanup: jest.fn(),
  reminderCleanup: jest.fn(),
};



export const teacherContentManagementPropsMock1: any = {
  myClassesState: {
    selectedView: MY_CLASSES_VIEWS.MY_CLASSES,
    classList: classListMockData,
    studentList: studentListMockData,
    searchInputClassName: "",
    searchInputLessonName: "",
    searchInputQuizName: "",
    searchInputAssignmentName: "",
    searchInputStudentLessonName: "",
    studentDetails: studentMockData,
    selectedStudent: studentMockData,
    formClassList: classListMockData,
  },

  handleSearchClassName: jest.fn(),
  handlePageChangeClassList: jest.fn(),
  showClassDetailView: jest.fn(),
  createClass: jest.fn(),
  showStudentListView: jest.fn(),
  showAddStudentView: jest.fn(),
  redirect: jest.fn(),
  createStudent: jest.fn(),
  updateStudent: jest.fn(),
  viewStudent: jest.fn(),
  deleteStudent: jest.fn(),
  deleteCleanup: jest.fn(),
  reminderCleanup: jest.fn(),
};
export const teacherContentManagementPropsMock2: any = {
  myClassesState: {
    selectedView: MY_CLASSES_VIEWS.CLASS_DETAILS,
    classList: classListMockData,
    studentList: studentListMockData,
    searchInputClassName: "",
    searchInputLessonName: "",
    searchInputQuizName: "",
    searchInputAssignmentName: "",
    searchInputStudentLessonName: "",
    studentDetails: studentMockData,
    selectedStudent: studentMockData,
    formClassList: classListMockData,
  },

  handleSearchClassName: jest.fn(),
  handlePageChangeClassList: jest.fn(),
  showClassDetailView: jest.fn(),
  createClass: jest.fn(),
  showStudentListView: jest.fn(),
  showAddStudentView: jest.fn(),
  redirect: jest.fn(),
  createStudent: jest.fn(),
  updateStudent: jest.fn(),
  viewStudent: jest.fn(),
  deleteStudent: jest.fn(),
  deleteCleanup: jest.fn(),
  reminderCleanup: jest.fn(),
  showReportView:jest.fn(),
  openReportModal:false,
  closeReportModal:jest.fn(),
  openReportModalFunc:jest.fn(),
  selectedClass:false
};
export const teacherContentManagementPropsMock3: any = {
  myClassesState: {
    selectedView: MY_CLASSES_VIEWS.STUDENT_LIST,
    classList: classListMockData,
    studentList: studentListMockData,
    searchInputClassName: "",
    searchInputLessonName: "",
    searchInputQuizName: "",
    searchInputAssignmentName: "",
    searchInputStudentLessonName: "",
    studentDetails: studentMockData,
    selectedStudent: studentMockData,
    formClassList: classListMockData,
  },

  handleSearchClassName: jest.fn(),
  handlePageChangeClassList: jest.fn(),
  showClassDetailView: jest.fn(),
  createClass: jest.fn(),
  showStudentListView: jest.fn(),
  showAddStudentView: jest.fn(),
  redirect: jest.fn(),
  createStudent: jest.fn(),
  updateStudent: jest.fn(),
  viewStudent: jest.fn(),
  deleteStudent: jest.fn(),
  deleteCleanup: jest.fn(),
  reminderCleanup: jest.fn(),
};
export const teacherContentManagementPropsMock4: any = {
  myClassesState: {
    selectedView: MY_CLASSES_VIEWS.ADD_STUDENT,
    classList: classListMockData,
    studentList: studentListMockData,
    searchInputClassName: "",
    searchInputLessonName: "",
    searchInputQuizName: "",
    searchInputAssignmentName: "",
    searchInputStudentLessonName: "",
    studentDetails: studentMockData,
    selectedStudent: studentMockData,
    formClassList: classListMockData,
  },

  handleSearchClassName: jest.fn(),
  handlePageChangeClassList: jest.fn(),
  showClassDetailView: jest.fn(),
  createClass: jest.fn(),
  showStudentListView: jest.fn(),
  showAddStudentView: jest.fn(),
  redirect: jest.fn(),
  createStudent: jest.fn(),
  updateStudent: jest.fn(),
  viewStudent: jest.fn(),
  deleteStudent: jest.fn(),
  deleteCleanup: jest.fn(),
  reminderCleanup: jest.fn(),
};
export const teacherContentManagementPropsMock5: any = {
  myClassesState: {
    selectedView: MY_CLASSES_VIEWS.ADD_STUDENT,
    classList: classListMockData,
    studentList: studentListMockData,
    searchInputClassName: "",
    searchInputLessonName: "",
    searchInputQuizName: "",
    searchInputAssignmentName: "",
    searchInputStudentLessonName: "",
    studentDetails: [],
    selectedStudent: studentMockData,
    formClassList: classListMockData,
  },

  handleSearchClassName: jest.fn(),
  handlePageChangeClassList: jest.fn(),
  showClassDetailView: jest.fn(),
  createClass: jest.fn(),
  showStudentListView: jest.fn(),
  showAddStudentView: jest.fn(),
  redirect: jest.fn(),
  createStudent: jest.fn(),
  updateStudent: jest.fn(),
  viewStudent: jest.fn(),
  deleteStudent: jest.fn(),
  deleteCleanup: jest.fn(),
  reminderCleanup: jest.fn(),
};

export const teacherContentManagementPropsMock6 = {
  myClassesState: {
    selectedView: MY_CLASSES_VIEWS.CLASS_LIBRARY,
    classList: classListMockData,
    studentList: studentListMockData,
    searchInputClassName: "",
    searchInputLessonName: "",
    searchInputQuizName: "",
    searchInputAssignmentName: "",
    searchInputStudentLessonName: "",
    studentDetails: [],
    selectedStudent: studentMockData,
    formClassList: classListMockData,

  },
  
  showLessonListView: jest.fn(),
  handleSearchClassName: jest.fn(),
  handlePageChangeClassList: jest.fn(),
  showClassDetailView: jest.fn(),
  createClass: jest.fn(),
  showStudentListView: jest.fn(),
  showAddStudentView: jest.fn(),
  redirect: jest.fn(),
  createStudent: jest.fn(),
  updateStudent: jest.fn(),
  viewStudent: jest.fn(),
  deleteStudent: jest.fn(),
  deleteCleanup: jest.fn(),
  reminderCleanup: jest.fn(),
};
export const teacherContentManagementPropsMock7 = {
  myClassesState: {
    selectedView: MY_CLASSES_VIEWS.REPORT,
    classList: classListMockData,
    studentList: studentListMockData,
    searchInputClassName: "",
    searchInputLessonName: "",
    searchInputQuizName: "",
    searchInputAssignmentName: "",
    searchInputStudentLessonName: "",
    studentDetails: [],
    selectedStudent: studentMockData,
    formClassList: classListMockData,
  },
  
  showLessonListView: jest.fn(),
  handleSearchClassName: jest.fn(),
  handlePageChangeClassList: jest.fn(),
  showClassDetailView: jest.fn(),
  createClass: jest.fn(),
  showStudentListView: jest.fn(),
  showAddStudentView: jest.fn(),
  redirect: jest.fn(),
  createStudent: jest.fn(),
  updateStudent: jest.fn(),
  viewStudent: jest.fn(),
  deleteStudent: jest.fn(),
  deleteCleanup: jest.fn(),
  reminderCleanup: jest.fn(),
  showSummaryReportListView:jest.fn()
};
export const teacherContentManagementPropsMock8 = {
  myClassesState: {
    selectedView: REPORT_OPTIONS.SUMMARTY_REPORT,
    classList: classListMockData,
    studentList: studentListMockData,
    searchInputClassName: "",
    searchInputLessonName: "",
    searchInputQuizName: "",
    searchInputAssignmentName: "",
    searchInputStudentLessonName: "",
    studentDetails: [],
    selectedStudent: studentMockData,
    formClassList: classListMockData,    
  },
  
  showLessonListView: jest.fn(),
  handleSearchClassName: jest.fn(),
  handlePageChangeClassList: jest.fn(),
  showClassDetailView: jest.fn(),
  createClass: jest.fn(),
  showStudentListView: jest.fn(),
  showAddStudentView: jest.fn(),
  redirect: jest.fn(),
  createStudent: jest.fn(),
  updateStudent: jest.fn(),
  viewStudent: jest.fn(),
  deleteStudent: jest.fn(),
  deleteCleanup: jest.fn(),
  reminderCleanup: jest.fn(),
};
export const teacherContentManagementPropsMock9 = {
  myClassesState: {
    selectedView: REPORT_OPTIONS.DETAILED_REPORT,
    classList: classListMockData,
    studentList: studentListMockData,
    searchInputClassName: "",
    searchInputLessonName: "",
    searchInputQuizName: "",
    searchInputAssignmentName: "",
    searchInputStudentLessonName: "",
    studentDetails: [],
    selectedStudent: studentMockData,
    formClassList: classListMockData,    
  },
  
  showLessonListView: jest.fn(),
  handleSearchClassName: jest.fn(),
  handlePageChangeClassList: jest.fn(),
  showClassDetailView: jest.fn(),
  createClass: jest.fn(),
  showStudentListView: jest.fn(),
  showAddStudentView: jest.fn(),
  redirect: jest.fn(),
  createStudent: jest.fn(),
  updateStudent: jest.fn(),
  viewStudent: jest.fn(),
  deleteStudent: jest.fn(),
  deleteCleanup: jest.fn(),
  reminderCleanup: jest.fn(),
};

export const teacherContentManagementPropsMock10 = {
  myClassesState: {
    selectedView: MY_CLASSES_VIEWS.ASSIGNMENTS,
    classList: classListMockData,
    studentList: studentListMockData,
    searchInputClassName: "",
    searchInputLessonName: "",
    searchInputQuizName: "",
    searchInputAssignmentName: "",
    searchInputStudentLessonName: "",
    studentDetails: [],
    selectedStudent: studentMockData,
    formClassList: classListMockData,
    assignmentList: assignmentListMockData
  },
  pageNoAssignment: 1,
  pageLimitAssignment: 1,
  handlePageAssignmentList: jest.fn(),
  handleSearchAssignmentName: jest.fn(),
  showLessonListView: jest.fn(),
  handleSearchClassName: jest.fn(),
  handlePageChangeClassList: jest.fn(),
  showClassDetailView: jest.fn(),
  createClass: jest.fn(),
  showStudentListView: jest.fn(),
  showAddStudentView: jest.fn(),
  redirect: jest.fn(),
  createStudent: jest.fn(),
  updateStudent: jest.fn(),
  viewStudent: jest.fn(),
  deleteStudent: jest.fn(),
  deleteCleanup: jest.fn(),
  reminderCleanup: jest.fn(),
};
export const teacherContentManagementPropsMock11 = {
  myClassesState: {
    selectedView: CLASS_OPTIONS.QUIZZES,
    classList: classListMockData,
    studentList: studentListMockData,
    searchInputClassName: "",
    searchInputLessonName: "",
    searchInputQuizName: "",
    searchInputAssignmentName: "",
    searchInputStudentLessonName: "",
    studentDetails: [],
    selectedStudent: studentMockData,
    formClassList: classListMockData,
    quizList: quizListMockData
  },
  pageNoQuiz: 1,
  pageLimitQuiz: 1,
  handlePageQuizList: jest.fn(),
  handleSearchQuizName: jest.fn(),
  showLessonListView: jest.fn(),
  handleSearchClassName: jest.fn(),
  handlePageChangeClassList: jest.fn(),
  showClassDetailView: jest.fn(),
  createClass: jest.fn(),
  showStudentListView: jest.fn(),
  showAddStudentView: jest.fn(),
  redirect: jest.fn(),
  createStudent: jest.fn(),
  updateStudent: jest.fn(),
  viewStudent: jest.fn(),
  deleteStudent: jest.fn(),
  deleteCleanup: jest.fn(),
  reminderCleanup: jest.fn(),
};
export const teacherContentManagementPropsMock12 = {
  myClassesState: {
    selectedView: CLASS_OPTIONS.LESSONS,
    classList: classListMockData,
    studentList: studentListMockData,
    searchInputClassName: "",
    searchInputLessonName: "",
    searchInputQuizName: "",
    searchInputAssignmentName: "",
    searchInputStudentLessonName: "",
    studentDetails: [],
    selectedStudent: studentMockData,
    formClassList: classListMockData,
    lessonList: lessonListMockData
  },
  pageNoLesson: 1,
  pageLimitLesson: 1,
  handlePageLessonList: jest.fn(),
  handleSearchLessonName: jest.fn(),
  showLessonListView: jest.fn(),
  handleSearchClassName: jest.fn(),
  handlePageChangeClassList: jest.fn(),
  showClassDetailView: jest.fn(),
  createClass: jest.fn(),
  showStudentListView: jest.fn(),
  showAddStudentView: jest.fn(),
  redirect: jest.fn(),
  createStudent: jest.fn(),
  updateStudent: jest.fn(),
  viewStudent: jest.fn(),
  deleteStudent: jest.fn(),
  deleteCleanup: jest.fn(),
  reminderCleanup: jest.fn(),
};

export const getClassListResponseMock = {
  data: [
    {
      id: "1",
      attributes: {
        class_name: "Maths",
        student_count: "20",
        attachment: "image",
      },
    },
    {
      id: "2",
      attributes: {
        class_name: "Physics",
        student_count: "20",
        attachment: "",
      },
    },
  ],
  meta: {
    total_page: 2,
  },
};
export const getStudentListByClassResponseMock = {
  data: [
    {
      id: "1",
      attributes: {
        full_name: "John",
        email: "john@yopmail.com",
        user_password: "kasjjhd",
        date_created: "23/02/1992",
        profile_status: "Complete",
        full_phone_number: "+977655389076",
        gender: "male",
        date_of_birth: "23/01/1992",
        classes: [
          {
            id: "1",
            attributes: {
              class_name: "Maths",
            },
          },
        ],
      },
    },
  ],
  meta: {
    total_page: 2,
  },
};
export const viewStudentResponseMock = {
  data: {
    id: "1",
    attributes: {
      full_name: "John",
      email: "john@yopmail.com",
      password: "kasjjhd",
      date_created: "23/02/1992",
      profile_status: "Complete",
      full_phone_number: "+977655389076",
      gender: "male",
      date_of_birth: "23/01/1992",
      classes: [{ id: "1", name: "Maths" }],
    }
  }
};
export const viewStudentMock = {
  id: '1',
  fullName: 'John',
  email: 'john@yopmail.com',
  password: 'kasjjhd',
  classes: [''],
  creationDate: '23/02/1992',
  profileStatus: 'Complete',
  phone: '+977655389076',
  gender: 'male',
  birthDate: '23/01/1992'
}
export const getStudentListByClassMock = [
  {
    id: "1",
    fullName: "John",
    email: "john@yopmail.com",
    password: "kasjjhd",
    creationDate: "23/02/1992",
    profileStatus: "Complete",
    phone: "+977655389076",
    gender: "male",
    birthDate: "23/01/1992",
    classes: [{ id: "1", name: "Maths" }],
  },
];
export const getFormClassListResponseMock = {
  data: [
    {
      id: "1",
      attributes: {
        class_name: "Maths",
      },
    },
    {
      id: "2",
      attributes: {
        class_name: "Physics",
      },
    },
  ],
};

export const getClassListMock = [
  { id: "1", image: "image", name: "Maths", studentCount: "20" },
  {
    id: "2",
    image: {
      testUri:
        "../../../packages/blocks/ContentManagement/assets/default_image.jpg",
    },
    name: "Physics",
    studentCount: "20",
  },
];
export const getFormClassListMock = [
  { id: "1", name: "Maths" },
  { id: "2", name: "Physics" },
];

export const createOrUpdateStudentInputMock = {
  fullName: "John",
  birthDate: "23/02/1997",
  gender: "Male",
  email: "john@yopmail.com",
  phone: "+917655428765",
  password: "aajsiohas",
  classId: ["1", "2"],
  profileStatus: "Complete",
};

export const createClassInputMock = {
  className: "Maths",
  classId: "1"
};

export const locationData = {
  id: "1",
  view: "MY_CLASSES",
  breadcrumbDisplayName: "MY_CLASSES",
  destination: "MY_CLASSES"
}

export const locationDataStudents = {
  id: "1",
  view: "Students",
  breadcrumbDisplayName: "Students",
  destination: "Students"
}

export const locationDataAssignments = {
  id: "1",
  view: "Assignments",
  breadcrumbDisplayName: "Assignments",
  destination: "Assignments"
}

export const classLibraryPropsMock: any = {
  showLessonListView: jest.fn(),
  redirect: jest.fn(),
  locations: locationsMockData,
  destination: "Destination",
};

export const lessonListPropsMock: any = {
  redirect: jest.fn(),
  handleSearchClassName: jest.fn(),
  lessonList: lessonListMockData,
  classList: classListMockData,
  locations: locationsMockData,
  destination: "Destination",
  searchInputClassName: "",
  searchInputLessonName: "",
  searchInputQuizName: "",
  searchInputAssignmentName: "",
  searchInputStudentLessonName: "",
  pageNo: 1,
  pageLimit: 1,
};

export const lessonTablePropsMock: any = {
  lessonList: lessonListMockData,
  handleClick: jest.fn()
};

export const getLessonListListByClassResponseMock: any = {
  data: [
    {
      id: "1",
      type: "lesson",
      attributes: {
        lesson_name: "lesson223",
        lesson_objective: "description",
        account_id: "123",
        teacher_classes_id: "12",
        start_time: "10:00",
        end_time: "12:00",
        start_date: "29/01/2024",
        end_date: "31/01/2024",
        lesson_code: "lesson958369",
        status: "Incomplete",
        add_text: {},
        created_at: "2024-01-29T11:43:14.371Z",
        updated_at: "2024-01-29T11:43:14.386Z",
        lesson_attachment: "image",
        images: ""
      }
    },
  ],
  meta: {
    total_page: "1",
  }
};

export const getLessonListByClassMock = [
  {
    id: "1",
    lessonName: "lesson123",
    lessonCode: "lesson12345",
  },
];
export const mockResponseStudentClassData ={
	"data": {
		"id": "420",
		"type": "student",
		"attributes": {
			"full_name": "anand",
			"activated": true,
			"course": "B. Tech",
			"email": "anand299@gmail.com",
			"gender": "male",
			"full_phone_number": "919876097850",
			"teacher_id": 262,
			"school_admin": 218,
			"grade_id": "A",
			"user_password": "Password@123",
			"account_type": null,
			"updated_at": "2024-01-25T11:21:05.225Z",
			"date_of_birth": "11/11/1999",
			"role": "Student",
			"classes": [
				{
					"id": "97",
					"type": "teacher_class",
					"attributes": {
						"class_name": "Mathematics",
						"class_code": null,
						"class_status": null,
						"created_at": "2024-01-29T08:43:30.511Z",
						"updated_at": "2024-01-29T08:43:30.511Z",
						"attachment": null,
						"full_name": null,
						"student_count": null,
						"teacher_id": 262
					}
				}
			],
			"profile_status": "complete",
			"date_created": "25/01/2024"
		}
	}
}
export const locationDataReport = {
  id: "1",
  view: "REPORT",
  breadcrumbDisplayName: "REPORT",
  destination: "REPORT"
}
export const locationDataSummmaryReport = {
  id: "1",
  view: "SUMMARY_REPORT",
  breadcrumbDisplayName: "SUMMARY_REPORT",
  destination: "SUMMARY_REPORT"
}
export const getLessonStagesResponseMock = {
  data: [
    {
      attributes: {
        lesson_stage_name: ACTIONS.VENN_DIAGRAM,
        title: "text",
        description: "text",
        lessons_id:"738"
      },
    },
    {
      attributes: {
        lesson_stage_name: ACTIONS.VENN_DIAGRAM,
        title: "text",
        description: "text",
        lessons_id:"738"
      },
    },
  ],
  meta: {
    lesson_name: "Lesson",
  },
};

export const getAssignmentListResponseMock = {
  assignments: {
    data: [
      {
        "id": "849",
        "type": "assignments",
        "attributes": {
          "teacher_classes_id": 323,
          "assignment_name": "VingtashAssignment",
          "status": "incomplete",
          "class_name": "Vingtash Class",
          "assignment_status": "complete"
        }
      },
      {
        "id": "849",
        "type": "assignments",
        "attributes": {
          "teacher_classes_id": 323,
          "assignment_name": "VingtashAssignment",
          "status": "incomplete",
          "class_name": "Vingtash Class",
          "assignment_status": "complete"
        }
      }
    ]
  },
  meta: {
    "current_page": 1,
		"total_page": 1,
		"next_page": null,
		"privacy_page": null,
		"per_page_count": "10"
  },
};
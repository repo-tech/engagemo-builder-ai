export const profileInfoTeacherTablePropsMock: any = {
  role: "teacher",
  profileData: [
    {
      id: "1",
      fullName: "John Snow",
      email: "john@yopmail.com",
      institution: "IIT",
      classCount: "4",
      creationDate: "22/09/2023",
    },
    {
      id: "2",
      fullName: "John Doe",
      email: "john1@yopmail.com",
      institution: "IIT BHU",
      classCount: "2",
      creationDate: "22/09/2023",
    },
  ],
  redirect: jest.fn(),
  deleteProfile: jest.fn(),
};
export const profileInfoStudentTablePropsMock: any = {
  role: "student",
  profileData: [
    {
      id: "1",
      fullName: "John Snow",
      email: "john@yopmail.com",
      phone: "1111111111",
      class: "4",
      creationDate: "22/09/2023",
    },
    {
      id: "2",
      fullName: "John Doe",
      email: "john1@yopmail.com",
      phone: "0000000000",
      class: "2",
      creationDate: "22/09/2023",
    },
  ],
  redirect: jest.fn(),
  deleteProfile: jest.fn(),
};
export const customBreadcrumPropsMock: any = {
  locations: ["People Managementc"],
  destination: "John's Classes",
  redirect: jest.fn(),
};
export const customContextMenuTeacherPropsMock: any = {
  anchorEl: null,
  openContextMenu: false,
  openDeleteProfileModal: false,
  contextMenuUserData: {
    id: "1",
    name: "John",
  },
  role: "teacher",
  handleCloseContextMenu: jest.fn(),
  handleOpenDeleteProfileModal: jest.fn(),
  handleCloseDeleteProfileModal: jest.fn(),
  redirect: jest.fn(),
  deleteProfile: jest.fn(),
};
export const customContextMenuStudentPropsMock: any = {
  anchorEl: null,
  openContextMenu: false,
  openDeleteProfileModal: false,
  contextMenuUserData: {
    id: "1",
    name: "John",
  },
  role: "student",
  handleCloseContextMenu: jest.fn(),
  handleOpenDeleteProfileModal: jest.fn(),
  handleCloseDeleteProfileModal: jest.fn(),
  redirect: jest.fn(),
  deleteProfile: jest.fn(),
};
export const deleteProfileModalPropsMock: any = {
  userData: { id: "1", name: "John Doe" },
  role: "teacher",
  handleCloseContextMenu: jest.fn(),
  deleteProfile: jest.fn(),
  handleCloseModal: jest.fn(),
  isDeleteSuccess:false,
  deleteProfileError:""
};
export const deleteProfileModalSuccessPropsMock: any = {
  userData: { id: "1", name: "John Doe" },
  role: "teacher",
  handleCloseContextMenu: jest.fn(),
  deleteProfile: jest.fn(),
  handleCloseModal: jest.fn(),
  isDeleteSuccess:true,
  deleteProfileError:""
};
export const deleteProfileModalErrorPropsMock: any = {
  userData: { id: "1", name: "John Doe" },
  role: "teacher",
  handleCloseContextMenu: jest.fn(),
  deleteProfile: jest.fn(),
  handleCloseModal: jest.fn(),
  isDeleteSuccess:false,
  deleteProfileError:"Error"
};
export const tabPanelPropsMock: any={
  index:0,
  value:0,
}
export const classListPropsMock: any = {
  classesData: {
    name: "John Doe",
    classes: [
      {
        name: "Physics",
        image: "",
      },
      {
        name: "Maths",
        image: "testImage",
      },
    ],
  },
  redirect: jest.fn(),
};
export const searchbarTeacherPropsMock: any = {
  role: "teacher",
  searchInput: "Test",
  handleSearchInput: jest.fn(),
};
export const searchbarStudentPropsMock: any = {
  role: "student",
  searchInput: "Test",
  handleSearchInput: jest.fn(),
};
export const profileInfoListPropsMock: any = {
  isLoading: false,
  pageLimit: 2,
  searchInput: "",
  role: "teacher",
  profileData: [
    {
      id: "1",
      fullName: "John Snow",
      email: "john@yopmail.com",
      phone: "1111111111",
      class: "4",
      creationDate: "22/09/2023",
    },
    {
      id: "2",
      fullName: "John Doe",
      email: "john1@yopmail.com",
      phone: "0000000000",
      class: "2",
      creationDate: "22/09/2023",
    },
  ],
  redirect: jest.fn(),
  handlePageChange: jest.fn(),
  handleSearchInput: jest.fn(),
  deleteProfile: jest.fn(),
};
export const peopleManagementPropsMock: any = {
  teachers: [
    {
      id: "1",
      fullName: "John Snow",
      email: "john@yopmail.com",
      institution: "IIT",
      classCount: "4",
      creationDate: "22/09/2023",
    },
  ],
  students: [
    {
      id: "2",
      fullName: "John Doe",
      email: "john1@yopmail.com",
      institution: "IIT BHU",
      classCount: "2",
      creationDate: "22/09/2023",
    },
  ],
  pageNo: 1,
  pageLimit: 10,
  searchInput: "Test",
  isLoading: false,
  tabSelected: 0,
  redirect: jest.fn(),
  getTableData: jest.fn(),
  handlePageChange: jest.fn(),
  handleSearchInput: jest.fn(),
  deleteProfile: jest.fn(),
  switchToTeacherView: jest.fn(),
  switchToStudentView: jest.fn(),
};
export const getTableDataTeacherResponseMock: any = {
  data: [
    {
      id: "1",
      attributes: {
        full_name: "John Snow",
        email: "john@yopmail.com",
        institution: "IIT",
        no_of_classes: "4",
        date_created: "22/09/2023",
      },
    },
  ],
  meta: {
    total_page: 2,
  },
};
export const getTableDataStudentResponseMock: any = {
  data: [
    {
      id: "2",
      attributes: {
        full_name: "John Doe",
        email: "john1@yopmail.com",
        full_phone_number: "9999999999",
        classes: [
          {
            id: "28",
            type: "teacher_class",
            attributes: {
              class_name: "Maths",
            }
          },
        ],
        date_created: "22/09/2023",
      },
    },
  ],
  meta: {
    total_page: 2,
  },
};
export const teacherStateMock: any = [
  {
    id: "1",
    fullName: "John Snow",
    email: "john@yopmail.com",
    institution: "IIT",
    classCount: "4",
    creationDate: "22/09/2023",
  },
];
export const studentStateMock: any = [
  {
    id: "2",
    fullName: "John Doe",
    email: "john1@yopmail.com",
    phone: "9999999999",
    classes: ["Maths"],
    creationDate: "22/09/2023",
  },
];
export const getTeacherClassesResponseMock: any = {
  data: [
    {
      attributes: {
        class_name: "Physics",
        attachment: "image",
      },
    },
  ],
};
export const getStudentClassesResponseMock: any = {
  data: {
    attributes: {
      classes: [
        { class_name: "Physics", attachment: "image" },
      ],
    },
  },
};
export const classesStateMock: any = {
  name: "",
  classes: [{ name: "Physics", image: "image" }],
};
export const arrayDisplayFieldPropsMock={
  data:["Maths"]
}
export const arrayDisplayFieldPropsMock2={
  data:["Maths", "Physics","Science"]
}
export const deleteCleanUpMockData={
  students:[ {
    id: "2",
    fullName: "John Doe",
    email: "john1@yopmail.com",
    phone: "9999999999",
    classes: ["Maths"],
    creationDate: "22/09/2023",
  },
  {
    id: "3",
    fullName: "John Doe",
    email: "john1@yopmail.com",
    phone: "9999999999",
    classes: ["Maths"],
    creationDate: "22/09/2023",
  },],
  teachers:[
    {
      id: "1",
      fullName: "John Snow",
      email: "john@yopmail.com",
      institution: "IIT",
      classCount: "4",
      creationDate: "22/09/2023",
    },
    {
      id: "2",
      fullName: "John Snow",
      email: "john@yopmail.com",
      institution: "IIT",
      classCount: "4",
      creationDate: "22/09/2023",
    },
  ],
  students_x:[ {
    id: "2",
    fullName: "John Doe",
    email: "john1@yopmail.com",
    phone: "9999999999",
    classes: ["Maths"],
    creationDate: "22/09/2023",
  },],
  teachers_x:[
    {
      id: "2",
      fullName: "John Snow",
      email: "john@yopmail.com",
      institution: "IIT",
      classCount: "4",
      creationDate: "22/09/2023",
    },
  ]
}
const classListMockData = [
  { id: "1", name: "Maths" },
  { id: "2", name: "Physics" },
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
export const teacherPeopleManagement2PropsMock: any = {
  selectedView:"",
  showAddStudentForm:jest.fn(),
  loading:false,
  students:[],
  pageNoStudent:1,
  pageLimitStudent:1,
  handlePageChange:jest.fn(),
  handleSearchInput:jest.fn(),
  searchInput:"",
  deleteStudentProfileApi:jest.fn(),
  isDeleteSuccess:false,
  handleCloseDeleteSuccessModal:jest.fn(),
  handleOpenDeleteSuccessModal:jest.fn(),
  handleOpenDeleteProfileModal:jest.fn(),
  handleCloseDeleteProfileModal:jest.fn(),
  openDeleteStudentModal:false,
  createStudentByTeacher:jest.fn(),
  classList:classListMockData,
  studentDetails:studentMockData,
  updateStudentByTeacher:jest.fn(),
}
export const teacherPeopleManagement2PropsMock2: any = {
  selectedView:"Add Student",
  showAddStudentForm:jest.fn(),
  loading:false,
  students:[],
  pageNoStudent:1,
  pageLimitStudent:1,
  handlePageChange:jest.fn(),
  handleSearchInput:jest.fn(),
  searchInput:"",
  deleteStudentProfileApi:jest.fn(),
  isDeleteSuccess:false,
  handleCloseDeleteSuccessModal:jest.fn(),
  handleOpenDeleteSuccessModal:jest.fn(),
  handleOpenDeleteProfileModal:jest.fn(),
  handleCloseDeleteProfileModal:jest.fn(),
  openDeleteStudentModal:false,
  createStudentByTeacher:jest.fn(),
  classList:classListMockData,
  studentDetails:studentMockData,
  updateStudentByTeacher:jest.fn(),
}
export const teacherStudentListPropsMock: any = {
  showAddStudentForm:jest.fn(),
  loading:false,
  students:[],
  pageNoStudent:1,
  pageLimitStudent:1,
  handlePageChange:jest.fn(),
  handleSearchInput:jest.fn(),
  searchInput:""
}

export const filterContextMenuPropsMock:any={
  anchorEl:null,
    open:false,
    onClose:jest.fn()
}
export const dateSortContextMenuPropsMock:any={
  anchorEl:null,
    open:false,
    onClose:jest.fn(),
    filterType:"Date",
    handleDateFilter:jest.fn(),
    handleStatusFilter:jest.fn(),
    handleCloseMainFilter:jest.fn()
}
export const teacherStudentTablePropsMock:any={
  students:[
    {
      id:1,
      fullName:"John Doe",
      email:"john123@gmail.com",
      phone:"9999999999",
      password:"Password@123",
      status:"complete",
      classes:["Maths"],
      dateCreated:"12/02/2023"
    }
  ],
  pageNo:1
}

export const teacherStudentsResponsePropsMock:any={
  data:[
    {
      id:"252",
      type:"student",
      attributes:{
        full_name:"John Doe",
        email:"john123@gmail.com",
        full_phone_number:"9999999999",
        teacher_id:223,
        school_admin:218,
        user_password:"Password@123",
        role:"Student",
        classes:[
          {
            id:"28",
            type:"teacher_class",
            attributes:{
              class_name:"Maths",
            }
          },
        ],
        profile_status:"complete",
        date_created:"12/02/2023"
      }}],
  meta:{
    current_page:1,
    total_page:1,
    }
}

export const teacherCustomListEllipsesPropsMock:any={
  anchorEl:null,
  openContextMenu:false,
  handleCloseContextMenu:jest.fn(),
  handleOpenViewDetailModal:jest.fn(),
  handleCloseViewDetailModal:jest.fn(),
  viewDetailModal:false,
  contextMenuUserData:{id: "1",name: "John Doe 2"},
  deleteStudentProfileApi:jest.fn(),
  isDeleteSuccess:false,
  handleCloseDeleteSuccess:jest.fn(),
  openDeleteStudentModal:false,
  handleOpenDeleteProfileModal:jest.fn(),
  handleCloseDeleteProfileModal:jest.fn(),
  showAddStudentForm:jest.fn(),
  togglePasswordVisibility:jest.fn()
}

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

export const addStudentPropsMock:any={
  createStudentByTeacher:jest.fn(),
    classList:classListMockData,
    studentDetails:studentMockData,
    updateStudentByTeacher:jest.fn(),
    handleCloseAddEditStudentView:jest.fn(),
    handleCloseCreateStudentSuccess:jest.fn(),
    createSuccessModal:false,
    passwordError:false,
    emailError:false,
    handleResetError:jest.fn()
}
export const addEditStudentPropsMock2: any = {
  createStudent: jest.fn(),
  updateStudent: jest.fn(),
  classList: classListMockData,
  studentDetails: studentMockData2,
  handleCloseAddEditStudentView:jest.fn(),
  handleCloseCreateStudentSuccess:jest.fn(),
  createSuccessModal:false,
  handleResetError:jest.fn()
};

export const addEditStudentPropsMock3: any = {
  createStudent: jest.fn(),
  updateStudent: jest.fn(),
  classList: classListMockData,
  studentDetails: {},
  handleCloseAddEditStudentView:jest.fn(),
  handleCloseCreateStudentSuccess:jest.fn(),
  createSuccessModal:false,
  handleResetError:jest.fn()
};
export const deleteModalPropsMock:any={
  handleCloseModal:jest.fn(),
  contextMenuData: {
    id: "1",
    name: "JohnDoe",
    profileStatus: "Incomplete"
  },
  deleteStudentProfileApi:jest.fn()
}
export const viewStudentDetailsModalPropsMock: any = {
  handleCloseModal: jest.fn(),
  contextMenuData: {
    id: "1",
    name: "John Doe 2",
    studentData:{
      email: "John2@yopmail.com",
    password: "Testing@1112",
    dateCreated: "22/09/1978",
    birthDate: "22-09-1978",
    profileStatus: "Complete",
    classes: classListMockData
    }
    ,
  }
};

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
export const createOrUpdateStudentInputMock2 = {
  fullName: "John",
  birthDate: "23/02/1997",
  gender: "Male",
  email: "john@yopmail.com",
  phone: "+917655428765",
  password: "aajsiohas",
  classId: ["1", "2"],
  profileStatus: "Complete",
  currentPassword:"aajsiohas",
  fieldPassword:"Test@123",
  confirmPassword:"Test@123"
};
export const createStudentSuccessPropsMock: any = {
  handleCloseModal: jest.fn(),
  isUpdateRequest: false,
};

export const createStudentLimitErr: any = {
  handleCloseModal: jest.fn(),
  limitExceeded: true
};
export const changesStudentSuccessPropsMock: any = {
  handleCloseModal: jest.fn(),
  isUpdateRequest: true,
};
export const dateSortContextMenuPropsMock2:any={
  anchorEl:null,
    open:false,
    onClose:jest.fn(),
    filterType:"Status",
    handleDateFilter:jest.fn(),
    handleStatusFilter:jest.fn(),
    handleCloseMainFilter:jest.fn()
}
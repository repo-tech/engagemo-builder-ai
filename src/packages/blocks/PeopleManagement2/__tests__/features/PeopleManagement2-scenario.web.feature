Feature: PeopleManagement2

    Scenario: SchoolAdminPeopleManagement component
        Given SchoolAdminPeopleManagement loading
        Then SchoolAdminPeopleManagement will load with out errors
    Scenario: PeopleManagement component
        Given PeopleManagement loading
        Then PeopleManagement will load with out errors
        Then Simulate tab change to teachers
        Then Simulate tab change to students
        Then TabPanel will load with out errors
    Scenario: ProfileInfoList component
        Given ProfileInfoList loading
        Then ProfileInfoList will load with out errors
    Scenario: ProfileInfoTable component
        Given ProfileInfoTable loading
        Then ProfileInfoTable with teachers data will load with out errors
        Then ProfileInfoTable with students data will load with out errors
    Scenario: Searchbar component
        Given Searchbar loading
        Then Searchbar with teachers data will load with out errors
        Then Searchbar with students data will load with out errors
    Scenario: DeleteProfileModal component
        Given DeleteProfileModal loading
        Then DeleteProfileModal will load with out errors
        Then DeleteProfileModal success will load with out errors
        Then DeleteProfileModal error will load with out errors
    Scenario: CustomContextMenu component
        Given CustomContextMenu loading
        Then CustomContextMenu with teachers data will load with out errors
        Then CustomContextMenu with students data will load with out errors
    Scenario: ClassList component
        Given ClassList loading
        Then ClassList will load with out errors
    Scenario: CustomBreadcrum component
        Given CustomBreadcrum loading
        Then CustomBreadcrum will load with out errors
    Scenario: ArrayDisplayField component
        Given ArrayDisplayField loading
        Then ArrayDisplayField will load with less than 2 elements
        Then ArrayDisplayField will load with more than 2 elements
    Scenario: PeopleManagement2 component
        Given PeopleManagement2 loading
        Then PeopleManagement2 will load with out errors
    Scenario: TeacherPeopleManagement component
        Given TeacherPeopleManagement loading
        Then TeacherPeopleManagement will load with out errors
    Scenario: PeopleManagement2Controller component
        Given PeopleManagement2Controller loading
        Then PeopleManagement2Controller will execute with out errors
        Then getTableData with teacher will execute without error
        Then getTableData with student will execute without error
        Then deleteProfile for teacher will execute without error
        Then deleteProfile for student will execute without error
        Then getTeacherClasses execute without error
        Then getStudentClasses execute without error
        Then redirect execute without error
        Then handlePageChange execute without error
        Then handleSearchInput execute without error
        Then switchToStudentView execute without error
        Then switchToTeacherView execute without error
        Then deleteProfile for teacher will execute with error
        Then deleteProfile for student will execute with error
        Then deleteCleanup for student will execute with error
        Then deleteCleanup for teacher will execute with error
        Then deleteCleanup for student with 1 entry will execute with error
        Then deleteCleanup for teacher with 1 entry will execute with error
        Then getTeacherStudents with student will execute without error
        Then handleTeacherStudentsPageChange will execute without error
        Then handleTeacherStudentsSearchInput will execute without error
        Then showAddStudentForm will execute without error
        Then deleteStudentProfileApi for student will execute without error
        Then getFormClassList will execute without error
        Then createStudentByTeacher will execute without error
        Then createStudentByTeacher will execute with error
        Then createStudentByTeacher will execute with error if storage limit is reached
        Then updateStudentByTeacher will execute without error
        Then updateStudentByTeacher will execute with error
        Then handleCloseDeleteSuccessModal will execute without error
        Then handleOpenDeleteProfileModal will execute without error
        Then handleCloseAddEditStudentView will execute without error
        Then handleOpenCreateStudentSuccess will execute without error
        Then handleCloseCreateStudentSuccess will execute without error
        Then handleDateFilter will execute without error
        Then handleStatusFilter will execute without error
        Then handleResetError will execute without error
        
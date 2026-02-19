Feature: teacherPeopleManagement2

    Scenario: PeopleManagement2 component
        Given PeopleManagement2 loading
        Then PeopleManagement2 will load with out errors
    Scenario: TeacherPeopleManagement component
        Given TeacherPeopleManagement loading
        Then TeacherPeopleManagement will load with out errors
    Scenario: StudentList component
        Given StudentList loading
        Then StudentList will load with out errors
        Then StudentList functions are executed with out errors
    Scenario: StudentTable component
        Given StudentTable loading
        Then StudentTable will load with out errors
        Then StudentTable functions are executed with out errors
    Scenario: AddStudent component
        Given AddStudent loading
        Then AddStudent will load with out errors
        Then AddStudent functions will execute with out errors
        Then AddEditStudent handleInputChange will execute with out errors
        Then AddEditStudent submit password change will execute with out errors
        Then AddEditStudent show password button will execute with out errors
        Then AddEditStudent show current password button will execute with out errors
        Then AddEditStudent show confirm password button will execute with out errors
        Then AddEditStudent cancel button will execute with out errors
        Then AddEditStudent handle password change
    Scenario: FilterContextMenu component
        Given FilterContextMenu loading
        Then FilterContextMenu will load with out errors
        Then FilterContextMenu functions are executed with out errors
    Scenario: DateSortList component
        Given DateSortList loading
        Then DateSortList will load with out errors
        Then DateSortList functions are executed with out errors
    Scenario: TeacherCustomListEllipses component
        Given TeacherCustomListEllipses loading
        Then TeacherCustomListEllipses will load with out errors
        Then TeacherCustomListEllipses functions are executed with out errors
    Scenario: DeleteStudentModal component
        Given DeleteStudentModal loading
        Then DeleteStudentModal will load with out errors
        Then DeleteStudentModal functions are executed with out errors
    Scenario: DeleteProfileSuccess component
        Given DeleteProfileSuccess loading
        Then DeleteProfileSuccess will load with out errors
    Scenario: ViewStudentDetailModal component
        Given ViewStudentDetailModal loading
        Then ViewStudentDetailModal will load with out errors
        Then ViewStudentDetailModal functions are executed with out errors
    Scenario: CreateStudentSuccess component
        Given CreateStudentSuccess loading
        Then CreateStudentSuccess will load with out errors
        When Data storage limit is reached
        Then It will show me the error in modal
        When The changes are updated
        Then It will show me the succesfully changed message in modal
    Scenario: AddStudent render when adding new student component
        Given AddStudent loading
        Then AddStudent will load with out errors
        Then AddStudent createStudent functions will execute with out errors
    Scenario: DateSortList component when filter applied on Profile Status
        Given DateSortList loading when filter applied on Profile Status
        Then DateSortList will load with out errors when filter applied on Profile Status
        Then DateSortList functions are executed with out errors

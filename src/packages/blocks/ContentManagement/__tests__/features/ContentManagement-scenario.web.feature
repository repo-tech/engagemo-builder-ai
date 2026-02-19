Feature: ContentManagement

    Scenario: ContentManagement component
        Given ContentManagement loading
        Then ContentManagement will load with out errors
    Scenario: TeacherContentManagement component
        Given TeacherContentManagement loading
        Then TeacherContentManagement will load with out errors
    Scenario: StudentList component
        Given StudentList loading
        Then StudentList will load with out errors
    Scenario: MyClasses component
        Given MyClasses loading
        Then MyClasses will load with out errors
    Scenario: ClassDetails component
        Given ClassDetails loading
        Then ClassDetails will load with out errors
        Then should call openReportModalFunc when Reports option is clicked
        Then should call handleClick when Reports option is not clicked
    Scenario: AddEditStudent component
        Given AddEditStudent loading
        Then AddEditStudent will load with out errors
        Then AddEditStudent functions will execute with out errors
        Then AddEditStudent submit password change will execute with out errors
        Then AddEditStudent cancel button will execute with out errors
        Then AddEditStudent show password button will execute with out errors
        Then AddEditStudent show current password button will execute with out errors
        Then AddEditStudent show confirm password button will execute with out errors
        Then AddEditStudent handleInputChange will execute with out errors
        Then AddEditStudent handle password change
    Scenario: ViewDetailsModal component
        Given ViewDetailsModal loading
        Then ViewDetailsModal will load with out errors
    Scenario: StudentsTable component
        Given StudentsTable loading
        Then StudentsTable will load with out errors
        Then StudentsTable functions are executed with out errors
    Scenario: StudentContextMenu component
        Given StudentContextMenu loading
        Then StudentContextMenu will load with out errors
        Then StudentContextMenu menu items with ref being null are clicked
        Then StudentContextMenu menu items are clicked
    Scenario: ReminderSuccess component
        Given ReminderSuccess loading
        Then ReminderSuccess will load with out errors
    Scenario: ReminderModal component
        Given ReminderModal loading
        Then ReminderModal will load with out errors
    Scenario: ReminderConfirmation component
        Given ReminderConfirmation loading
        Then ReminderConfirmation will load with out errors
    Scenario: DeleteSuccess component
        Given DeleteSuccess loading
        Then DeleteSuccess will load with out errors
    Scenario: DeleteProfileModal component
        Given DeleteProfileModal loading
        Then DeleteProfileModal will load with out errors
    Scenario: DeleteConfirmation component
        Given DeleteConfirmation loading
        Then DeleteConfirmation will load with out errors
    Scenario: CreateStudentSuccessModal component
        Given CreateStudentSuccessModal loading
        Then CreateStudentSuccessModal will load with out errors
    Scenario: CreateClassModal component
        Given CreateClassModal loading
        Then CreateClassModal will load with out errors
        Then CreateClassModal functions will load with out errors
    Scenario: ContentManagementController component
        Given ContentManagementController loading
        Then getClassList will execute without error
        Then getClassList will return no data
        Then getFormClassList will execute without error
        Then getStudentListByClass will execute without error
        Then getStudentListByClass will execute with error
        Then createStudent will execute without error
        Then createStudent will execute with error
        Then createClass will execute without error
        Then createClass will execute with error
        Then updateStudent will execute without error
        Then viewStudent will execute without error
        Then deleteStudent will execute without error
        Then sendReminder will execute without error
        Then reminderCleanup will execute without error
        Then deleteCleanup will execute without error
        Then showClassDetailView will execute without error
        Then showStudentListView with students will execute without error
        Then showStudentListView will execute without error
        Then showAddStudentView with edit config will execute without error
        Then showAddStudentView with add config will execute without error
        Then updateBreadcrumb will execute without error
        Then redirect to class details will execute without error
        Then redirect to my classes will execute without error
        Then redirect to class library will execute without error
        Then redirect to assignments will execute without error
        Then handleSearchClassName execute without error
        Then handlePageChangeClassList execute without error
        Then getStudentClasslistData will execute without error with emplty data
        Then getStudentClasslistData will execute without error
        Then getStudentClasslistData will return no data
        Then handleSearchLessonName execute without error
        Then handlePageChangeStudent execute without error
        Then componentDidMount getParam should give myclasses
        Then componentDidMount getParam should not give myclasses
        Then handleSearchStudent execute without error
        Then redirect to lesson liveStreaming
        Then redirect to report will execute without error
        Then redirect to summary report will execute without error
        Then redirect to detail report will execute without error
        Then showStudentListView with report will execute without error
        Then getAssignmentListByClass will execute without error
        Then getAssignmentListByClass will execute with error
        Then getAssignmentListByClass will execute with message
        Then handleSearchAssignmentName execute without error
        Then handlePageAssignmentList execute without error
        Then redirect to Student Library - Class - Lessons
        Then redirect to Student Library - Class - Assignments
        Then redirect to Teacher Library - Class - Assignments
    Scenario: ClassLibrary component
        Given ClassLibrary loading
        When ClassLibrary will load with out errors
        Then ClassLibrary API Call will load with out errors
        Then handlePageChangeLessonList execute without error
    Scenario: LessonList component
        Given LessonList loading
        When LessionList Made Instance
        Then LessonList will load with out errors
    Scenario: LessonTable component
        Given LessonTable loading
        Then LessonTable will load with out errors
        Then copy code will load with out errors
        Then redirectToLiveLesson will load with out errors
    Scenario: SummeryReportList component
        Given SummeryReportList loading
        Then SummeryReportList will load with out errors
    Scenario: ReportList component
        Given ReportList loading
        Then ReportList will load with out errors
    Scenario: ContentManagement Controller component
        Given ContentManagement Controller loading
        Then openReportModal function is called
        Then closeReportModal function is called
        Then showReportView will execute without error
        Then showSummaryReportListView will execute without error
    Scenario: DetailReportList component
        Given DetailReportList loading
        Then DetailReportList will load with out errors
    Scenario: User navigates to deliver lesson
        Given I am a User attempting to lession deliver
        When I have seen lesson deliver screen
        Then Check lesson fetched
        Then Check deliver lesson

    Scenario: User navigates to deliver quiz
        Given I am a User attempting to quiz deliver
        When I have seen quiz deliver screen
        Then Check lesson fetched
        Then Check deliver quiz

    Scenario: User navigates to create Class
        Given I am a User attempting to create class
        When I have seen create class screen
        Then Check class fetched
        Then Check creating class

    Scenario: User navigates to my Class
        Given I am a User attempting to my class
        When I have seen my class screen
        Then Check class fetched
        Then Check class delete

    Scenario: User as a student navigates to my Class
        Given I am a User attempting to load my class
        When I change the page number
        Then Page number will be changed
        When Student lesson list is loaded
        Then User can see data in student lesson data
        When Student lesson list is loaded with empty data message
        Then User will see no data
        When Student lesson list doesn't load and gives error
        Then User will see no data

    Scenario: User as a student see list of lesson
        Given I am a User attempting to load my class lessons
        When I click to load lessons
        Then I will see all my lessons

    Scenario: User navigates to dataTable
        Given I am a User loading dataTable
        When I click on Join Now button
        Then I will see a modal for joining

     Scenario: User navigates to StudentLessonList
        Given I am a User loading StudentLessonList
        When loading is done 
        Then I will see the content
        When Student Lesson Data is not present
        Then I will se No records found

    Scenario: Internal date selection
        Given I am user navigating to ContentManagement
        Then I will be able to see the internal date 
        
        
        
Feature: Email Address Account Log In

    Scenario: User navigates to analytics
        Given I am a User loading analytics
        When I navigate to the analytics
        Then analytics will load with out errors
        Then Analytics will display messages
        Then user can see breadcrumbs
        Then handles Breadcrumb onClick events
        Then RenderBreadCrumbs Component
        Then Header Component
        Then Analytics will display notifcation if no messages
        Then Analytics will display notifcation if API failure
        Then I can leave the screen with out errors
    Scenario: User interacts with SearchSection
        Given I am on the SearchSection    
        Then SearchSection will have search input
    Scenario: User interacts with AppHeader
        Given I am on the AppHeader
    Scenario: Analytics Controller
        Given getDashboardData function is called
        Then should send a message with the correct data
    Scenario: Analytics Controller Search Input
        Given handleSearchInput function is called
        Then debouncedSearch function is called
        Then getDashboardData function is called
    Scenario: Analytics Controller Class List
        Given getClassesList function is called
        Then getClassListData function is called
    Scenario: Analytics Controller Class Details
        Given getClassDetails function is called
    Scenario: Analytics Controller getCalender
        Given getTeacherCalendar function is called
    Scenario: AnalyticsController Component
        Given instance is created
        Then methods are getting called properly
    Scenario: User interacts with ClassList
        Given I am on the ClassList   
        Then ClassList will have class box
    Scenario: User navigates to Class list
        Given ClassList Component is loaded  
        Then Class list will load with out errors
        Then clicked on class item
    Scenario: ClassListController
        Given ClassListController is loaded
        Then API call is successful 
        Then API call is unsuccessful
        Then redirect to class details
    Scenario: TeacherListController
        Given TeacherListController is loaded
        Then API call is successful 
        Then API call is unsuccessful
    Scenario: StudentListController
        Given StudentListController is loaded
        Then API call is successful 
        Then API call is unsuccessful
    Scenario: AnalyticsController
        Given AnalyticsController is loaded
        Then API call is successful
    Scenario: User interacts with Checkbox Component
        Given checkbox component renders without crashing
        Then renders with label when label prop is provided
        Then renders Tick1 component when checked is true
        Then does not render Tick1 component when checked is false
        Then calls onChange prop when clicked
        Then renders with green variant styles when variant is green
     Scenario: User interacts with Tick Component
        Given renders without crashing
        Then renders with the correct width and height styles
    Scenario: ClassListSelected Component
        Given renders without crashing
        Then renders Modal component
        Then renders the class list items correctly
        Then toggles the report type summary correctly
    Scenario: ClassStudentsListing Component
        Given renders without crashing
        Then renders button functionality
    Scenario: SummeryReportListing component
        Given SummeryReportListing loading
        Then SummeryReportListing will load with out errors
    Scenario: ExportModal component
        Given ExportModal loading
        Then ExportModal will load with out errors
        Then btnCancel is clicked
        Then submit-btn is clicked
     Scenario: AnalyticsController SummaryReportList API Call
        Given AnalyticsController is loaded
        Then otherAPI function called
     Scenario: ClassListSelectedModal component
        Given ClassListSelectedModal loading
        Then ClassListSelectedModal will load with out errors
        When I press on close icon of date range modal 
        Then The modal will be closed
     Scenario: TeacherClassStudentsListing component
        Given TeacherClassStudentsListing loading
        Then TeacherClassStudentsListing will load with out errors
        Then btnAddGroup is clicked
        Then selectButton is clicked
     Scenario: ClassStudentsListingMain component
        Given ClassStudentsListingMain loading
        Then ClassStudentsListingMain will load with out errors
     Scenario: SummeryReportList component
        Given SummeryReportList loading
        Then SummeryReportList will load with out errors
    Scenario: SummeryReportMain component
        Given SummeryReportMain loading
        Then SummeryReportMain will load with out errors
    Scenario: Analytics Controller handleTeacherStudentsPageChange
        Given handleTeacherStudentsPageChange function is called
        Then handleTeacherStudentsPageChange function is called
    Scenario: Analytics Controller handleTeachersStudentSearchInput
        Given handleTeachersStudentSearchInput function is called
        Then handleTeachersStudentSearchInput function is called
     Scenario:Analytics Controller handleSelectAll
        Given handleSelectAll function is called
        Then handleSelectAll function is called
    Scenario: Analytics Controller handleChange
        Given Analytics Controller loaded
        Then handleChange function is called
        Then handleCloseModal function is called
        Then handleOpenModal function is called
        Then getExportReportApicall function is called
        Then handleSelection function is called
    Scenario: DownloadModal component
        Given DownloadModal loading
        Then DownloadModal will load with out errors
    Scenario: DetailReport component
     Given DetailReport loading
        Then DetailReport will load with out errors
        Then scrolls to selected student after click
        Then formatDate1 function Called
        Then GraphicCardsUI function Called
        Then McqAnswer function Called
        Then MatchingAnswer function Called
        Then StudnetSelect function Called
        Then PollingAnswer function Called
        Then WordCloudAnswer function Called
        Then OpenEndedAnswer function Called
        Then StudentSection function Called
        Then display download button
        Then display no records found message when report is empty
        Then display report-container when records found
        When Detail Report load with matching question
        Then It should be in pair answer format
        When I scroll the detail report
        Then It should update selectedStudent state based on scroll position
    
    Scenario: Student Listing
        Given Screen loaded without any error
        Then Check searching by student
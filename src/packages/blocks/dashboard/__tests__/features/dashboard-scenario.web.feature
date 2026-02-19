Feature: dashboard

                                                                                                                                                                                                                                  
    Scenario: User navigates to dashboard
        Given I am a User loading dashboard
        When I navigate to the dashboard
        Then dashboard will load with out errors
        And Dashboard will display messages
        And user can see breadcrumbs
        And handles Breadcrumb onClick events
        And Dashboard will display notifcation if no messages
        And Dashboard will display notifcation if API failure
        And I can leave the screen with out errors  
    Scenario: User interacts with DashboardBox
        Given I am on the DashboardBox
    Scenario: User interacts with SearchSection
        Given I am on the SearchSection    
        Then SearchSection will have search input
    Scenario: User navigates to assigntasks
        Given I am a User loading assigntasks
        When I navigate to the assigntasks
        Then assigntasks will load with out errors
        And I can leave the screen with out errors
    Scenario: User interacts with AppHeader
        Given I am on the AppHeader
    Scenario: Display Dashboard header and boxes
        Given the Dashboard component is rendered
        Then I should see the Teachers box
        And I should see the Students box
    Scenario: User interacts with Basic Pagination in teacher list
        Given I am on the Pagination    
    Scenario: Dashboard Controller
        Given getDashboardData function is called
        Then should send a message with the correct data
    Scenario: Dashboard Controller Tab controller
        Given handleTabClick function is called
        Then active tab should change
        Then redirectToClassDetailView should work
     Scenario: Dashboard Controller Search Input
        Given handleSearchInput function is called
        Then debouncedSearch function is called
        Then getDashboardData function is called
        When handleBreadCrumb is called
        Then getDashboardData function is called with no search query
     Scenario: Dashboard Controller Class List
        Given getClassesList function is called
        Then getClassListData function is called
     Scenario: Dashboard Controller Class Details
        Given getClassDetails function is called
     Scenario: Dashboard Controller getCalender
        Given getTeacherCalendar function is called
     Scenario: DashboardController Component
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
        Then API call handleGetTeacherDashboardDataResponse is unsuccessfull
        Then API call createLesson is successfull
        Then setSelectedOption is successfull
        Then API call createAssignment is successful
    Scenario: StudentListController
        Given StudentListController is loaded
        Then API call is successful with empty data
        Then API call is successful with data
    Scenario: User navigates to Student Class list
        Given Student ClassList Component is loaded  
        Then Student Class list will load with out errors
        Then Student clicked on class item

    Scenario: TeacherDashboard
        Given TeacherDashboard is loaded
        Then API call is successful
        Then API call is unsuccessful
        When I am fetching Quiz Create api
        Then Redirect to the Quiz page

    Scenario: TeacherDashboard data is loaded
        Given TeacherDashboard is loaded
        When Page loads for first time and API is called
        Then API data for teacherlist will received
        Then API handler for edit assignment
        Then Handle API response for edit assignment
        Then API handler for delete task
        Then Handle API response for delete task
    
    Scenario: ClassDetails component
        Given ClassDetails loading
        Then ClassDetails will load with out errors
        Then Simulate click to library btn
        Then Simulate click to students btn
        Then Simulate click to reports btn
        Then Simulate click to calendar btn

    Scenario: Dashboard Active Tab
        Given create lesson function is called
        Then active tab should change

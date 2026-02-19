Feature: calendar

    Scenario: User navigates to calendar
        Given I am a user loading calendar
        Then Teachers will load with out errors
    Scenario: User navigates to individual teacher
        Given I am a user loading teacher calendar
        Then Teacher calendar will load with out errors
    Scenario: User navigates to DeleteEvent Component
        Given I am a user loading DeleteEvent Component
        Then calls handleCancelDeleteEvent when Cancel button is clicked
        Then calls handleDeleteEvent when Delete button is clicked
    Scenario: User navigates to TeacherCalendar Component
        Given I am a user loading TeacherCalendar Component
        Then TeacherCalendar list will load with out errors
        Then Events should render properly
        Then Week header should render properly
        Then back button should work properly
   Scenario: User navigates to Events
        Given MyEvent Component is loaded  
        Then should open context menu when button is clicked
        Then should open context menu when button is clicked if overlap is true
   Scenario: User navigates to WeekView
        Given MyWeekHeader Component is loaded  
        Then should render correctly with selected week date
   Scenario: SearchSection Component
        Given SearchSection Component is loaded  
        Then SearchSection Component will load with out errors 
   Scenario: TeacherListController
        Given TeacherListController is loaded
        Then API call is successful 
        Then API call is unsuccessful
        Then redirect to teacher calendar
        Then page change is successful
   Scenario: TeacherCalendarController
        Given TeacherCalendarController is loaded
        Then GET API call is successful 
        Then GET API call is unsuccessful
        Then DELETE API call is successful 
        Then DELETE API call is unsuccessful
        Then Refactor events based on overlap
   Scenario: CustomDatePicker Component
        Given CustomDatePicker Component is loaded  
        When Teacher component render
        Then CustomDatePicker Component will load with out errors
   Scenario: MyContextMenu Component
        Given MyContextMenu Component is loaded
        Then MyContextMenu Component will load with out errors
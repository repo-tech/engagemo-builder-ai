Feature: dashboard

    Scenario: User navigates to dashboard
        Given I am a User loading dashboard
        When I navigate to the dashboard
        Then dashboard will load with out errors
        And Dashboard will display messages
        And Dashboard will display notifcation if no messages
        And Dashboard will display notifcation if API failure
        And I can leave the screen with out errors
    Scenario: User navigates to assigntasks
        Given I am a User loading assigntasks
        When I navigate to the assigntasks
        Then assigntasks will load with out errors
        And validateEditFuncLibrary function is called
        And Methods are called
        And I can leave the screen with out errors
    Scenario: EditModal Component
        Given I am a User loading component
        Then Component will load with out errors
    Scenario: DeleteConfirmationModal Component
        Given I am a User loading component
        Then Component will load with out errors
    Scenario: AssignNewTask Component
        Given Component loads successfully
        Then renderSelectBox function is called
        Then renderGroupTabContent function is called
    Scenario: API calls
        Given AssignNewTask is loaded
        Then Teacher Assign-Task List API is successful
        Then Student-Email API is successful
        And User-Group API is successful
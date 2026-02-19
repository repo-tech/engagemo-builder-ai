Feature: Task Details

    Scenario: User navigates to Task Details
        Given I am a User loading Task Details
        When I navigate to the Task Details
        Then I can get the data
        And I can go to view Assignment
        And I can go to Assign Task
        And I can leave the screen with out errors
        
    Scenario: User navigates to Task Details feedbackDetails
        Given I am a User loading Task Details
        When I navigate to the Task Details
        Then I can get the data
        And I can go to view Assignment
        And I can go to Assign Task
        And I can leave the screen with out errors

    Scenario: User navigates to Task Details for quiz
        Given I am a User loading Task Details for quiz
        When I navigate to the Task Details for quiz
        Then I can get the data
        And I can leave the screen with out errors
        
    Scenario: User navigates to Task Details feedbackDetails for quiz
        Given I am a User loading Task Details for quiz
        When I navigate to the Task Details for quiz
        Then I can get the data
        And I can leave the screen with out errors
Feature: Task List

    Scenario: User navigates to Task List
        Given I am a User loading Task List
        When I navigate to the Task List
        Then I can get the data
        And I can get the data with errors
        And I can leave the screen with out errors

    Scenario: User navigates to Task List for PendingReview
        Given I am a User loading Task List
        When I navigate to the Task List
        Then I can get the data
        And I can get the data with errors
        And I can leave the screen with out errors

    Scenario: User navigates to Task List for Quiz Pending Review
        Given I am a User loading Task List
        When I navigate to the Task List
        Then I can get the data
        And I can get the data with errors
        And I can leave the screen with out errors

    Scenario: User navigates to Task List for Quiz Feedback Sent
        Given I am a User loading Task List
        When I navigate to the Task List
        Then I can get the data
        And I can get the data with errors
        And I can leave the screen with out errors
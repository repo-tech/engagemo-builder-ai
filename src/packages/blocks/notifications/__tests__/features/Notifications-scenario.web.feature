Feature: Notifications

    Scenario: User navigates to Notifications
        Given I am a User loading Notifications
        When I navigate to the Notifications
        Then Notifications will load with out errors
        And I can delete notification
        And I can mark as read and unread notification
        And I can clear all notifications
        And I can leave the screen with out errors
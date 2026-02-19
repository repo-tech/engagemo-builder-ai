Feature: Timeclock

    Scenario: User navigates to Timeclock
        Given I am a User loading Timeclock
        When I navigate to the Timeclock
        Then Timeclock will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors
Feature: MultipageForms2

    Scenario: User navigates to MultipageForms2
        Given I am a User loading MultipageForms2
        When I navigate to the MultipageForms2
        Then MultipageForms2 will load with out errors
        And I can enter name with errors
        And I can enter email with errors
        And I can enter overall comment with errors
        And I can enter thingLike with errors
        And I can enter improvementSug with errors
        And I can select the button with errors
        And I can enter invalid email with errors
        And I can select the button with errors for invalid email
        And I can change rating with out errors
        And I can enter name with out errors
        And I can enter email with out errors
        And I can enter overall comment with out errors
        And I can enter thingLike with out errors
        And I can enter improvementSug with out errors
        And I can select the button with out errors
        And I can go to home
        And I can leave the screen with out errors
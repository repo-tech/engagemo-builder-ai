Feature: New Password

    Scenario: User navigates to Email Log In
        Given I am a User attempting to Log In with a Email
        When I navigate to the Log In Screen

        When I click on the show password
        Then I see password on after click
        When I click on the show cnfirm password
        Then I see password after click
        When I click signup and redirect to signup page
        Then I redirect to signup page
        When I check loading condition
        Then I render button on condition
        When I check signup route condition
        Then I render signup component after check condition

        And I can leave the screen with out errors
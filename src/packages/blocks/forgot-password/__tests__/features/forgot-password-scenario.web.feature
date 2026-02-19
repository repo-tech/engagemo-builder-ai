Feature: Forgot Password

    Scenario: User navigates to Email Log In
        Given I am a User attempting to Log In with a Email
        When I navigate to the Log In Screen

        When I change the email value
        Then I change value of email
        When I click signup and redirect to signup page
        Then I redirect to signup page
        When I click login and redirect to login page
        Then I redirect to login page

        And I can leave the screen with out errors
Feature: CFWordCloud

    Scenario: User navigates to CFWordCloud and inputs text
        Given I am a User loading CFWordCloud
        When I navigate to the CFWordCloud
        Then CFWordCloud will load with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors

    Scenario: User navigates to CFWordCloud and inputs a password
        Given I am a User loading CFWordCloud
        When I navigate to the CFWordCloud
        And I want to enter a password
        Then CFWordCloud will load with out errors
        And the text input field will be a password field
        And I can enter text with out errors
        And I can toggle to show the password
        And I can select the button with with out errors
        And I can leave the screen with out errors
    
    Scenario: AddWordCloud component
        Given AddWordCloud component loading
        Then AddWordCloud component will load with out errors
        Then updates enteriesCount correctly for valid input
        Then Add background image modal opens

    Scenario: AddBackgroundImage component
        Given AddBackgroundImage component loading
        Then AddBackgroundImage component will load with out errors
        
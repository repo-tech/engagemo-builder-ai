Feature: CFWordCloud

    Scenario: User can input text into CFWordCloud
        Given I am a user loading CFWordCloud
        When I navigate to the CFWordCloud
        Then CFWordCloud will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors

    Scenario: User can toggle showing and hiding non-secure and secure text
        Given I am a user loading CFWordCloud
        When I navigate to the CFWordCloud
        Then the text will be shown in plain text
        Then I press the toggle secure text button and it will be displayed securely

    Scenario: User navigates away from CFWordCloud
        Given I am a user loading CFWordCloud
        When I navigate to the CFWordCloud
        Then CFWordCloud will load with out errors
        And I can dismiss CFWordCloud

    Scenario: CFWordCloud has event listeners for screen size changes added
        Given I am a user loading CFWordCloud
        When I load CFWordCloud
        Then the dimensions function has an event listener added

    Scenario: CFWordCloud resizing events are triggered
        Given I am a user loading CFWordCloud
        When I load CFWordCloud and change screen size
        Then the window change event is fired
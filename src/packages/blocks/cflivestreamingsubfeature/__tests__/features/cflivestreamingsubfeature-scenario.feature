Feature: cflivestreamingsubfeature

    Scenario: User can input text into cflivestreamingsubfeature
        Given I am a user loading cflivestreamingsubfeature
        When I navigate to the cflivestreamingsubfeature
        Then cflivestreamingsubfeature will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors

    Scenario: User can toggle showing and hiding non-secure and secure text
        Given I am a user loading cflivestreamingsubfeature
        When I navigate to the cflivestreamingsubfeature
        Then the text will be shown in plain text
        Then I press the toggle secure text button and it will be displayed securely

    Scenario: User navigates away from cflivestreamingsubfeature
        Given I am a user loading cflivestreamingsubfeature
        When I navigate to the cflivestreamingsubfeature
        Then cflivestreamingsubfeature will load with out errors
        And I can dismiss cflivestreamingsubfeature

    Scenario: cflivestreamingsubfeature has event listeners for screen size changes added
        Given I am a user loading cflivestreamingsubfeature
        When I load cflivestreamingsubfeature
        Then the dimensions function has an event listener added

    Scenario: cflivestreamingsubfeature resizing events are triggered
        Given I am a user loading cflivestreamingsubfeature
        When I load cflivestreamingsubfeature and change screen size
        Then the window change event is fired
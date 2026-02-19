Feature: WhiteboardCollaboration

    Scenario: User navigates to WhiteboardCollaboration
        Given I am a User loading WhiteboardCollaboration
        When I navigate to the WhiteboardCollaboration
        Then WhiteboardCollaboration will load with out errors
        And I can enter text with out errors
        And The WebView will render with the correct props
        And I can leave the screen with out errors
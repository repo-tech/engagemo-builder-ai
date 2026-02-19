Feature: CfQuestionBank2

    Scenario: User navigates to CfQuestionBank2
        Given I am a User loading CfQuestionBank2
        When I navigate to the CfQuestionBank2
        Then CfQuestionBank2 will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors
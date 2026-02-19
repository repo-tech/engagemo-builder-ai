Feature: AssessmentQuizTest

    Scenario: User navigates to AssessmentQuizTest
        Given I am a User loading AssessmentQuizTest
        When I navigate to the AssessmentQuizTest
        Then AssessmentQuizTest will load with out errors
        And I can get the Quiz data
        And I can submit the question
        And I can type in the open ended input
        And I can submit the answer for open ended question
        And I can edit the answer
        And I can click on next and select the anser for mcq
        And I can submit and edit the answer for the mcq
        And I can click on next and can submit the answer for matching question
        And I can click on next and can edit the answer for matching question
        And I can view the previous quiz
        And I can go to TaskList
        And I can get quiz data
        And I can mark quiz as completed
        And I can close the modal
        And I can leave the screen with out errors

    Scenario: User navigates to AssessmentQuizTest for Complete
        Given I am a User loading AssessmentQuizTest for Complete
        When I navigate to the AssessmentQuizTest for Complete
        Then AssessmentQuizTest will load with out errors
        And I can leave the screen with out errors
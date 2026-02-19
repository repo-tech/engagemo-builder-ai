Feature: AssessmentQuizTeacher

    Scenario: User navigates to AssessmentQuizTeacher
        Given I am a User loading AssessmentQuizTeacher
        When I navigate to the AssessmentQuizTeacher
        Then AssessmentQuizTeacher will load with out errors
        And I can get the Quiz data
        And I can click on send feedback and can write the feedback
        And I can click on next and select the anser for mcq
        And I can click on send feedback and can write the feedback for mcq
        And I can click on next and can submit the answer for matching question
        And I can click on send feedback and can write the feedback for matching
        And I can get the Quiz Answers
        And I can get the Feedback
        And I can submit the Feedback
        And I can click and send the feedback
        And I can close the modal
        And I can leave the screen with out errors

Feature: AssessmentTest

    Scenario: User navigates to AssessmentTest
        Given I am a User loading AssessmentTest
        When I navigate to the AssessmentTest
        Then I can enter text with out errors
        And I can click next and I can go to open ended question
        And I can click next and I can go to add multimedia question
        And I can click next and I can go to matching question
        And I can click next and I can go to kwl chart question
        And I can click next and I can go to t chart question
        And I can click next and I can go to seed discussion question
        And I can click next and I can go to wh chart question
        And I can click next and I can go to ven diagram question
        And I can click next and I can go to add word cloud question
        And I can close modal
        And I can leave the screen with out errors
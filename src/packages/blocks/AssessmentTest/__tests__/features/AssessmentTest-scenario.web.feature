Feature: AssessmentTest

    Scenario: User navigates to AssessmentTest
        Given I am a User loading AssessmentTest
        When I navigate to the AssessmentTest
        Then AssessmentTest will load with out errors
        And I can enter all data and can click on all btns
        And I can click next and i go next quetion
        And I can mark assignment as completed
        And I can leave the screen with out errors

    Scenario: User navigates to AssessmentTests
        Given I am a User loading AssessmentTests
        When I navigate to the AssessmentTests
        Then AssessmentTests will load with out errors
        And I can enter all data and can click on all btns
        And I can leave the screen with out errors
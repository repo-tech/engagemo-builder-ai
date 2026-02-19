Feature: Students

    Scenario: User navigates to Students
        Given I am a User loading Students
        When I navigate to the Students
        Then Students will load with out errors 
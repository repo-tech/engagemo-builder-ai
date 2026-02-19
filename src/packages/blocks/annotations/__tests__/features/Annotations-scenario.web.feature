Feature: Annotations

    Scenario: User navigates to Annotations
        Given I am a User loading Annotations
        When I navigate to the Annotations
        Then Annotations will load with out errors
        And I can leave the screen with out errors
    Scenario: TeacherAnnotations component
        Given TeacherAnnotations loading
        Then TeacherAnnotations will load with out errors
        Then TeacherAnnotations function is executed with out errors
     Scenario: HighlighterList component
        Given HighlighterList loading
        Then HighlighterList will load with out errors
        Then HighlighterList function is executed with out errors
        
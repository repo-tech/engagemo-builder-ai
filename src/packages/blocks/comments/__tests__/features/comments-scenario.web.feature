Feature: comments

    Scenario: Comments component
        Given Comments loading
        When Comments will load with out errors
        Then Comments will load with out errors
        Then Comments functions are executed with out errors
        Then Comments functions are executed with error if storage limit is reached
    
     Scenario: Comments component render to show comment
        Given Comments component render to show comment loading
        When Comments renders to show comment will load with out errors
        Then Comments component render to show comment will load with out errors
        Then Edit and delete functions are executed with out errors

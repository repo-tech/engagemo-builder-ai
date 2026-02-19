Feature: StudentContentManagement

  Scenario: StudentContentManagement component
        Given StudentContentManagement loading
        Then StudentContentManagement will load with out errors
    Scenario:  StudentMyClasses component
        Given StudentMyClasses loading
        Then StudentMyClasses will load with out errors
    Scenario: StudentClassDetails component
        Given StudentClassDetails loading
        Then StudentClassDetails will load with out errors

        Scenario: StudentClassDetails one list of categories
        Given StudentClassDetails one loading
        When I click on any one card
        Then I will be able to view details one of that class

        Scenario: StudentClassDetails two list of categories
        Given StudentClassDetails two loading
        When I click on any two card
        Then I will be able to view details two of that class

        Scenario: StudentClassDetails with list of categories having Join Live Session
        Given StudentClassDetails loading
        When I click on Join Live Session card
        Then I will be able to view details of that class

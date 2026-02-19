Feature: TeacherDashboard

    Scenario: TeacherDashboard component
        Given TeacherDashboard loading
        Then TeacherDashboard will load with out errors
    Scenario: TeacherInfo component
        Given TeacherInfo loading
        Then TeacherInfo will load with out errors
    Scenario: ClassList component
        Given ClassList loading
        Then ClassList will load with out errors
    Scenario: ClassList component is loaded with classes 
        Given I naviagte to ClassList
        Then ClassList will be rendered with classes
        Then Check Click event 
    Scenario: ActionItems component
        Given ActionItems loading
        Then ActionItems will load with out errors
        Then Modal will load with out errors
    Scenario: ActionItems component load on larger screen
        Given ActionItems loading on larger screen
        When I click on create or assign 
        Then ActionItems should show option modal instead of optimal screen modal
    Scenario: CreationModal component
        Given CreationModal loading
        When Teacher enter the name
        Then Name of subject will be filled
        When Teacher enter the class
        Then Name of class will be filled
        When Teacher click on submit
        Then Quiz section will be open
        Then formInputs will work with errors
        Then formInputs will work without errors
        Then only start date is provided
        Then only end date is provided
        Then start date is greater than end date
    Scenario: OptionModal component
        Given OptionModal loading
        Then OptionModal will load with out errors
    Scenario: Dashboard component
        Given Dashboard loading
        Then Dashboard will load with out errors
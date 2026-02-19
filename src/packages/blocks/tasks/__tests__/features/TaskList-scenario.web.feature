Feature: Tasks
    
    Scenario: User navigates to TaskList
        Given I am a User loading TaskList
        When I navigate to the TaskList
        Then TaskList will load without errors
    Scenario: StudentTaskList component
        Given StudentTaskList loading
        Then StudentTaskList will load with out errors
    Scenario: AssignmentsList component
        Given AssignmentsList loading
        Then AssignmentsList will load with out errors
     Scenario: QuizzeList component
        Given QuizzeList loading
        Then QuizzeList will load with out errors
     Scenario: TaskListController component
        Given TaskListController loading
        Then getTaskList will execute without error
        Then getTaskList will return no data
        Then getQuizeLists will execute without error
        Then setName will execute without error
        Then handleInputName will execute without error
        Then handlePageChange will execute without error
        Then getTasklistApiCall will execute without error
        Then setQuizeName will execute without error
        Then handleQuizePageChange will execute without error
        Then getQuizelistApiCall will execute without error
        Then handleQuizInputName will execute without error


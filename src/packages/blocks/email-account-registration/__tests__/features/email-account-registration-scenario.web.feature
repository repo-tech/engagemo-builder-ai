Feature: Email Address Account Log In

    Scenario: User navigates to User Groups
        Given User Groups load without any errors
        And user can see breadcrumbs
        And handles Breadcrumb onClick events

    Scenario: Usergroups List Component
        Given instance is created 
        Then should render without errors  
        And should not render BasicPagination when userGroupsData is empty
        And should render BasicPagination when userGroupsData is not empty
        And onclick of show details will show classlist 
        And classList should render
        And onclick of a class will show studentList
        And studentList should render
        And should not render BasicPagination when studentList is empty
        And should render BasicPagination when studentList is not empty

    Scenario: UsergroupsListController
        Given UsergroupsListController is loaded
        Then API call is successful
        And API call is unsuccessful 
         And API call is showstudent 
          And API call is ClassListApi 
          And API call is studentlistapi 
        Then page change is successful
        Then redirect to classlist
        Then classlist API call is successful
        Then classList API call is unsuccessful
        Then redirect to studentlist
        Then studentlist API call is successful
        Then studentlist API call is unsuccessful
        Then page change is successful
        
    Scenario: ViewDetailsModal component
        Given ViewDetailsModal loading
        Then ViewDetailsModal will load with out errors
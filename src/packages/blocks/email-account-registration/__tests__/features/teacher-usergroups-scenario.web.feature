Feature: Email Address Account Log In

    Scenario: User navigates to Teacher User Groups
        Given Teacher User Groups load without any errors
        When user role is set to Teacher
        Then data APIs calls for setting the data

    Scenario: Usergroups List Component
        Given instance is created 
        Then should render without errors  
        And should not render BasicPagination when userGroupsData is empty
        And should render BasicPagination when userGroupsData is not empty
        And I click the MoreVertIcon for a row
        And the user click on view details
        And then view changes to usergroup form
        And API calls for getting usergroup details
        And update API is called successfully
        And update API is failed
        And the user click on delete
        And delete confirmation modal opens
        And delete API is called successfully
        And delete API is failed

    Scenario: Teacher UserGroups component
        Given Teacher UserGroups loading
        Then Teacher UserGroups will load with out errors
        Then It will show add userGroup button
        Then onclick of this button will change the view
        Then Appheader will show with title Create User Group
        Then add userGroup form will show
        Then there is usergroup name input field
        Then should update usergroup name in state correctly 
        Then should open student modal when Add Student button is clicked
        Then user select the student from list
        Then table shows for selected student list
        Then I click the MoreVertIcon for a row
        Then the user click on view details
        Then the user click on delete student
        
        When user clicks on create button
        Then API called for creating usergroups successfully
        Then usergroup success modal opens
        Then user clicks on cancel icon
        Then usergroup success modal closes
        Then API failed for creating usergroups

    Scenario: SelectInput Component
        Given Renders without crashing   
        Then calls onChange when select value changes

    Scenario: CommonButtons Component
        Given renders without crashing
        Then calls handleCancel when "Cancel" button is clicked
        Then calls handleAdd when "Create" button is clicked 

    Scenario: UsergroupsListController
        Given UsergroupsListController is loaded
        Then handleClick is called
        Then handleClose is called
        Then handleButtonHover is called
        Then openUserGroupForm is called
        Then handleFormSubmit is called
        Then should validate form and show errors
        Then should set userGroupError when userGroup contains whitespace characters
        Then should filter students based on input
        Then should submit form if form is valid
        Then student listing api call is successfull
        Then student listing api call is not successfull
        Then userGroup listing api call is successfull
        Then userGroup listing api call is not successfull 
        Then class listing api call is successfull
        Then class listing api call is not successfull
        Then lesson listing api call is successfull
        Then lesson listing api call is not successfull
        Then quiz listing api call is successfull
        Then quiz listing api call is not successfull
        Then userGroup details api call is successfull
        Then userGroup details api call is not successfull
        Then handleCancel is called
        Then handleSearchUserGroups is called
        Then debouncedSearchUserGroups is called
        Then handleSearchStudents is called
        Then debouncedSearchStudents is called
        Then handleSearchSelectedStudents is called
        Then filterStudents is called
        Then handleSelectedStudents is called
        Then handleSubmitStudents is called
        Then hideStudentSuccessModal is called
        Then hideUserGroupSuccessModal is called
        Then OpenStudentPopover is called
        Then CloseStudentPopover is called
        Then handleDeleteStudent is called
        
Feature: Tasks

    Scenario: User navigates to Group
        Given I am a User loading Group
        When I navigate to the Group
        Then Group will load without errors
        Then Group will have search input
        Then User can select Add group modal button without errors
        Then should switch role to Teacher when Teacher role is selected
        Then should show teacher form fields when Teacher role is selected
        Then the password field shows error on wrong password format
  
        Then the user can add full name
        Then the user can add email
        Then the user can add file
        Then I call the handleFileChange method with a file
        Then form submitted by user
        Then form submitted by user with password of incorrect format
        Then form submitted by user with password mismatch

        And the user add group name and save group data
        Then the DataTable component is rendered with data
        Then should switch role to Student when Student role is selected
        Then should show student form fields when Student role is selected

        Then the user can add full name
        Then the user can add email
        Then the user can add date of birth
        Then should not update the state when handleChange is called with an invalid date
        Then should update the state when handleChange is called with a valid date
        Then should update the state when the input field changes
        Then should have the correct input properties
        
        Then user try to add group without entering the group name
        And the user add group name and save group data
        Then the DataTable component is rendered with data
        When User can select Edit button without errors
        
        When I submit the form with editId
        Then it should call editGroup method
        When I submit the form without editId
        Then it should call handleFormSubmit method
        When the user clicks on the get groups
        Then the Groups data will load without errors
        When the user edit group name and save group data
        When the DataTable component is rendered with data
        Then the DataTable component is rendered with data
        Then I click the MoreVertIcon for a row
        Then it should set the state with row attributes
        Then Cursor hovers on viewDetails button
        Then Cursor hovers on show password button
        When the user opens delete account modal and updates the data

    Scenario: User clicks on a tab in Sidebar
        Given the user is on the Accounts page
        When the user clicks on the "Dashboard" tab
        Then the active tab should be "Dashboard"

    Scenario: Account components renders
        Given I am a User loading Group
        When the AppHeader is displayed with a title
        Then the title should be displayed correctly in the AppHeader
        Then display teacher dropdown components

    Scenario: User interacts with AppHeader
        Given I am on the AppHeader
        When I am on the AppHeader Loading
        Then should return "&role_id=1" when finalAccountFilter1 is true
        Then should return "&role_id=2&is_student=true" when finalAccountFilter2 is true
        Then should return "&role_id=" when both filters are false
        Then CheckBoxChange1
        Then CheckBoxChange2

    Scenario: AccountGroupsController Component
        Given instance is created
        Then methods are getting called properly
        Then form should be submitted
        Then role will be empty
    
    Scenario: BasicPagination Component
        Given instance is created
        When accountsData is non empty
        Then renders without crashing

    Scenario: AccountGroups Controller delete modal
        Given showHideDeleteAccountModal function is called
        Then handleClose function is called

    Scenario: AccountListController
        Given AccountListController is loaded
        Then API call is successful
        Then teacherlist API call is successful
        Then teacherlist API call is unsuccessful
        Then handleButtonHover function is called





 
        


          

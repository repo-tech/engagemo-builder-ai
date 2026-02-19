Feature: CustomisableUserProfiles

    Scenario: User navigates to CustomisableUserProfiles
        Given I am a User loading CustomisableUserProfiles
        Then CustomisableUserProfiles will load with out errors

    Scenario: User navigates to LogoutModal
        Given I am a User loading LogoutModal
        Then LogoutModal will load with out errors

    Scenario: User navigates to OptionLaout
        Given I am a User loading OptionLaout
        Then OptionLaout will load with out errors

    Scenario: User navigates to ProfileOption
        Given I am a User loading ProfileOption
        Then ProfileOption will load with out errors

    Scenario: User navigates to ProfileUpdateModal
        Given I am a User loading ProfileUpdateModal
        Then ProfileUpdateModal will load with out errors

    Scenario: CustomisableUserProfilesController
        Given CustomisableUserProfilesController is loaded
        When CustomisableUserProfilesController is initialized
        Then GET profile data api call is successful
        And UPDATE profile data api call is successful
        And redirect executes without error
        And handleLogOut executes without error
        And doLogout executes without error
        #And getProfileData executes without error
        #And updateProfileData executes without error
        And handleCloseLogoutModal executes without error
        And setInputValue executes without error
        And setEnableField executes without error
        And hideModal executes without error
        And handleClickShowPassword executes without error
        And handleClickShowNewPassword executes without error
        And handleClickShowConfirmPassword executes without error
        And handleCancel executes without error
        And hideErrorModal executes without error

    Scenario: User navigates to MyProfile
        Given I am a User loading MyProfile
        Then MyProfile will load with out errors
        And I click on select image circle layout
        And I am typing in input fields
        And I am click on show password
        And I enter invalid input
        And I enter invalid image
        And I enter invalid image with wrong size
        And I click on cancel on edit home page
        
    Scenario: User navigates to ChangePassword
        Given I am a User loading ChangePassword
        Then User can submit the form
        Then button click behaviour

    Scenario: User navigates to CommonButtons
        Given I am a User loading CommonButtons
        Then renders the "Cancel" and "Done" buttons     

    Scenario: User navigates to ConfirmPasswordMessages
        Given I am a User loading ConfirmPasswordMessages 
        Then displays success message when passwords match   
        Then displays an empty div when passwords do not match
        Then displays the error message when passwords do not match

      Scenario: User navigates to PasswordInput
        Given I am a User loading PasswordInput     
        Then renders password input with placeholder styling when value is empty
        Then renders success styling when isSuccess is true
        Then renders error styling when error is true

    Scenario: User navigates to Gender Select Option
        Given I am a User loading Edit profile
        Then  Gender Select Option will load with out errors
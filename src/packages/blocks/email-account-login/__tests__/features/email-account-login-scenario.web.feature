Feature: Email Address Account Log In

    Scenario: User navigates to Email Log In
        Given I am a User attempting to Log In with a Email
        When I navigate to the Log In Screen
        Then I can toggle the Password Show/Hide with out errors
        And I can toggle the Remember Me with out errors
        And I can select Log In with Soical Media Account
        And I can select the Log In button with out errors
        And I can select the Forgot Password button with out errors
        And I can enter a email address with out errors
        And I can enter a password with out errors
        And I can leave the screen with out errors

    Scenario: Empty Email Address
        Given I am a User attempting to Log In with a Email Address
        When I Log In with an empty Email Address
        Then Log In Should Fail

    Scenario: Email Address and Empty Password
        Given I am a User attempting to Log In with a Email Address
        When I Log In with a Email Address and empty Password
        Then Log In Should Fail

    Scenario: Password and Empty Email Address  
        Given I am a User attempting to Log In with a Email Address
        When I Log In with a Password and empty Email Address
        Then Log In Should Fail
    
    Scenario: Email Address and Password
        Given I am a Registed User attempting to Log In with a Email Address
        When I Log In with Email Address and Password
        Then Log In Should Succeed
        And RestAPI will return token
        Then getAccessData API will load without errors
        Then RestAPI will return token when login through share link
        Then getAccessData API to access quiz will load without errors
        Then RestAPI will return token when login through assignment share link
        Then getAccessData API to access Assignment will load without errors

    Scenario: Remember Me - Email Address Account Log In 
        Given I am a Registed User who has already Logged In and selected Remember Me
        When I navigate to Email Address Account Log In
        Then The Country Code, Email Address and Password will be restored
        Then remember me is cliked

    Scenario: Login with Google
        Given I am on login page
        When I click on login with google 

    Scenario: Signup Link
        Given I am on login page
        When I click on signup link
        Then Select role modal opens

    Scenario: Signup page
        When I am on signup page
        Then there is name input field
        Then should update name in state correctly when setName is called
        Then should handle Input onChange correctly
        Then should update input style based on nameError state
        Then should render error label when nameError is true
        Then should render error label with correct style
        Then should render error label with correct text
     
        Then there is email input field
        Then should update email in state correctly when setEmail is called
        Then should handle Input onChange correctly
        Then should update input style based on emailError state
        Then should render error label when emailError is true
        Then should render error label with correct style
        Then should render error label with correct text

        Then there is role input field
        Then should render Input with correct props and values

        Then there is password input field
        Then should update password in state correctly when setPassword is called
        Then should toggle enablePasswordField in state correctly when handleClickShowPassword is called
        Then should render Input with correct props and values
        Then should render error label when passwordError is true
        Then should render error label with correct style and text
        Then should call setPassword on Input onChange

    Scenario: SignUpController
        Given SignUpController is loaded
        Then select role modal opens
        Then selected role submitted
        Then signup form is submitted
        Then should update state and show error for empty name field
        Then should update state and show error for empty email field
        Then should update state and show error for empty password field
        Then should update state and show error for invalid password
        Then should update state and show error for when password and confirmpassword do not match
        Then signup API call is successful
        Then signup API call is unsuccessful

    Scenario: GoogleLoginController
        Given GoogleLoginController is loaded  
        When loadAuth2 is called
        Then doGoogleLogin is called
        Then checkAccountExistence is called
        Then check account API call is successful
        Then check account API call is successful and have token in response
        Then it will store role in local storage
        Then check account API call is unsuccessful
        Then check account API call is successful, but no accounts found
        Then select role modal opens
        Then selected role submitted
        Then loginWithGoogle is called
        Then google login API call is successful
        Then google login API call is unsuccessful


       

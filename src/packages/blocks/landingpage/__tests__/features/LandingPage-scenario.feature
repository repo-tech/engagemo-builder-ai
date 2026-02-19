Feature: LandingPage

    Scenario: User navigates to LandingPage
        Given I am a User loading LandingPage
        When I navigate to the LandingPage
        Then LandingPage will load with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors
    Scenario: User navigates to HomePage
        Given I am a User loading HomePage
        When Instance is created
        Then HomePage will load with out errors
    Scenario: User next banner button
        Given I am a User clicking on next banner button
        When I click on next banner
        Then Banner page count will increment
    Scenario: User prev banner button
        Given I am a User clicking on prev banner button
        When I click on prev banner
        Then Banner page count will decrease
    Scenario: Availibity section is being loaded
        Given Availability section is being mounted
        When Instance is created
        Then Availibity section loads without error
    Scenario: Banner section is being loaded
        Given Banner section is being mounted
        Then next btn works fine
        Then prev btn works fine
    Scenario: Footer section is being loaded
        Given Footer section is being mounted
        When social links is created
        Then social link count should be correct
    Scenario: Content section is being loaded
        Given Content section is being mounted
        When image is find
        Then renders images correctly
    Scenario: LandingPageController Component
        Given wrapper is created
        When Instance is created
        Then should update state based on successful API response for landing page call
        Then gets no landing page api response 
        Then should correctly update state when refactorApiResponse is called 
        

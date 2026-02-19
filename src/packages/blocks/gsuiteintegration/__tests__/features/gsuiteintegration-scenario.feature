Feature: gsuiteintegration

    Scenario: User navigates to gsuiteintegration
        Given I am a User loading gsuiteintegration
        When I click on google signin
        Then I am signed in using google account
       
        
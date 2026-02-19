Feature: gsuiteintegration

    Scenario:User navigates to gsuiteintegration
        Given I am a User loading gsuiteintegration
        When I navigate to the gsuiteintegration
        Then I click on google signin
        Then I changes the upload file and return err
        Then I changes the upload file
        Then I click to upload new document


     Scenario:I see modal when press delete
        Given I am a User loading gsuiteintegration
        When I press delete button from file list
        Then I will see the modal

    Scenario: Files should be listed when user is signed in
        Given I am a User loading google drive files
        When I am logged in
        Then I should be able to see all the files



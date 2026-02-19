Feature: DownloadPermissions

    Scenario: User navigates to DownloadPermissions
        Given I am a User loading DownloadPermissions
        When I navigate to the DownloadPermissions
        Then DownloadPermissions will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors
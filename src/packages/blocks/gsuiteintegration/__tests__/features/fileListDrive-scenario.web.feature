Feature: gsuiteintegration

    Scenario: User loads fileListDrive component
        Given I am a User loading fileListDrive with imported files data
        Then I will see all the files details

     Scenario: User loads fileListDrive component from Student library
        Given I am a User loading fileListDrive from student library
        Then I will see downloaded on instead of created on
       
        
       
        
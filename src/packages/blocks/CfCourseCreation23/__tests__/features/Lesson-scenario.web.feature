Feature: LessonScreen

Scenario: Lesson will show the preview screen disable
        Given Lesson loading      


Scenario: Lesson will show the preview screen for multimedia
       Given Lesson loading
        When Lesson will click on zoomin button  
        Then Lesson will zomm in the screen


Scenario: Lesson will show the preview screen for openEnded
       Given Lesson loading
        When Lesson will click on zoomout button  
        Then Lesson will zomm the screen

Scenario: Lesson will show the preview screen for mcq
       Given Lesson loading
       When Lesson will click on zoomout button  
        Then Lesson will zomm the screen

Scenario: Lesson will show the preview screen for polling
         Given Lesson loading

Scenario: Lesson will show the preview screen for match
          Given Lesson loading

Scenario: Lesson will show the preview screen for word
         Given Lesson loading

Scenario: Lesson will show the preview screen for chart
          Given Lesson loading

Scenario: Lesson will show the preview screen for diagram
          Given Lesson loading
Feature: Teacher

    Scenario: User navigates to teacher
        Given I am a User loading teacher
        When I navigate to the teacher
        Then teacher will load with out errors
        Then cover teacher web file all functions
        Then should correctly identify and separate multi-day events 
        Then should categorize events based on overlap
        Then Create Event All PopUp Func Call
        Then GetClassesData API Call
        Then GetFolderData API Call
        Then Teacher Function cover all
        Then createEvent API Call
        Then Quiz all function check and API call
        Then Edit event all modals function cover
        Then Edit event success modal cover
        Then should handle a successful API response correctly
        Then should handle "Events Not found" message correctly
        Then should not update state if apiRequestCallId does not match
        Then should call parseApiErrorResponse when there is an error in the response
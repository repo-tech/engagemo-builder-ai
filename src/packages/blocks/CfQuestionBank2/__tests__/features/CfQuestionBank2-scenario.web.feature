Feature: CfQuestionBank2

    Scenario: CfQuestionBank2 component
        Given CfQuestionBank2 loading
        Then CfQuestionBank2 will load with out errors
     Scenario: CfQuestionBank2 component with countdownTimer
        Given CfQuestionBank2 loading
        Then CfQuestionBank2 will load with out errors
    Scenario: Checking for the feature shuffling is working  
        Given I am user loading AddMatchingQ
        When Shuffling is pressed
        Then Pairs should be shuffled
    Scenario: AddMatchingQ component
        Given AddMatchingQ loading
        When AddMatchingQ will load with out errors
        Then AddMatchingQ will load with out errors
        Then handleShuffleOption will load with out errors
        Then handleAddOption will load with out errors
        When Teacher click on handlemuisc button
        Then Teacher will added music in api
        When Teacher click on mouseEnter button
        Then Teacher will added switch in api
        When Teacher click on mouseLeave button
        Then Teacher will added leave in api
        When Teacher click on mouseEnter button
        Then Teacher will added switch in api
        When Teacher click on mouseLeave button
        Then Teacher will added leave in api
        When Teacher click on mouseEnter button
        Then Teacher will added switch in api
        When Teacher click on mouseLeave button
        Then Teacher will added leave in api
        When Teacher click on anchor button
        Then Teacher will close the anchor modal
        When Teacher click on anchor button
        Then Teacher will close the anchor modal
        When Teacher click on anchor button
        Then Teacher will close the anchor modal
        When Teacher click on anchor button
        Then Teacher will close the anchor modal
        When Teacher click on scroll modal button
        Then Teacher will open the scroll timer modal
        When Teacher click on scroll modal button
        Then Teacher will open the scroll timer modal
        When Teacher click on anchor button
        Then Teacher will close the anchor modal
        When Teacher click on anchor button
        Then Teacher will close the anchor modal
        When Teacher click on anchor button
        Then Teacher will close the anchor modal
        When Teacher click on anchor button
        Then Teacher will close the anchor modal
        When Teacher click on anchor button
        Then Teacher will close the anchor modal
        When Teacher click on anchor button
        Then Teacher will close the anchor modal
        When Teacher click on modal button
        Then Teacher will open the timer modal
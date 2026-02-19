Feature: cflivestreamingsubfeature

    Scenario: Cflivestreamingsubfeature component
        Given Cflivestreamingsubfeature loading
        Then Cflivestreamingsubfeature will load with out errors

    Scenario: StudentLiveStreaming component
        Given StudentLiveStreaming loading
        Then StudentLiveStreaming will load with out errors

    Scenario: StudentChatHeader component
        Given StudentChatHeader loading
        Then StudentChatHeader will load with out errors

    Scenario: StudentComments component
        Given StudentComments loading
        Then StudentComments will load with out errors

    Scenario: StudentLiveScreen component
        Given StudentLiveScreen loading
        Then StudentLiveScreen will load with out errors
        Then StudentLiveScreen KWL_CHART will load with out errors
        Then StudentLiveScreen T_CHART will load with out errors
        Then StudentLiveScreen WH_CHART will load with out errors
        Then StudentLiveScreen SEED_DISCUSSION will load with out errors
        Then StudentLiveScreen VENN_DIAGRAM will load with out errors

    Scenario: StudentChartLive component
        Given StudentChartLive loading
        Then StudentChartLive will load with out errors

    Scenario: CflivestreamingsubfeatureController component
        Given CflivestreamingsubfeatureController loading
        Then initializeFirebase will load with out errors
        Then componentDidMount will load with out errors
        Then addChartSubmitData will load with out errors

    Scenario: User navigates to Student LiveStreaming
        Given I am a Student joining live lesson
        When I have seen lesson stream screen
        Then Screen will load with out errors
    
    Scenario: User navigates to Student LiveStreaming in substage MCQ
        Given I am a Student joining live lesson
        When I have seen lesson stream screen
        Then Screen will load with out errors
        Then Check Comments load without error
        Then Check leave lesson

    Scenario: Student submits answer to question
        Given I am a Student joining live lesson
        When I have seen lesson stream screen
        Then Screen will load with out errors
        Then User submits answer and sees result

    Scenario: Student submits answer to Matching Question
        Given I am a Student joining live lesson
        When I have seen lesson stream screen
        Then Screen will load with out errors
    
    Scenario: Student submits answer to Polling Question
        Given I am a Student joining live lesson
        When I have seen lesson stream screen
        Then Screen will load with out errors
        Then Check results for question

    Scenario: Student submits answer to WordCloud Question
        Given I am a Student joining live lesson
        When I have seen lesson stream screen
        Then Screen will load with out errors
        Then student answer
        Then Get wordcloud answer

    Scenario: StudentMatchingLive component
        Given StudentMatchingLive loading
        Then StudentMatchingLive will load with out errors
        When I drag an option
        Then I will get the pairs aligned according to dragged item

    Scenario: StudentWordCloud component
        Given StudentWordCloud loading
        Then StudentWordCloud will load with out errors

    Scenario: Student joins lesson with MCQ
        Given I am a Student joining live lesson
        When I have seen lesson stream screen
        Then Screen will show result and student cannot submit

 Scenario: Student joins lesson with matching question
        Given I am a Student joining live lesson
        When I have seen lesson stream screen
        Then Screen will show result and student cannot submit

 Scenario: Student joins lesson with polling question
        Given I am a Student joining live lesson
        When I have seen lesson stream screen
        Then Screen will show result and student cannot submit

 Scenario: Student joins lesson with open ended question
        Given I am a Student joining live lesson
        When I have seen lesson stream screen
        Then Screen will show result and student cannot submit

 Scenario: Student joins lesson with kwl chart
        Given I am a Student joining live lesson
        When I have seen lesson stream screen
        Then Screen will show result and student cannot submit

 Scenario: Student joins lesson with audio lesson
        Given I am a Student joining live lesson
        When I have seen lesson stream screen
        Then Screen will show audio being played

 Scenario: Student joins Quiz with MCQ
        Given I am a Student joining quiz
        When I have seen quiz stream screen
        Then Student can submit answer to Quiz

 Scenario: Student joins Quiz with Polling
        Given I am a Student joining quiz
        When I have seen quiz stream screen
        Then Student can submit answer to Quiz
        And Show result to Student

 Scenario: Student joins Quiz with OpenEnded
        Given I am a Student joining quiz
        When I have seen quiz stream screen
        Then Student can submit answer to Quiz

 Scenario: Student joins Quiz with Matching
        Given I am a Student joining quiz
        When I have seen quiz stream screen
        Then Student can submit answer to Quiz

 Scenario: Student joins Lesson with substage
        Given I am a Student joining live lesson
        When I have seen lesson stream screen
        Then Student can navigate between substages

 Scenario: Student joins Lesson with substage for results
        Given I am a Student joining live lesson
        When I have seen lesson stream screen
        Then Student moved to stage where results are shown

 Scenario: Guest joins Lesson
        Given I am a Guest joining live lesson
        When I have seen lesson stream screen

 Scenario: Guest URL access without joining
        Given I am a Guest joining live lesson
        When I am redireted to login screen



    



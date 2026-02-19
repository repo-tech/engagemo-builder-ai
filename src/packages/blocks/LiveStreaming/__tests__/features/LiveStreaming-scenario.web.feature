Feature: LiveStreaming

    Scenario: LiveStreaming component
        Given LiveStreaming loading
        Then LiveStreaming will load with out errors
    Scenario: TeacherLiveStreaming component
        Given TeacherLiveStreaming loading
        Then TeacherLiveStreaming will load with out errors
    Scenario: LiveSectionHeader component
        Given LiveSectionHeader loading
        Then LiveSectionHeader will load with out errors
    Scenario: LiveSectionFooter component
        Given LiveSectionFooter loading
        Then LiveSectionFooter will load with out errors
        Then copy code will loaded
    Scenario: ChatSectionHeader component
        Given ChatSectionHeader loading
        Then ChatSectionHeader will load with out errors
    Scenario: Participants component
        Given Participants loading
        Then Participants will load with out errors
    Scenario: Comments component
        Given Comments loading
        Then Comments will load with out errors
  Scenario: LiveScreen component
        Given LiveScreen loading
        Then Add Text will load with out errors
        Then MultiMediaLive will load with out errors
    
  Scenario: AddTextLive component
        Given AddTextLive loading
        Then AddTextLive will load with out errors
  Scenario: InitQuestion component
        Given InitQuestion loading
        Then InitQuestion will load with out errors
  Scenario: Question component
        Given Question loading
        Then InitQuestion will load with out errors
        Then ChartQuestion will load with out errors
        Then VennQuestion will load with out errors
        Then WordCloudQuestion will load with out errors
        Then McqQuestion will load with out errors
        Then OpenEndedQuestion will load with out errors
        Then MatchingQuestion will load with out errors
  Scenario: ChartQuestion component
        Given ChartQuestion loading
        Then ChartQuestion will load with out errors
        Then WHChart will load with out errors
  Scenario: VennQuestion component
        Given VennQuestion loading
        Then VennQuestion will load with out errors
  Scenario: LiveStreamingController component
        Given LiveStreamingController loading
        Then getLessonStages will load with out errors
        Then componentDidMount will load with out errors
        Then nextStage will load with out errors
        Then prevStage will load with out errors
        Then loadCurrentStage will load with out errors
        Then setShowQuestion will load with out errors
        Then loadLessonToFirestore will load with out errors
        Then updateCurrentStageShowQuestion will load with out errors
  Scenario: MultiMediaLive component
        Given MultiMediaLive loading
        Then MultiMediaLive will load with out errors
  Scenario: Render MultiMediaLive component when there is a YouTube video ID available
        Given there is a YouTube video ID available
        Then MultiMediaLive component should be rendered
   Scenario: Render video element when there is a video URL available
        Given there is a video URL available
        Then video element should be rendered
  Scenario: Render image element when there is an image URL available
        Given there is an image URL available
        Then image element should be rendered
  Scenario: WordCloudQuestion component
        Given WordCloudQuestion loading
        Then WordCloudQuestion will load with out errors
  Scenario: McqQuestion component
        Given McqQuestion loading
        Then McqQuestion will load with out errors
  Scenario: StageWithQuestionLive component
        Given StageWithQuestionLive loading
        Then StageWithQuestionLive will load with out errors
        Then WordCloudLive will load with out errors
        Then NonSupported will load with out errors
        Then MCQLive will load with out errors
        Then KWL will load with out errors
        Then T will load with out errors
        Then WH will load with out errors
        Then SEED will load with out errors
        Then VENN will load with out errors
        Then OpenEnded will load with out errors
        Then Matching will load with out errors
  Scenario: OpenEndedQuestion component
        Given OpenEndedQuestion loading
        Then OpenEndedQuestion will load with out errors
  Scenario: MatchingQuestion component
        Given MatchingQuestion loading
        Then MatchingQuestion will load with out errors
  Scenario: User navigates to End lesson
        Given I am a User attempting to lession end
        When I have seen lesson end screen
        Then Check lesson fetched
        Then Check substage display
        Then Check end lesson
                
        When Teacher click the show name button
        Then Open the show name modal

        When Show student name Api is run for matching question
        Then Teacher see the student name for matching question

        When Teacher click the show name button for matching question
        Then Open the show name modal of matching question

        When Show student name Api is run for MCQ question
        Then Teacher see the student name for MCQ question

        When Teacher click the show result button
        Then Teacher see the student result

        When Teacher click the show result button for MCQ question
        Then Teacher see the student result for MCQ question

        When Show student name Api is run for MCQ question
        Then Teacher see the student name for MCQ question
        
  Scenario: User navigates to Chart lesson
        Given I am a User attempting to view Results of Chart
        When I have seen Chart screen
        Then Check lesson fetched
        Then Check showresult display

Scenario: User navigates to WordCloud lesson
        Given I am a User attempting to view Results of WordCloud
        When I have seen WordCloud screen
        Then Check lesson fetched
        Then Check showresult display

Scenario: User navigates to polling Lesson
        Given I am a User attempting to view Results of polling
        When I have seen polling screen
        Then Check lesson fetched
        Then Check showresult display

Scenario: User navigates to open ended Lesson
        Given I am a User attempting to view Results of open ended
        When I have seen open ended screen
        Then Check lesson fetched
        Then Check showresult display


Scenario: User navigates to matching question Lesson
        Given I am a User attempting to view Results of matching question
        When I have seen matching question screen
        Then Check lesson fetched
        Then Check showresult display

Scenario: User navigates to mcq question Lesson
        Given I am a User attempting to view Results of mcq question
        When I have seen mcq question screen
        Then Check lesson fetched
        Then Check showresult display

Scenario: User navigates to text Lesson
        Given I am a User viewing text Lesson
        Then I have seen text screen with canvas data

Scenario: User navigates to Multimedia Lesson
        Given I am a User viewing Multimedia Lesson
        Then I have seen Multimedia screen with audio
        Then Check lesson fetched
        Then Check interaction with audio component

Scenario: User navigates to Venn Question
        Given I am a User viewing Venn Question
        Then I have seen Venn Question
        Then Check lesson fetched

Scenario: User navigates to Quiz
        Given I am a User attempting to view Quiz
        When I have seen Quiz screen
        Then All quiz stages are loaded successfully
        Then Check showNames and showResult display

Scenario: User navigates to polling Quiz
        Given I am a User attempting to view Quiz
        When I have seen Quiz screen
        Then All quiz stages are loaded successfully
        Then Check showNames and showResult display

Scenario: User navigates to Matching Quiz
        Given I am a User attempting to view Quiz
        When I have seen Quiz screen
        Then All quiz stages are loaded successfully
        Then Check showNames and showResult display

Scenario: User navigates to OpenEnded Quiz
        Given I am a User attempting to view Quiz
        When I have seen Quiz screen
        Then All quiz stages are loaded successfully
        When Countdown timer is loaded
        Then Countdown shows quiz time
        Then Check showNames and showResult display

Scenario: Checking multine is applied or not
        Given I am a user loading MCQ Question with option having large amount of text 
        Then That option should be properly visible in multilines

Feature: CfCourseCreation23

 Scenario: CfCourseCreation23 component
        Given CfCourseCreation23 loading
        Then CfCourseCreation23 will load with out errors
 Scenario: TeacherCourseCreation component
        Given TeacherCourseCreation loading
        Then TeacherCourseCreation will load with out errors
        When Adding arrow
        Then Check adding line
 Scenario: Lesson component
        Given Lesson loading
        Then Lesson will load with out errors
        Then updates state when useEffect is called
        Then Lesson will load new stage
        Then Lesson will load existing stage
        Then Lesson will load existing stage venn diagram
        Then Lesson will load existing stage for mcq
        Then Lesson will load existing stage for poll
        Then Lesson will load existing stage for OpenEndedQuestion
        Then Lesson will load existing stage for AddMatchingQ
        Then Lesson will load existing stage for AddMatchingQ
        Then Lesson will load existing stage for AddMatchingQ
        Then Lesson will load existing stage for AddMatchingQ

 Scenario: Lesson component chart
        Given Lesson loading

 Scenario: StageLayout component
        Given StageLayout loading
        Then StageLayout will load with out errors
 Scenario: Stage component
        Given Stage loading
        Then Stage will load with out errors
        Then NewStage will load with out errors
 Scenario: EditLayout component
        Given EditLayout loading
        Then EditLayout for addText will load with out errors
        When User click on add text button without any detail
        Then Save data popup will be close
        When User click on add text button after its equal to save
        Then Save data popup will be open
        Then EditLayout for KWL chart will load with out errors
        Then EditLayout for MultiMedia will load with out errors
        When User click on add text button without any detail
        Then Save data popup will be close
        Then EditLayout for VennDiagram will load with out errors
        When User click on add text button without any detail
        Then Save data popup will be close
        Then EditLayout for Word Cloud will load with out errors
        When User click on add text button without any detail
        Then Save data popup will be close
        Then EditLayout for NewStage will load with out errors
        Then EditLayout for MCQ will load with out errors
        Then EditLayout for poll will load with out errors
        Then EditLayout for Open Ended Question will load with out errors
        When User click on add text button without any detail
        Then Save data popup will be close
        Then EditLayout for Add Matching Q will load with out errors
        When User click on add text button without any detail
        Then Save data popup will be close
        Then renders an image if imageUrl is provided
        Then renders a video if videoUrl is provided
        Then renders a YouTube video if videoUrl is not provided but videos_url is
        Then does not render anything if neither imageUrl nor videoUrl nor videos_url is provided
        Then returns classes.contentTitlepadding when action is ADD_MCQ and title is truthy
        Then returns classes.contentTitleMCQ when action is ADD_MCQ and title is falsy
        When User click on the modal button
 Scenario: ButtonsLayout component
        Given ButtonsLayout loading
        Then ButtonsLayout will load with out errors
        Then when clicking Add Open Ended Q button handleActionChange is called
        Then when clicking Add Matching Q button handleActionChange is called
        When user click on next button api will fetch
        Then user will open the next modal
        When user click on next cancel button
        Then user will close the modal
        When user click on selection button
        Then user will select the drive
        When user click on selection button
        Then user will select the drive
        When user click on next button
        Then user will select the drive
        When user click on next button
        Then user will select the drive
        When user click on selection button for lesson
        When user click on next button
        When user click on selection button for lesson
        When user click on selection button for lesson

 Scenario: AddText component
        Given AddText loading
        Then AddText will load with out errors
 Scenario: CfCourseCreation23Controller component
        Given CfCourseCreation23Controller loading
        Then addTextStage will execute without error
        Then getStages will execute without error
        Then addKwlChartStage will execute without error
        When addMultiMediaStage is called
        Then addMultiMediaStage will execute without error
        Then handleStageAddedResponse is called
        Then addMultiMediaStage will execute without error for empty response
        Then getStages for multimedia will execute without error
        Then handleGetStageResponse is called
        Then parseVideos is called
        Then parseDefaultStage is called
        Then parseMCQStage is called
        Then parsePOLLStage is called
        Then addVideoUrls is called
        Then addImages is called
        Then addVideos is called
        Then addDefaultStage is called
        When updateMultiMediaStage is called
        Then updateMultiMediaStage will execute without error
        Then handleMultiMediaUpdatedResponse is called
        Then updateMultiMediaStage will execute without error for empty response
        Then addMCQStage is called
        Then addPOLLStage is called
        Then addWordCloudStage will execute without error
        When addMcqStage is called
        Then addMcqStage will execute without error
        Then handleStageAddedResponse is called
        When addPollStage is called
        Then addPollStage will execute without error
        Then handleStageAddedResponse is called
        When addOpenEndedStage is called
        Then addOpenEndedStage will execute without error
        Then handleStageAddedResponse is called
        Then addTextStage for Assignment will execute without error
        Then getStages will execute without error for Assignment Creation
        Then addMatchingQStage will execute without error
        Then API failed for  handleMultiMediaUpdatedResponse
        Then addKwlChartStage For Assignment creation will execute without error
        Then addWordCloudStage for Assignment will execute without error
        Then addMcqStage for Assignment will execute without error
        Then addPollStage for Assignment will execute without error
        Then addOpenEndedStage for Assignment will execute without error
        Then addMatchingQStage for Assignment will execute without error
        Then addMultiMediaStage for Assignment will execute without error
        Then addMCQStage for Assignment is called
        Then addPOLLStage for Assignment is called
        Then parseMCQStage for Assignment is called
Scenario: Chart component
        Given Chart loading
        Then KwlChart will load with out errors
        Then WH_CHART will load with out errors
        Then Checking topic heading input
        Then Checking topic input
 Scenario: StudentCountModal component
        Given StudentCountModal loading
        Then StudentCountModal will load with out errors
        Then StudentCountModal student count more than 50 will load with out errors
        Then StudentCountModal student count empty will will load with out errors
 Scenario: AddGraphicModal component
        Given AddGraphicModal loading
        Then AddGraphicModal will load with out errors
 Scenario: MultimediaModal component
        Given MultimediaModal loading
        Then MultimediaModal will load with out errors
        Then handles submit button click without files
        Then generates thumbnail for video file in useEffect
        When User enters Youtube URL in input
        Then Input value sets URL
        Then handles Youtube embed button click
        Then handles submit button click
        When user upload the audio file in the multimedia
        Then type of file will be mp3
        When user do not upload the audio file in the multimedia
        Then type of file will be null
        When user do not upload the audio file in the multimedia
        Then type of file will be null
 Scenario: Multimedia component
        Given Multimedia loading
        Then Multimedia will load with out errors
        Then sets youtubeID in useEffect when videoURL is provided
        Then renders an iframe if youtubeID is present
        Then renders not an iframe if youtubeID is not present
        Then renders an image if imageUrl is present
        Then renders not an image if imageUrl is not present
        Then renders a video if videoUrl is present
        Then renders not a video if videoUrl is not present
        Then does not render YouTube video when videos_url is empty
        Then does not render YouTube video when video URL is invalid
        Then does not render YouTube video when multiMediaData is not provided

 Scenario: ChartAddedSuccessModal component
        Given ChartAddedSuccessModal loading
        Then ChartAddedSuccessModal will load with out errors
        Then ChartAddedSuccessModal WH Chart will load with out errors
        Then ChartAddedSuccessModal T chart will load with out errors
        Then ChartAddedSuccessModal Seed discussion will load with out errors
        Then ChartAddedSuccessModal Venn Diagram will load with out errors

Scenario: QuestionTypeSelectionModal component
        Given QuestionTypeSelectionModal loading
        Then QuestionTypeSelectionModal will load with out errors
        Then Should call handleActionChange with ACTIONS.ADD_MCQ when mcq button is clicked
        Then Should call handleActionChange with ACTIONS.ADD_POLL when poll button is clicked

 Scenario: Mcq component
        Given Mcq loading
        Then Mcq will load with out errors
        Then adds a new option when "Add option" button is clicked
        Then updates option text when input is changed
        Then marks the correct option when Radio is clicked
        When Teacher click on handlemuisc button
        When Teacher click on handledoublepoint button  
        Then Teacher will added doublepoint in api 
        Then Teacher will added switch in api
        Then Teacher will added leave in api
        Then Teacher will added switch in api
        When Teacher click on mouseLeave button
        Then Teacher will added leave in api
        When Teacher click on mouseEnter button
        Then Teacher will added switch in api
        When Teacher click on mouseLeave button
        Then Teacher will added leave in api
        When Teacher click on cross button
        Then Teacher will close the timer modal
        When Teacher click on modal button
        Then Teacher will open the timer modal
        When Teacher click on modal button
        Then Teacher will open the timer modal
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
        When Teacher click on anchor button
        Then Teacher will close the anchor modal
        When Teacher click on anchor button
        Then Teacher will close the anchor modal
        When Teacher click on anchor button
        Then Teacher will close the anchor modal

 Scenario: McqModal component
        Given McqModal loading
        Then McqModal will load with out errors   
        Then renders input for file upload 
        Then calls setMcqfile and onClose when file is dropped

 Scenario: McqAddedSuccessModal component
        Given McqAddedSuccessModal loading
        Then McqAddedSuccessModal will load with out errors   
        Then user clicks on close icon    
        Then renders Multiple Choice Questions added successfully when action === ACTIONS.ADD_MCQ || action === MCQ
        Then renders Your Multiple Choice Questions has been added successfully to Lesson: when action === ACTIONS.ADD_MCQ || action === MCQ
        Then renders Poll Questions added successfully when action === ACTIONS.ADD_POLL || action === polling_question
        Then renders Your Poll Questions has been added successfully to Lesson: action === ACTIONS.ADD_POLL || action === polling_question
        Then renders Open-Ended Question added successfully when action === ACTIONS.OPEN_ENDED_QUESTION || action === open_ended_question
        Then renders Your Poll Questions has been added successfully to Lesson: action === ACTIONS.OPEN_ENDED_QUESTION || action === open_ended_question

Scenario: Poll component
        Given Poll loading
        Then Poll will load with out errors
        Then adds a new option when "Add option" button is clicked
        Then updates option text when input is changed
        When Teacher click on handlepoint button  
        Then Teacher will added point in api 
        When Teacher click on handledoublepoint button  
        Then Teacher will added doublepoint in api  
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
        When Teacher click on anchor button
        Then Teacher will close the anchor modal
        When Teacher click on anchor button
        Then Teacher will close the anchor modal
        When Teacher click on anchor button
        Then Teacher will close the anchor modal
        When Teacher click on mouseEnter button
        Then Teacher will added switch in api
        When Teacher click on mouseLeave button
        Then Teacher will added leave in api
        Then Teacher will added switch in api
        Then Teacher will added leave in api
        When Teacher click on anchor button
        Then Teacher will close the anchor modal
        When Teacher click on anchor button
        Then Teacher will close the anchor modal
        When Teacher click on anchor button
        Then Teacher will close the anchor modal
        When Teacher click on anchor button
Scenario: Check for multiple or single selection in Poll stage
       Given Poll loading
       Then Poll will load with out errors
Scenario: OpenEndedQuestion component 
       Given OpenEndedQuestion loading
       Then OpenEndedQuestion will load with out errors
       Then updates addOpenEndedTextState text when input is changed
       When Teacher click on handlepoint button  
       Then Teacher will added point in api 
       When Teacher click on handledoublepoint button  
       Then Teacher will added doublepoint in api 
        When Teacher click on handlemuisc button
        Then Teacher will added music in api
        When Teacher click on handledoublepoint button  
        Then Teacher will added doublepoint in api 
        Then Teacher will added switch in api
        Then Teacher will added leave in api
        Then Teacher will added switch in api
        When Teacher click on mouseLeave button
        Then Teacher will added leave in api
        When Teacher click on mouseEnter button
        Then Teacher will added switch in api
        When Teacher click on mouseLeave button
        Then Teacher will added leave in api
        When Teacher click on cross button
        Then Teacher will close the timer modal
        When Teacher click on modal button
        Then Teacher will open the timer modal
        When Teacher click on modal button
        Then Teacher will open the timer modal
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
        When Teacher click on modal button
        Then Teacher will open the timer modal
        When Teacher click on anchor button
        Then Teacher will close the anchor modal
        When Teacher click on anchor button
        Then Teacher will close the anchor modal
        When Teacher click on anchor button
        Then Teacher will close the anchor modal

 Scenario: VennDiagram component
        Given VennDiagram loading
        Then VennDiagram will load with out errors

 Scenario: NewStage component
        Given NewStage loading
        Then NewStage will load with out errors

Scenario: Lesson will load existing word cloud stage
        Given Lesson loading
        Then Lesson will load with out errors
        Then Lesson will load existing stage
Scenario: TeacherCourseCreation component For Assignment Creation
        Given TeacherCourseCreation loading
        Then TeacherCourseCreation will load with out errors
Scenario: ButtonsLayout component renders for Assignmnet creation
        Given ButtonsLayout loading
        Then ButtonsLayout will load with out errors
Scenario: AddMatchingQModal component
        Given AddMatchingQModal loading
        Then AddMatchingQModal will load with out errors
Scenario: User navigates to lesson creation
       Given I am a User attempting to lession creation
       When I have seen lesson creation screen
       Then get stages
       Then I click on ellipsis icon
       Then Check Delete Stage
       Then Check clicking Add open Ended Question
       Then Check clicking Add MCQ
Scenario: User navigates to lesson creation for reordering
       Given I am a User attempting to lession creation
       When I have seen lesson creation screen
       Then get stages
       Then Check reordering stages
       Then Check adding text stage
       Then Check saving text stage
       Then Check saving mcq stage
       Then Check saving poll stage
       Then Check saving wordcloud stage
       Then Check saving chart stage
       Then Check saving matching stage
       Then Check saving openended stage
       Then Check save lesson to library


Scenario: User navigates to assignment creation
       Given I am a User attempting to assignment creation
       When I have seen assignment creation screen
       Then get stages
       Then I click on ellipsis icon
       Then Check Delete Stage
       Then Check reordering stages
       Then Check Edit Stage
       Then Check add text Edit Stage
       Then Check word cloud Edit Stage
       Then Check poll Edit Stage
       Then Check mcq Edit Stage
       Then Check matching Edit Stage
       Then Check chart Edit Stage
       Then Check multimedial edit stage

 Scenario: User navigates to quiz creation
       Given I am a User attempting to quiz creation
       When I have seen quiz creation screen
       Then get stages
       Then Check music switching
       Then Check poll Edit Stage quiz 
       Then Check open ended Edit Stage quiz

Scenario: User navifate to quiz creation
       Given create cource loading
       When Teacher fetching the poll stage api
       Then Teacher will create the poll question
       
       When Teacher fetching the mcqType api    
       Then Teacher will create the mcqType question 
      
       When Teacher fetching the updatequiz api    
       Then Teacher will update the mcqType question

       When Teacher fetching the second updatequiz api    
       Then Teacher will update the mcqType question 

       When Teacher fetching the third updatequiz api    
       Then Teacher will update the mcqType question  
       
       When Teacher fetching the openended api
       Then Teacher will create the openended question
       When Teacher fetching the mcqType api
       Then Teacher will create the mcqType question
       When Teacher fetching the mcqType api
       Then Teacher will create the mcqType question  
       When Teacher fetching the mcqType api    
       Then Teacher will create the mcqType question    
       When Teacher fetching the mcqType api    
       Then Teacher will create the mcqType question 
       When Teacher fetching the mcqType api    
       Then Teacher will create the mcqType question 
       When Teacher fetching the mcqType api    
       Then Teacher will create the mcqType question
 
Scenario: User navigates to CfCourseCreation23 without error
       Given User landoing CfCourseCreation23 without error
       When User Check add mcq Data with load screeen
       Then User check successfully data on mcq list

Scenario: User navigates to CfCourseCreation23 with id
       Given User landoing CfCourseCreation23 without error
       When User Check add mcq Data with load screeen
       Then User check successfully data on mcq list
       When User Check add mcq Data with load screeen
       Then User check successfully data on mcq list

Scenario: User navigates to CfCourseCreation23 with parseMCQStage
       Given User landoing CfCourseCreation23 with parseMCQStage
       When User Check add mcq Data with load screeen
       Then User check successfully data on mcq list

Scenario: User navigates to CfCourseCreation23 with addPollStage
       Given User landoing CfCourseCreation23 with addPollStage
       When User Check add mcq Data with load screeen
       Then User check successfully data on mcq list
       When User Check add mcq Data with load screeen
       Then User check successfully data on mcq list

Scenario: ButtonsLayout Api component
        Given ButtonsLayout Api loading
        When user click on selection button
        Then user will select the drive
        When user click on the folder button
        Then user will fetch the folderlist api
        When user click on next button
        Then user will open the next modal
        When user click on selection button for assignment
        Then user will select the drive
        When user click on selection button for lesson
        Then user will select the drive   
        When user click on next button
        Then user will see the next modal 
        When user click on next button


Scenario: User navigates to EditLaout
       Given User landoing EditLayout screen
       When User Check the editlayout scrren
       Then User will get the data


Scenario: User navigates with word cloud EditLaout
       Given User laodoing EditLayout screen  with word cloud 
       When User Check the editlayout scrren
       Then User will get the data


Scenario: User navigates to EditLaout with the chart
       Given User landing EditLayout screen
       When User Check the editlayout scrren
       Then User will get the data


Scenario: User navigates to EditLaout with the venn diagram
       Given User landing EditLayout screen

Scenario: User navigates to EditLaout with the polling question
       Given User landing EditLayout screen
       When User Check the editlayout scrren
       Then User will get the data

Scenario: User navigates to EditLaout without the polling question
       Given User landing EditLayout screen

Scenario: User navigates to without poll
       Given User landing EditLayout screen

Scenario: User navigates to EditLayout with match
       Given User landing EditLayout screen
       

Scenario: User navigates to EditLayout with openEnded
       Given User landing EditLayout screen

Scenario: User navigates to EditLayout with Multimedia
       Given User landing EditLayout screen

Scenario:ButtonsLayout component renders with third case
       Given ButtonsLayout loading
       When user click on selection button
       Then user will select the drive
       When user click on selection button
       Then user will select the drive
       When user click on selection button
       Then user will select the drive
       When user will select the json
       Then user will uploaded the json file
       When user will drag the json file
       Then user will uploaded the json file
       When user will drag the json file
       Then user will uploaded the json file
       When user click on next button
       Then user will fetch the Api
       When user click on next button
       Then user will fetch the Api
       When user click on next button
       Then user will fetch the Api
       When user click on next button
       Then user will fetch the Api
       When user click on next button
       Then user will fetch the Api
       When user click on close button
       Then modal will be closed
       When action buttons are rendered for go to drive section
       Then I should see a import button
       When A file is uploaded in wrong type
       Then Error should occur and next button should be disabled

Scenario: User navigates to quiz
       Given I am a User attempting to quiz
       When I have seen quiz screen
       Then get stages
Scenario: ButtonsLayout component renders for Shared library for Lesson
        Given ButtonsLayout loading
        When user click on shared library button
        Then user will see the drives
        When user click on lesson drive button
        Then user will see the lesson list
        When user click on lesson next button
        Then user will see the lesson list
        When user click on next button for import
        Then user will import the lessons


Scenario: ButtonsLayout component renders for Shared library for Assignment
        Given ButtonsLayout loading
        When user click on shared library button
        Then user will see the drives
        When user click on assignment drive button
        Then user will see the assignment list
        When user click on assignment next button
        Then user will see the assignment list
        When user click on next button for import
        Then user will import the assignments
        When user click on preview button for import
        Then user will show the saved stages 


Scenario: ButtonsLayout component renders for Shared library for second tab
        Given ButtonsLayout loading with tab
        When user click on shared library button
        Then user will see the drives   

Scenario: ButtonsLayout component renders for Google Drive
        Given ButtonsLayout loading with tab
        When user click on import button
        Then import will begun   
        When modal is opened and button renders
        Then I can see buttons based on the step

Scenario: Lesson will show the preview screen
        Given Lesson loading
        When Lesson will click on next preview button  
        Then Lesson will disabled the preview button
        When Lesson will click on previous preview button  
        Then Lesson will disabled the preview button
        When Lesson will click on previous preview button  
        Then Lesson will disabled the preview button
        When Lesson will click on previous preview button  
        Then Lesson will disabled the preview button

Scenario: Lesson will show the preview screen disable
        Given Lesson loading

Scenario: ButtonsLayout will show the data of folder
        Given ButtonsLayout loading

Scenario:ButtonsLayout component renders with assignment
       Given ButtonsLayout loading
       When user click on selection button
       Then user will select the drive
       When user click on selection button
       Then user will select the drive
       When user click on selection button
       Then user will select the drive
       When user will select the json
       Then user will uploaded the json file
       When user will drag the json file
       Then user will uploaded the json file
       When user will drag the json file
       Then user will uploaded the json file
       When user click on next button
       Then user will fetch the Api
       When user click on next button
       Then user will fetch the Api
       When user click on next button
       Then user will fetch the Api
       When user click on next button
       Then user will fetch the Api

Scenario: Check for save lesson by default
       Given CfCourseCreation23 loading
       Then CfCourseCreation23 will load with out errors

Scenario: EditLayout renders When I click on Polling question
       Given EditLayout loading
       Then EditLayout for Polling will load with out errors

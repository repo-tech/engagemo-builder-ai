Feature: catalogue

    Scenario: Catalogue component
        Given Catalogue loading
        Then Catalogue will load with out errors
    Scenario: TeacherListPage component
        Given TeacherListPage loading
        Then TeacherListPage will load with out errors
    Scenario: CustomContextMenu component
        Given CustomContextMenu loading
        Then CustomContextMenu will load with out errors
        Then CustomContextMenu menu items with ref being null are clicked
        Then Catalouge API Call

        Scenario: CustomContextMenu component is loaded on large screen
        Given CustomContextMenu loading
        Then Optimal modal should be shown

    Scenario: CustomTable component
        Given CustomTable loading
        Then CustomTable will load with out errors
        Then CustomTable functions are executed with out errors
    Scenario: DeleteEntryModal component
        Given DeleteEntryModal loading
        Then DeleteEntryModal will load with out errors
        Then DeleteEntryModal with assignment as title will load with out errors
        Then DeleteEntryModal with quiz as title will load with out errors
    Scenario: SelectedPractice component
        Given SelectedPractice loading
        Then SelectedPractice will load with out errors
        Scenario: SelectedPractice component load on large screen
        Given SelectedPractice loading
        Then SelectedPractice will load with container
    Scenario: ShareLinkModal component
        Given ShareLinkModal loading
        Then ShareLinkModal will load with out errors
    Scenario: SelectedClass component
        Given SelectedClass loading
        Then SelectedClass will load with out errors
    Scenario: ClassList component
        Given ClassList loading
        Then ClassList will load with out errors
    Scenario: DataTable component
        Given DataTable loading
        Then DataTable will load with out errors
        Then DataTable functions are executed with out errors
    Scenario: CatalogueController component
        Given CatalogueController loading
        Then getTeacherList API will load with out errors
        Then getTeacherList API will load with errors
        Then getTeacherClasses API will load with out errors
        Then getPracticeTableData Lessons API will load with out errors
        Then getPracticeTableData Lessons API will load with errors
        Then mydownload API will load with errors
        Then getPracticeTableData Assignments API will load with out errors
        Then getPracticeTableData Assignments API will load with errors
        Then getPracticeTableData Quizzes API will load with out errors
        Then deleteTableData Quizz API will load with out errors
        Then getPracticeTableData Quizzes API will load with errors
        Then pushLocation will push location in array
        Then peekLocation will get the top element in array
        Then popLocation will pop location from array
        Then handlePageChange will execute without error
        Then handleSearchInput will execute without error
        Then handleSearchInputTable will execute without error
        Then handlePracticePageChange will execute without error
        Then selectedPractice will execute without error
        Then getClassListForTeacherRole API will load with out errors
        Then API call handleGetTeacherLibraryDataResponse is unsuccessfull
        Then selectedPracticeForTeacherRole will execute without error
        Then handleClassSearchInput will execute without error
        Then handleSearchInputTableForTeacher will execute without error
        Then handleTeacherClassPageChange will execute without error
        Then handleTeacherClassPageChange will execute without error
        Then selectedPracticeForTeacherRole will execute without error
        Then createLessonFolder  API will load with out errors
        Then moveLessonToFolder  API will load with out errors
        Then handleOpenAddFolderModal will execute without errors
        Then handleChangeFolderInput will execute without errors
        Then handleOpenMoveConfirmationPopUp will execute without errors
        Then handleCloseSuccessPopup will execute without errors
        Then getFolderList API will load with out errors
        Then handleOpenFolderList will execute withour errors
        Then handleCloseFolderList will execute withour errors
        Then handleSetFolderId will execute withour errors
        Then getLessonFolderList API will load with out errors
        Then handleFolderNameSearchInput will execute without error
        Then deleteLessonFolder API will load with out errors
        Then showLessonsForSelectedFolder will execute without error
        Then redirect to library will execute without error
        Then redirect to selected practice will execute without error
        Then redirect to selected practice from folder view will execute without error
        Then redirect to selected class will execute without error
        Then redirect to selected class from folder will execute without error
        Then redirect to shared library will execute without error
        Then redirect to selected folder from folder will execute without error
        Then getLessonListByFolder API will load with out errors
        Then moveOutLessonApi  API will load with out errors
        Then handleCloseDeleteModal will execute withour errors
        Then handleOpenDeleteModal will execute withour errors
        Then handleShowFolderPageChange will execute without error
        Then handleFolderLessonSearchInput will execute without error
        Then getStudentClassList API will load with out errors
        When getStudentClassList API will load with attachment
        Then I will get response of classes without attachment
        Then selectedLessons will execute without error
        Then getStages API will load with out errors
        Then nextStage will execute without error
        Then prevStage will execute without error
        Then generateLink will execute without errors
        Then selectedSharedPractice will execute without error
        Then getSharedPracticeListing API will load with out errors
        Then getSharedPracticeListing API for Quizzes will load with out errors
        Then getSharedPracticeListing API for Assignment will load with out errors
        Then handleSharedSearchInputTableForTeacher will execute with out errors
        Then handleSharedtablePageChange will execute without error
        Then getPracticeTableDataForStudent Lessons API will load with out errors
        When DeleteStudentLibrary will fetch in the catoulogue
        Then getPracticeTableDataForStudent Quizzes API will load without errors
        Then getPracticeTableDataForStudent Assignments API will load without errors
        Then handleHighlightText  will load with out errors
        Then getQuizzesFolderList API will load with out errors
        Then getAssignmentFolderList API will load with out errors
        Then deliverLessonApi API will load with out errors
        Then downloadLesson API will load with out errors
        Then mydownload API will load with out errors
        Then deleteLessonFolder for quiz API will load with out errors
        Then deleteLessonFolder for assignment API will load with out errors
        Then deleteLessonFolder for quiz folder API will load with out errors
        Then deleteLessonFolder for assignment folder API will load with out errors
        Then getAssignmentListByFolder API will load with out errors
        Then getQuizListByFolder API will load with out errors
        Then deliverQuizApi API will load with out errors
        Then deliverPractice will load with out errors
        Then updateFolder for quiz will load with out errors
        Then updateFolder for assignment will load with out errors
        Then updateFolder for lesson will load with out errors
        Then addEditFolder will execute with out errors
        Then AnnotationConfirmation will execute with out errors
        Then getLessonFolderList API will load with errors
        Then getLessonFolderList for quiz API will load with errors
        Then getLessonFolderList for assignment API will load with errors
        Then when user login through share link
        Then when user login through teacherlibrary-assignments link
        Then when user login through studentlibrary-lesson link
        Then shared item listing API will load with out errors
        Then downloadQuiz API will load with out errors
        Then downloadAdminQuiz API will load with out errors
        Then downloadAssignment API will load with out errors
       Then downloadAdminAssignment API will load with out errors 
       Then downloadAdminLesson API will load with out errors
        Then getHighlights API will load with out errors
        Then getHighlights for quiz API will load with out errors
        Then getHighlights for assignment API will load with out errors
        Then findTextNode API will load with out errors
        Then applyHighlightDirectly API will load with out errors
        Then handleHighlightedTextData API will load with out errors
        Then redoHighlight API will load with out errors
        Then API call getStudentClassList is unsuccessfull
        Then handleSearchStudentClass will execute without error
        Then handleCloseDeleteSuccess will execute without error
    Scenario: SchoolAdmin Catalogue component
        Given SchoolAdmin Catalogue loading
        Then SchoolAdmin Catalogue will load with out errors
    Scenario: Teachers Catalogue component
        Given Teachers Catalogue loading
        Then Teachers Catalogue will load with out errors
    Scenario: ClassListPage component
        Given ClassListPage loading
        Then ClassListPage will load with out errors
        Then TabPanel will load with out errors
    Scenario: PracticeCustomTableForTeacherRole component
        Given PracticeCustomTableForTeacherRole loading
        Then PracticeCustomTableForTeacherRole will load with out errors
        Then PracticeCustomTableForTeacherRole functions are executed with out errors
    Scenario: SelectedPracticeForTeacherRole component
        Given SelectedPracticeForTeacherRole loading
        Then SelectedPracticeForTeacherRole will load with out errors
        Then SelectedPracticeForTeacherRole functions are executed with out errors
    Scenario: TeacherCustomContextMenu component
        Given TeacherCustomContextMenu loading
        Then TeacherCustomContextMenu will load with out errors
        Then TeacherCustomContextMenu functions are executed with out errors

    Scenario: TeacherCustomContextMenu component loads on large screen
        Given TeacherCustomContextMenu loading
        Then Optimal device modal should be shown
        
    Scenario: AddFolderModal component
        Given AddFolderModal loading
        Then AddFolderModal will load with out errors
        Then AddFolderModal functions are executed with out errors
    Scenario: FolderList component
        Given FolderList loading
        Then FolderList will load with out errors
        Then FolderList functions are executed without errors
    Scenario: MoveConfirmationPopup component
        Given MoveConfirmationPopup loading
        Then MoveConfirmationPopup will load with out errors
        Then MoveConfirmationPopup functions are executed with out errors
    Scenario: MoveSuccessPopup component
        Given MoveSuccessPopup loading
        Then MoveSuccessPopup will load with out errors
    Scenario: DeleteConfirmationModal component
        Given DeleteConfirmationModal loading
        When DeleteConfirmationModal will load
        Then DeleteConfirmationModal will load with out errors
        Then DeleteConfirmationModal with folder as title will load with out errors
        Then DeleteConfirmationModal with quiz as title will load with out errors
        Then DeleteConfirmationModal with assignment as title will load with out errors
    Scenario: SelectedFolderView component
        Given SelectedFolderView loading
        Then SelectedFolderView will load with out errors
    Scenario: SelectedFolderLessonList component
        Given SelectedFolderLessonList loading
        Then SelectedFolderLessonList will load with out errors
        Then SelectedFolderLessonList functions are executed with out errors
    Scenario: StudentCatalogue component
        Given StudentCatalogue loading
        When I upload gdrive json file
        Then I will see a modal with loading 
        Then StudentCatalogue will load with out errors
    Scenario: StudentSelectedPractice component
        Given StudentSelectedPractice loading
        Then StudentSelectedPractice will load with out errors
    Scenario: StudentClassList component
        Given StudentClassList loading
        Then StudentClassList will load with out errors
    Scenario: StudentCustomContext component
        Given StudentCustomContext loading
        Then StudentCustomContext will load with out errors
        Then StudentCustomContext menu items with ref being null are clicked

    Scenario: StudentCustomContext component on small screen
        Given StudentCustomContext loading
        Then optimal device modal will be showed

    Scenario: LessonPreviewPage component
        Given LessonPreviewPage loading
        Then LessonPreviewPage will load with out errors
        Then LessonPreviewPage functions are executed with out errors
        Then LessonPreviewPage zoom in function is executed with out errors
        Then when applyHighlight is executed with out errors
        Then LessonPreviewPage for annotate are executed with out errors
        Then adds and removes mouseup event listener
        Then when undo and redo is executed with out errors
    Scenario: PreviewStagePage component
        Given PreviewStagePage loading
        Then PreviewStagePage will load with out errors
    Scenario: OpenEndedPreview component
        Given OpenEndedPreview loading
        Then OpenEndedPreview will load with out errors
    Scenario: PollPreviewScreen component
        Given PollPreviewScreen loading
        Then PollPreviewScreen will load with out errors
    Scenario: McqPreviewPage component
        Given McqPreviewPage loading
        Then McqPreviewPage will load with out errors
    Scenario: WordCloudPreview component
        Given WordCloudPreview loading
        Then WordCloudPreview will load with out errors
    Scenario: MultimediaPreviewScreen component
        Given MultimediaPreviewScreen loading
        Then MultimediaPreviewScreen will load with out errors
    Scenario: MatchingQuesPreview component
        Given MatchingQuesPreview loading
        Then MatchingQuesPreview will load with out errors
    Scenario: ChartPreview component
        Given ChartPreview loading
        Then ChartPreview will load with out errors
    Scenario: VennDiagramPreview component
        Given VennDiagramPreview loading
        Then VennDiagramPreview will load with out errors
    Scenario: ShareLinkModal component when role is Teacher
        Given ShareLinkModal loading when role is Teacher
        Then ShareLinkModal will load with out errors
    Scenario: SharedSelectedPractice component
        Given SharedSelectedPractice loading
        Then SharedSelectedPractice will load with out errors
        Then SharedSelectedPractice functions are executed with out errors
    Scenario: TeacherCustomContextMenu for folder component
        Given TeacherCustomContextMenu for folder loading
        Then TeacherCustomContextMenu for folder will load with out errors
        Then TeacherCustomContextMenu for folder functions are executed with out errors
    Scenario: SaveAnnotationPopUp component
        Given SaveAnnotationPopUp loading
        When I click on save button without switching save to drive
        Then It will save the lesson with specific information
        When I change the switch status
        Then It will change the status of swtich
        Then SaveAnnotationPopUp will load with out errors
    Scenario: CatalogueController student component
        Given CatalogueController studentloading
        Then DeleteStudentLibrary will fetch in the catoulogue
        When DeleteStudentLibrary quiz will fetch in the catoulogue
    Scenario: DeleteConfirmationModal studnent component
        Given DeleteConfirmationModal loading
        Then DeleteConfirmationModal will load
    Scenario: Checking access when user is logged in
        Given I am user coming via share link and is logged in
        When I am not the teacher who have permission
        Then Api will give error and I will be shown access denied page

    Scenario: CatalogueController components
        Given CatalogueController loading
        When CatalogueController loading without error
        Then getTeacherList API will load with out errors

    Scenario: LessonPreviewPage component when data storage limit exceeds
        Given LessonPreviewPage loading
        Then LessonPreviewPage functions will execute  with out errors

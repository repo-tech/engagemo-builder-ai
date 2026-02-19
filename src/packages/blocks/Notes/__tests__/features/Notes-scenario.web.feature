Feature: Notes

    Scenario: User navigates to Notes
        Given I am a User loading Notes
        When I navigate to the Notes
        Then Notes will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors
    Scenario: Teacher Notes component
        Given Teacher Notes component loading
        Then Teacher Notes component will load with out errors
    Scenario: AddEditNotes component
        Given AddEditNotes component loading
        Then AddEditNotes component will load with out errors
        Then AddEditNote for handleSave will load with out errors
    Scenario: DeleteNotesModal component
        Given DeleteNotesModal component loading
        Then DeleteNotesModal component will load with out errors
        Then DeleteNotesModal for delete note will load with out errors
    Scenario: SaveNotesModal component
        Given SaveNotesModal component loading
        Then SaveNotesModal component will load with out errors
    Scenario: NotesController component
        Given NotesController loading
        Then addNotes will execute without error
        Then updateNotesApi will execute without error
        Then deleteNoteApi will execute without error
        Then getNotesData will execute without error
        Then handleOpenSavedSuccessModal will load without error
        Then handleOpenDeleteModal will load without error
        Then handleCloseSavedSuccessPopUp will load without error
        Then handleChangeNotesInput will load without error
        Then handleCloseDeleteModal will load without error
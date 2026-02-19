export const addNotesResponseMock = {
    data: {
        id: "25",
        type: "notes",
        attributes: {
            lesson_id: 399,
            account_id: 262,
            note: "noted added",
            created_at: "2024-03-01T09:32:56.221Z",
            updated_at: "2024-03-01T09:32:56.221Z"
        }
    }
}
export const updateNotesResponseMock = {
    data: {
        id: "31",
        type: "notes",
        attributes: {
            lesson_id: 450,
            account_id: 262,
            note: "notes updated",
            created_at: "2024-03-02T13:07:56.143Z",
            updated_at: "2024-03-02T13:16:43.021Z"
        }
    },
    meta: {
        message: "Update Successfully."
    }
}
export const getNotesForLessonResponseMock = {
    data: [
        {
            id: "31",
            type: "notes",
            attributes: {
                lesson_id: 450,
                account_id: 262,
                note: "notes updated",
                created_at: "2024-03-02T13:07:56.143Z",
                updated_at: "2024-03-02T13:16:43.021Z"
            }
        },
        {
            id: "25",
            type: "notes",
            attributes: {
                lesson_id: 399,
                account_id: 262,
                note: "notes added",
                created_at: "2024-03-01T09:32:56.221Z",
                updated_at: "2024-03-01T09:32:56.221Z"
            }
        }
    ]
}

export const deleteModalPropsMock = { 
	handleCloseDeleteModal: jest.fn(), 
	deleteNoteApi: jest.fn(), 
	lessonName: "lesson" 
}

export const addEditModalpropsMock = {
	openDeleteModal: jest.fn(),
	addNotes: jest.fn(),
	handleChangeNotesInput: jest.fn(),
	notesList: { note: "" },
	data: { show: false, type: "Add" },
	updateNoteData: jest.fn(),
	handleCloseAddEditModal: jest.fn(),
}
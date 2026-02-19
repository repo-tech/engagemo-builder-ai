export const tasklist = [
	{
		"id": "139",
		"type": "assignments",
		"attributes": {
			"teacher_classes_id": 106,
			"assignment_name": "assignmentesdfg",
			"start_date": "",
			"end_date": "",
			"start_time": null,
			"end_time": null,
			"teacher_id": 262,
			"assignment_status": "pending",
			"status": "incomplete",
			"details": "",
			"created_at": "2024-03-15T11:21:17.767Z",
			"updated_at": "2024-03-15T11:21:17.767Z",
			"assignment_attachment": null,
			"days_left": 0
		}
	},
]

export const tasklistComplete = [
	{
		"id": "139",
		"type": "assignments",
		"attributes": {
			"teacher_classes_id": 106,
			"assignment_name": "assignmentesdfg",
			"start_date": "",
			"end_date": "",
			"start_time": null,
			"end_time": null,
			"teacher_id": 262,
			"assignment_status": "complete",
			"status": "incomplete",
			"details": "",
			"created_at": "2024-03-15T11:21:17.767Z",
			"updated_at": "2024-03-15T11:21:17.767Z",
			"assignment_attachment": null,
			"days_left": 0
		}
	},
]

export const quizList = [
	{
		"id": "27",
		"type": "quizzes",
		"attributes": {
			"days_left": 8,
			"lessons_id": 59,
			"teacher_classes_id": 49,
			"quiz_name": "Earth test",
			"start_date": "01/04/2024",
			"end_date": "28/04/2024",
			"start_time": "2024-04-01T21:00:00+05:30",
			"end_time": "2024-04-28T22:00:00+05:30",
			"details": "nothignl aeouhn oieghm",
			"quiz_status": "pending",
			"status": "incomplete",
			"add_to_calendar": false,
			"created_at": "2024-04-03T05:42:15.924Z",
			"updated_at": "2024-04-03T05:42:15.924Z",
			"due_date": 24,
			"class_name": "Physics"
		}
	},
	{
		"id": "24",
		"type": "quizzes",
		"attributes": {
			"days_left": 2,
			"lessons_id": 59,
			"teacher_classes_id": 49,
			"quiz_name": "Earth",
			"start_date": "02/01/2024",
			"end_date": "03/02/2024",
			"start_time": "2024-01-02T21:00:00+05:30",
			"end_time": "2024-02-03T22:00:00+05:30",
			"details": "nothignl aeouhn oieghm",
			"quiz_status": null,
			"status": "incomplete",
			"add_to_calendar": false,
			"created_at": "2024-01-03T12:15:48.564Z",
			"updated_at": "2024-01-03T12:15:48.564Z",
			"due_date": 0,
			"class_name": "Physics"
		}
	}
]
export const StudentTaskListPropsMock: any = {
	isBackFromQuiz: false,
    setIsBackFromQuizFalse: jest.fn(),
	getTaskLists: jest.fn(),
	setName: jest.fn(),
	Name: "",
	taskLists: tasklist,
	handlePageChange: jest.fn(),
	page: 1,
	perPage: 1,
	loading: false,
	getQuizelistApiCall: jest.fn(),
	setQuizeName: jest.fn(),
	quizList: quizList,
	handleQuizePageChange: jest.fn(),
	quizName: ""
};
export const AssignmentListPropsMock: any = {
	getTaskLists: jest.fn(),
	taskLists: tasklist,
	handlePageChange: jest.fn(),
	page: 1,
	perPage: 1,
	loading: false,
};
export const AssignmentListCompletePropsMock: any = {
	getTaskLists: jest.fn(),
	taskLists: tasklistComplete,
	handlePageChange: jest.fn(),
	page: 1,
	perPage: 1,
	loading: false,
};
export const getTaskListResponseMock: any =
{
	"data": tasklist,
	"meta": {
		"current_page": 1,
		"total_page": 5,
		"next_page": 2,
		"privacy_page": null,
		"per_page_count": 10
	}
}
export const QuizListPropsMock: any = {
	getQuizelistApiCall: jest.fn(),
	handleQuizePageChange: jest.fn(),
	quizList: quizList,
	page: 1,
	perPage: 1,
	loading: false,
};
export const getQuizeListsResponseMock: any =
{
	"data": quizList,
	"meta": {
		"current_page": 1,
		"total_page": 5,
		"next_page": 2,
		"privacy_page": null,
		"per_page_count": 10
	}
}
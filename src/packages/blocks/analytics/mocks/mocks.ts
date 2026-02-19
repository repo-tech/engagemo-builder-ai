export const TeacherClassListSelectedModalPropsMock: any = {
    falsehandleCloseModal: jest.fn(),
    showReportView: jest.fn(),
    destinationData: {},
	handleCloseModal: jest.fn(),
	internalDate:[
		"2024-09-03T00:00:00.000Z",
		"2024-09-06T23:59:59.999Z"
	  ],
	setInternalDate:jest.fn()
};

export const TeacherClassListSelectedModalPropsMock2: any = {
    falsehandleCloseModal: jest.fn(),
    showReportView: jest.fn(),
    destinationData: {},
	handleCloseModal: jest.fn(),
	internalDate:null,
	setInternalDate:jest.fn()
};

export const TeacherMainPropsMock: any =
{
    navigation: jest.fn(),
    id: "",
    handleClick: jest.fn(),
}
export const summaryReportListPropsMock: any =
{
    summaryReportList: [
        {
            "student_name": "ghv",
            "mcq_marks": 0,
            "total_mcq_marks": 1,
            "open_ended_question": false,
            "polling_question_marks": false,
            "sum_matching_question_marks": 0,
            "total_matching_question_marks": 3,
            "graphic_organisation_marks": 0,
            "total_graphic_organisation": 0,
            "sum_word_cloud": 0
        }
    ]
}
export const data=[ {
		"id": "264",
		"type": "student",
		"attributes": {
			"full_name": "elvish",
			"activated": true,
			"course": "",
			"email": "elvish223@gmail.com",
			"gender": "male",
			"full_phone_number": "919283098740",
			"teacher_id": 262,
			"school_admin": 218,
			"grade_id": "",
			"user_password": "Password@123",
			"account_type": null,
			"updated_at": "2024-03-27T02:24:54.018Z",
			"date_of_birth": null,
			"role": "Student",
			"classes": [
				{
					"id": "49",
					"type": "teacher_class",
					"attributes": {
						"class_name": "Physics",
						"class_code": null,
						"class_status": null,
						"created_at": "2023-11-02T07:26:49.605Z",
						"updated_at": "2023-11-02T07:26:49.627Z",
						"attachment": "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBZlE9IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--041eec73b9ffcb1d94f2e325f5b37787c5821118/image_BgCopy134.png",
						"full_name": null,
						"student_count": null,
						"teacher_id": 262
					}
				},
				{
					"id": "106",
					"type": "teacher_class",
					"attributes": {
						"class_name": "dance",
						"class_code": "296691995640",
						"class_status": "pending",
						"created_at": "2024-03-01T08:58:37.601Z",
						"updated_at": "2024-03-01T08:58:37.660Z",
						"attachment": "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBbFVEIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--aa64352b7c9ec31ec4ea1f84d0c8fd400e8a373d/Join_%20class.png",
						"full_name": null,
						"student_count": null,
						"teacher_id": 262
					}
				},
				{
					"id": "107",
					"type": "teacher_class",
					"attributes": {
						"class_name": "Multimedia Class",
						"class_code": "939187659006",
						"class_status": "pending",
						"created_at": "2024-03-06T12:20:40.129Z",
						"updated_at": "2024-03-06T12:20:40.129Z",
						"attachment": null,
						"full_name": null,
						"student_count": null,
						"teacher_id": 262
					}
				}
			],
			"profile_status": "incomplete",
			"date_created": "02/11/2023"
		}
	}
]
export const TeacherClassStudentsListingPropsMock: any =
{
    handleClick: jest.fn(),
    reportType: "summary",
    studentListData: [],
    handleSearchInput: jest.fn(),
    handleStudentsPageChange: jest.fn(),
    pageLimitStudents: 10,
    pageNoStudents: 3,
    data:data,
	getSummaryReportListDataApicall: jest.fn(),
	getDetailReportListData:jest.fn(),
	handleSelectAll: jest.fn(),
}
export const DownloadModalProps:any={
	handleCloseModal: jest.fn(),
	 csvSucessShow:false, 
	 getExportReportApicall: jest.fn(),
}
export const DetailReportProps:any={
	handleCloseModal: jest.fn(),
	 csvSucessShow:false, 
	 getExportReportApicall: jest.fn(),
	 studentData :data,
	openModal:false,
	handleOpenModal: jest.fn(), 
}

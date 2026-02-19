import { ACTIONS } from "../../../components/src/types";

export const mockAddTextLive = {
  stage: {
    attributes: {
      title: "text",
      description: "text",
      canvas_data: {canvas:{},AddTextCanvas:{}},
    },
  },
};

export const mockMultiMediaLive = {
  stage: {
    id: "622",
    type: "lesson_markup_tool",
    attributes: {
      countdown_timer: null,
      title: "Title",
      lesson_stage_name: "add_multimedia",
      question: null,
      questions: [],
      description: null,
      lesson_stage_id: 411,
      background_image: null,
      stage_number: null,
      videos: null,
      videos_url: ["https://youtu.be/22bLNq6iCjU?si=SWQebBxMPwTdfRgV"],
      images: null,
      pairs: [],
      lessons_id: 296,
    },
  },
};
export const mockMultiMcqLive = {
  stage: {
    attributes: {
      questions: [
        {
          options: [
            {
              order_no: null,
              id: 152,
              answer: "5",
              marked_as_right_answer: true,
              created_at: "2024-02-26T07:19:20.517Z",
              updated_at: "2024-02-26T07:19:20.517Z",
              lesson_mcq_questions_id: 98,
            },
            {
              order_no: null,
              answer: "7",
              lesson_mcq_questions_id: 98,
              id: 153,
              created_at: "2024-02-26T07:19:20.526Z",
              marked_as_right_answer: false,
              updated_at: "2024-02-26T07:19:20.526Z",
            },
          ],
          question: {
            created_at: "2024-02-26T07:19:20.457Z",
            id: 98,
            updated_at: "2024-02-26T07:19:20.473Z",
            question: "3+2=?<br>",
            lesson_markup_tools_id: 780,
          },
          question_background_image:
            "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBdTBDIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--7d7430bc2cf973ebe45cf2a82d21788e6be840f5/assignment_pending.png",
        },
      ],
      stage_number: 1,
      lesson_stage_name: "MCQ",
      images: null,
      question: null,
      countdown_timer: null,
      background_image: null,
      videos: null,
      lesson_stage_id: 582,
      videos_url: [],
      pairs: [],
      title: null,
      lessons_id: 346,
      description: null,
    },
    type: "lesson_markup_tool",
    id: "780",
  },
};
export const liveScreenMock = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.ADD_TEXT,
      title: "text",
      description: "text",
    },
  },
};
export const liveScreenMock2 = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.KWL_CHART,
      title: "text",
      description: "text",
    },
  },
};
export const liveScreenMock3 = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.T_CHART,
      title: "text",
      description: "text",
    },
  },
};
export const liveScreenMock4 = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.WH_CHART,
      title: "text",
      description: "text",
    },
  },
};
export const liveScreenMock5 = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.SEED_DISCUSSION,
      title: "text",
      description: "text",
    },
  },
};
export const liveScreenMock6 = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.VENN_DIAGRAM,
      title: "text",
      description: "text",
      stage_number:"1"
    },
  },
};

export const liveScreenMock7 = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.MULTIMEDIA,
      title: "text",
      description: "text",
    },
  },
};

export const liveScreenMock8 = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.ADD_WORD_CLOUD,
      title: "text",
      description: "text",
      background_image: {
        url: "image",
      },
    },
  },
};
export const liveScreenMock9 = {
  currentStage: {
    attributes: {
      lesson_stage_name: "NA",
      title: "text",
      description: "text",
    },
  },
};

export const liveScreenMock10 = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.MCQ,
      title: "text",
      description: "text",
    },
  },
};

export const liveScreenMock11 = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.OPEN_ENDED_QUESTION,
      title: "text",
      description: "text",
    },
  },
};
export const liveScreenMock12 = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.ADD_MATCHING_Q,
      title: "text",
      description: "text",
    },
  },
};

export const commentsMock = {
  messages: [
    {
      room: "test",
      name: "user",
      message: "text",
      createdAt: { seconds: 1707905585 },
      "attachments":[{"url":"test1.png","fileName":"test1.png"}]
    },
    {
      room: "test",
      name: "user",
      message: "text",
      createdAt: { seconds: 1707905585 },
      "attachments":[{"url":"test1.pdf","fileName":"test1.pdf"}]
    },
  ],
};

export const newMock = {
  'data-test-id': 'live-footer',
  
}
export const liveFooterMock = {
  stages: [
    { id: '373', type: 'quiz_markup_tool',attributes: {
      lesson_stage_name: ACTIONS.ADD_MATCHING_Q,
      title: "text",
      description: "text",
      stage_number:"1",
      countdown_timer:"00:05",
    }, },
  ],
  currentStage: {
    id: '375',
    type: 'quiz_markup_tool',
    attributes: {
      quiz_stage_id: 386,
      quiz_id: 472,
      stage_number: 3,
      point: true,
      double_point: true,
      title: 'Matching Qestion&gt;',
      description: null,
      countdown_timer: null,
      quiz_stage_name: 'matching_question',
      matching_pairs: [],
      questions: [],
      background_image: null,
      images: null,
      videos: null,
      music: null
    }
  },
  nextStage: jest.fn(),
  prevStage: jest.fn(),
  room: 'LIVE_quiz1234',
  role: 'Teacher',
  handleShowResult: jest.fn(),
  isOpenResult: false,
  handleStudentResult: jest.fn(),
  isStudentResult: false,
  isOpenName: false,
  lessonStartTime: '2024-07-31 05:43:38',
  isQuiz: true,
  showQuestion: false,
  startQuiz: true,
  setIsQuizTimedOut: jest.fn().mockImplementation((newValue:boolean)=>newValue)
};

export const liveFooterStage = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.MCQ,
      title: "text",
      description: "text",
      stage_number: "1",
    },
  }
}

export const initQuestionMock = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.KWL_CHART,
      title: "text",
      description: "text",
    },
  },
  setShowQuestion: jest.fn(),
  showQuestion: false,
};

export const questionMock = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.ADD_TEXT,
      title: "text",
      description: "text",
    },
  },
  setShowQuestion: jest.fn(),
  showQuestion: false,
};

export const questionMock2 = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.KWL_CHART,
      title: "text",
      description: "text",
    },
  },
  setShowQuestion: jest.fn(),
  showQuestion: true,
};
export const questionMock3 = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.VENN_DIAGRAM,
      title: "text",
      description: "text",
      stage_number:"1"
    },
  },
  setShowQuestion: jest.fn(),
  showQuestion: true,
};

export const questionMock4 = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.ADD_WORD_CLOUD,
      title: "text",
      description: "text",
    },
  },
  setShowQuestion: jest.fn(),
  showQuestion: true,
};
export const questionMock5 = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.MCQ,
      title: "text",
      description: "text",
    },
  },
  setShowQuestion: jest.fn(),
  showQuestion: true,
};
export const questionMock6 = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.OPEN_ENDED_QUESTION,
      title: "text",
      description: "text",
    },
  },
  setShowQuestion: jest.fn(),
  showQuestion: true,
};
export const questionMock7 = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.ADD_MATCHING_Q,
      title: "text",
      description: "text",
    },
  },
  setShowQuestion: jest.fn(),
  showQuestion: true,
};

export const charQuestionMock = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.KWL_CHART,
      title: "text",
      description: [
        { title: "topic-1", answer: "answer-1" },
        { title: "topic-1", answer: "answer-1" },
        { title: "topic-1", answer: "answer-1" },
      ],
    },
  },
};
export const charQuestionMock2 = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.WH_CHART,
      title: "text",
      description: [
        { title: "topic-1", answer: "answer-1" },
        { title: "topic-1", answer: "answer-1" },
        { title: "topic-1", answer: "answer-1" },
        { title: "topic-1", answer: "answer-1" },
      ],
    },
  },
};

export const vennQuestionMock = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.VENN_DIAGRAM,
      title: "text",
      description: "text",
      stage_number:"1"
    },
  },
};

export const chartLiveMocks = {
  stage: {
    attributes: {
      lesson_stage_name: ACTIONS.VENN_DIAGRAM,
      title: "text",
      description: "text",
      stage_number:"1"
    },
  },
};

export const teacherLiveStreamingMocks = {
  stages: [
    {
      attributes: {
        lesson_stage_name: ACTIONS.ADD_TEXT,
        title: "text",
        description: "text",
      },
    },
    {
      attributes: {
        lesson_stage_name: ACTIONS.ADD_TEXT,
        title: "text",
        description: "text",
      },
    },
  ],
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.VENN_DIAGRAM,
      title: "text",
      description: "text",
      stage_number:"1"
    },
  },
  messages: [
    {
      room: "test",
      name: "user",
      message: "text",
      createdAt: { seconds: 1707905585 },
    },
  ],
  room: "test",
  showQuestion: false,
  prevStage: jest.fn(),
  nextStage: jest.fn(),
  setShowQuestion: jest.fn(),
  participants: [{ name: "Akash", profileImage: undefined }],
  screen:"Lesson",
  setScreen: jest.fn(),
};

export const teacherLiveStreamingMocks1 = {
  stages: [
    {
      attributes: {
        lesson_stage_name: ACTIONS.ADD_TEXT,
        title: "text",
        description: "text",
      },
    },
    {
      attributes: {
        lesson_stage_name: ACTIONS.ADD_TEXT,
        title: "text",
        description: "text",
      },
    },
  ],
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.VENN_DIAGRAM,
      title: "text",
      description: "text",
      stage_number:"1"
    },
  },
  messages: [
    {
      room: "test",
      name: "user",
      message: "text",
      createdAt: { seconds: 1707905585 },
    },
  ],
  room: "test",
  showQuestion: false,
  prevStage: jest.fn(),
  nextStage: jest.fn(),
  setShowQuestion: jest.fn(),
  participants: [{ name: "Akash", profileImage: undefined }],
  screen:"Whiteboard",
  setScreen: jest.fn(),
  isDescHide:false
};

export const getLessonStagesResponseMock = {
  data: [
    {
      attributes: {
        lesson_stage_name: ACTIONS.VENN_DIAGRAM,
        title: "text",
        description: "text",
        lessons_id:"738",
        stage_number:"1"
      },
    },
    {
      attributes: {
        lesson_stage_name: ACTIONS.VENN_DIAGRAM,
        title: "text",
        description: "text",
        lessons_id:"738",
        stage_number:"1"
      },
    },
  ],
  meta: {
    lesson_name: "Lesson",
  },
};

export const wordCloudPropsMock = {
  stage: {
    attributes: {
      lesson_stage_name: ACTIONS.ADD_WORD_CLOUD,
      title: "text",
      description: ["text"],
      background_image: {
        url: "image",
      },
    },
  },
  showQuestion: false,
};
export const wordCloudPropsMock2 = {
  stage: {
    attributes: {
      lesson_stage_name: ACTIONS.ADD_WORD_CLOUD,
      title: "text",
      description: ["text"],
      background_image: {
        url: "image",
      },
    },
  },
  showQuestion: true,
};

export const participantsPropsMock = {
  participants: [{ name: "Akash", profileImage: "image" }],
};

export const wordCloudQuestionPropsMock = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.ADD_WORD_CLOUD,
      title: "text",
      description: ["text"],
    },
  },
};

export const nonSupportedPropsMock = {
  stage: {
    attributes: {
      lesson_stage_name: "NA",
      title: "text",
      description: ["text"],
    },
  },
};

export const chatHeaderPropsMock = {
  handleChatHeaderOption: jest.fn(),
};
export const McqQuestionPropsMock = {
  currentStage: {
    attributes: {
      lessons_id: 631,
      questions: [
        {
          question: {
            updated_at: "2024-03-16T11:14:02.344Z",
            created_at: "2024-03-16T11:14:02.317Z",
            id: 434,
            lesson_markup_tools_id: 2042,
            question: "",
          },
          options: [
            {
              created_at: "2024-03-16T11:14:02.434Z",
              id: 798,
              lesson_mcq_questions_id: 434,
              order_no: null,
              answer: "RR",
              marked_as_right_answer: false,
              updated_at: "2024-03-16T11:14:02.434Z",
            },
            {
              order_no: null,
              marked_as_right_answer: true,
              id: 799,
              lesson_mcq_questions_id: 434,
              answer: "TT",
              created_at: "2024-03-16T11:14:02.766Z",
              updated_at: "2024-03-16T11:14:02.766Z",
            },
            {
              order_no: null,
              created_at: "2024-03-16T11:14:02.778Z",
              id: 800,
              marked_as_right_answer: false,
              lesson_mcq_questions_id: 434,
              answer: "YYY",
              updated_at: "2024-03-16T11:14:02.778Z",
            },
            {
              updated_at: "2024-03-16T11:14:02.792Z",
              answer: "Indiaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
              order_no: null,
              created_at: "2024-03-16T11:14:02.792Z",
              id: 801,
              lesson_mcq_questions_id: 434,
              marked_as_right_answer: false,
            },
          ],
          question_background_image:
            "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBcmNGIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--308eeae8b0a1e8aadb22fcdb6852a2c1389af082/Screenshot%20from%202024-01-05%2012-23-31(1).png",
        },
      ],
      title: null,
      pairs: [],
      updated_at: "2024-03-16T11:14:02.303Z",
      question: null,
      description: null,
      images: null,
      videos_url: [],
      background_image: null,
      stage_number: 1,
      countdown_timer: null,
      lesson_stage_id: 1975,
      created_at: "2024-03-16T11:14:02.303Z",
      lesson_stage_name: "MCQ",
      videos: null,
    },
    type: "lesson_markup_tool",
    id: "2042",
  },
};

export const OpenEndedQuestionPropsMock = {
  currentStage: {
    attributes: {
      title: "text",
    },
  },
};
export const MacthingQuestionPropsMock = {
  currentStage: {
    attributes: {
      title: "text",
      pairs: [
        { pair_question: "question 1", pair_answer: "answer 1" },
        { pair_question: "question 1", pair_answer: "answer 1" },
      ],
    },
  },
};

export const getLessonSubStagesResponseMock = {
  "data": [
    {
      "id": "2721",
      "type": "lesson_markup_tool",
      "attributes": {
        "lesson_stage_id": 2738,
        "lessons_id": 785,
        "stage_number": "1",
        "title": "test sub stage lie stream",
        "question": null,
        "videos_url": [],
        "description": [
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the "
        ],
        "canvas_data": null,
        "countdown_timer": null,
        "lesson_stage_name": "add_text",
        "pairs": [],
        "questions": [],
        "background_image": null,
        "images": null,
        "videos": null,
        "created_at": "2024-04-26T07:05:51.010Z",
        "updated_at": "2024-04-26T07:05:51.010Z"
      }
    },
    {
      "id": "2722",
      "type": "lesson_markup_tool",
      "attributes": {
        "lesson_stage_id": 2739,
        "lessons_id": 785,
        "stage_number": "1A",
        "title": "substage 1A",
        "question": null,
        "videos_url": [],
        "description": "",
        "canvas_data": null,
        "countdown_timer": null,
        "lesson_stage_name": "open_ended_question",
        "pairs": [],
        "questions": [],
        "background_image": null,
        "images": null,
        "videos": null,
        "created_at": "2024-04-26T07:06:13.138Z",
        "updated_at": "2024-04-26T07:06:13.138Z"
      }
    },
    {
      "id": "2723",
      "type": "lesson_markup_tool",
      "attributes": {
        "lesson_stage_id": 2740,
        "lessons_id": 785,
        "stage_number": "1B",
        "title": null,
        "question": null,
        "videos_url": [],
        "description": null,
        "canvas_data": null,
        "countdown_timer": null,
        "lesson_stage_name": "MCQ",
        "pairs": [],
        "questions": [
          {
            "question": {
              "id": 542,
              "lesson_markup_tools_id": 2723,
              "question": "substage 1B",
              "created_at": "2024-04-26T07:06:51.860Z",
              "updated_at": "2024-04-26T07:06:51.860Z"
            },
            "question_background_image": null,
            "options": [
              {
                "id": 1025,
                "lesson_mcq_questions_id": 542,
                "answer": "test1",
                "marked_as_right_answer": false,
                "created_at": "2024-04-26T07:06:51.890Z",
                "updated_at": "2024-04-26T07:06:51.890Z",
                "order_no": null
              },
              {
                "id": 1026,
                "lesson_mcq_questions_id": 542,
                "answer": "test2",
                "marked_as_right_answer": true,
                "created_at": "2024-04-26T07:06:51.901Z",
                "updated_at": "2024-04-26T07:06:51.901Z",
                "order_no": null
              }
            ]
          }
        ],
        "background_image": null,
        "images": null,
        "videos": null,
        "created_at": "2024-04-26T07:06:51.853Z",
        "updated_at": "2024-04-26T07:06:51.853Z"
      }
    },
    {
      "id": "2724",
      "type": "lesson_markup_tool",
      "attributes": {
        "lesson_stage_id": 2741,
        "lessons_id": 785,
        "stage_number": "2",
        "title": "main stage 2",
        "question": null,
        "videos_url": [],
        "description": [
          "main stage 2"
        ],
        "canvas_data": null,
        "countdown_timer": null,
        "lesson_stage_name": "add_text",
        "pairs": [],
        "questions": [],
        "background_image": null,
        "images": null,
        "videos": null,
        "created_at": "2024-04-26T07:07:12.131Z",
        "updated_at": "2024-04-26T07:07:12.131Z"
      }
    }
  ]
}

export const getChartResponseMock = {
	"data": [
		{
			"id": "3886",
			"type": "lesson_markup_tool",
			"attributes": {
				"lesson_stage_id": 3968,
				"lessons_id": 1156,
				"stage_number": "1",
				"title": "venn 1",
				"question": "vennn<br>",
				"videos_url": [],
				"description": [
					{
						"topic": ""
					},
					{
						"topic": ""
					},
					{
						"topic": ""
					}
				],
				"canvas_data": null,
				"countdown_timer": null,
				"lesson_stage_name": "venn_diagram",
				"pairs": [],
				"questions": [],
				"background_image": null,
				"images": null,
				"videos": null,
				"audios": null,
				"created_at": "2024-05-20T12:21:21.849Z",
				"updated_at": "2024-05-20T12:21:21.849Z"
			}
		},
		{
			"id": "3887",
			"type": "lesson_markup_tool",
			"attributes": {
				"lesson_stage_id": 3969,
				"lessons_id": 1156,
				"stage_number": "2",
				"title": "kwll",
				"question": "kwl ins<br>",
				"videos_url": [],
				"description": [
					{
						"topic": "kwl1",
						"answer": ""
					},
					{
						"topic": "kwl2",
						"answer": ""
					},
					{
						"topic": "kwl4",
						"answer": ""
					}
				],
				"canvas_data": null,
				"countdown_timer": null,
				"lesson_stage_name": "kwl_chart",
				"pairs": [],
				"questions": [],
				"background_image": null,
				"images": null,
				"videos": null,
				"audios": null,
				"created_at": "2024-05-20T12:21:50.138Z",
				"updated_at": "2024-05-20T12:21:50.138Z"
			}
		}
	]
}

export const getWordCloudResponseMock = {
	"data": [
		{
      "id": "3920",
      "type": "lesson_markup_tool",
      "attributes": {
        "lesson_stage_id": 4005,
        "lessons_id": 1180,
        "stage_number": "1",
        "title": "word cloud testinggggggg",
        "question": null,
        "videos_url": [],
        "description": [
          {
            "answer1": ""
          },
          {
            "answer2": ""
          },
          {
            "answer3": ""
          },
          {
            "answer4": ""
          }
        ],
        "canvas_data": null,
        "countdown_timer": null,
        "lesson_stage_name": "add_word_cloud",
        "pairs": [],
        "questions": [],
        "background_image": {
          url: "image",
        },
        "images": null,
        "videos": null,
        "audios": null,
        "created_at": "2024-05-21T12:28:39.680Z",
        "updated_at": "2024-05-21T12:28:39.680Z"
      }
    }
	]
}
export const getPollingResponseMock={
	"data": [
    {
      "id": "3974",
      "type": "lesson_markup_tool",
      "attributes": {
        "lesson_stage_id": 4069,
        "lessons_id": 1198,
        "stage_number": "10",
        "title": null,
        "question": null,
        "videos_url": [],
        "description": null,
        "canvas_data": null,
        "countdown_timer": null,
        "lesson_stage_name": "polling_question",
        "pairs": [],
        "questions": [
          {
            "question": {
              "id": 988,
              "lesson_markup_tools_id": 3974,
              "question": "Polling main eed College ranked in the bottom 6% of four year colleges nationwide in \r\nthe Brookings Institution's rating of U.S. colleges by incremental \r\nimpact on alumni earnings 10 years post-enrollment",
              "created_at": "2024-05-22T11:10:34.073Z",
              "updated_at": "2024-05-22T11:10:34.073Z"
            },
            "question_background_image": null,
            "options": [
              {
                "id": 2034,
                "lesson_mcq_questions_id": 988,
                "answer": ".S. colleges by incremental impact on alumni earnings 10 years post-enrollment",
                "marked_as_right_answer": null,
                "created_at": "2024-05-22T11:10:34.080Z",
                "updated_at": "2024-05-22T11:10:34.080Z",
                "order_no": null
              },
              {
                "id": 2035,
                "lesson_mcq_questions_id": 988,
                "answer": "eed College ranked in the bottom 6% of four year colleges nationwide in the Brookings Institution's rating of Ueed College ranked in the bottom 6% of four year colleges nationwide in the Brookings Institution's rating of U",
                "marked_as_right_answer": null,
                "created_at": "2024-05-22T11:10:34.084Z",
                "updated_at": "2024-05-22T11:10:34.084Z",
                "order_no": null
              },
              {
                "id": 2036,
                "lesson_mcq_questions_id": 988,
                "answer": "eed College ranked in the bottom 6% of fouide in the Brookings Institution's rating of U",
                "marked_as_right_answer": null,
                "created_at": "2024-05-22T11:10:34.088Z",
                "updated_at": "2024-05-22T11:10:34.088Z",
                "order_no": null
              },
              {
                "id": 2037,
                "lesson_mcq_questions_id": 988,
                "answer": "r year colleges nationw",
                "marked_as_right_answer": null,
                "created_at": "2024-05-22T11:10:34.092Z",
                "updated_at": "2024-05-22T11:10:34.092Z",
                "order_no": null
              }
            ]
          }
        ],
        "background_image": null,
        "images": null,
        "videos": null,
        "audios": null,
        "created_at": "2024-05-22T11:10:34.067Z",
        "updated_at": "2024-05-22T11:10:34.067Z"
      }
    }
  
	]
}

export const getOpenEndedResponseMock = {
  "data": [
    {
        "id": "3976",
        "type": "lesson_markup_tool",
        "attributes": {
          "lesson_stage_id": 4071,
          "lessons_id": 1198,
          "stage_number": "12",
          "title": "Open ended in main stage :: endowment had declined from $455 million in June 2007 to $311 million in June endowment had declined from $455 million in June 2007 to $311 million in June ",
          "question": null,
          "videos_url": [],
          "description": "",
          "canvas_data": null,
          "countdown_timer": null,
          "lesson_stage_name": "open_ended_question",
          "pairs": [],
          "questions": [],
          "background_image": null,
          "images": null,
          "videos": null,
          "audios": null,
          "created_at": "2024-05-22T11:13:24.851Z",
          "updated_at": "2024-05-22T11:13:24.851Z"
        }
    }
	]
}

export const getMatchingQResponseMock={
  "data": [
    {
      "id": "4061",
      "type": "lesson_markup_tool",
      "attributes": {
        "lesson_stage_id": 4162,
        "lessons_id": 1259,
        "stage_number": "1",
        "title": "macthing testing",
        "question": null,
        "videos_url": [],
        "description": null,
        "canvas_data": null,
        "countdown_timer": null,
        "lesson_stage_name": "matching_question",
        "pairs": [
          {
            "id": 1200,
            "pair_question": "aa",
            "pair_answer": "aaa",
            "pair_correct_answer": "aaa",
            "order_no": 1,
            "lesson_markup_tools_id": 4061,
            "created_at": "2024-05-25T04:26:51.698Z",
            "updated_at": "2024-05-25T04:26:51.698Z",
            "quiz_markup_tools_id": null,
            "assignment_markup_tools_id": null
          },
          {
            "id": 1201,
            "pair_question": "ss",
            "pair_answer": "ddddd",
            "pair_correct_answer": "ddddd",
            "order_no": 2,
            "lesson_markup_tools_id": 4061,
            "created_at": "2024-05-25T04:26:51.707Z",
            "updated_at": "2024-05-25T04:26:51.707Z",
            "quiz_markup_tools_id": null,
            "assignment_markup_tools_id": null
          }
        ],
        "questions": [],
        "background_image": null,
        "images": null,
        "videos": null,
        "audios": null,
        "created_at": "2024-05-25T04:26:51.686Z",
        "updated_at": "2024-05-25T04:26:51.686Z"
      }
    }
  ],
}

export const getMCQResponseMock=
  
  {
    "data": [
        {
          "id": "4308",
          "type": "lesson_markup_tool",
          "attributes": {
            "lesson_stage_id": 4419,
            "lessons_id": 1366,
            "stage_number": "1",
            "title": null,
            "question": null,
            "videos_url": [],
            "description": null,
            "canvas_data": null,
            "countdown_timer": null,
            "lesson_stage_name": "MCQ",
            "pairs": [],
            "questions": [
              {
                "question": {
                  "id": 1283,
                  "lesson_markup_tools_id": 4308,
                  "question": "MCQQ main question",
                  "created_at": "2024-05-29T06:58:47.162Z",
                  "updated_at": "2024-05-29T06:58:47.162Z"
                },
                "question_background_image": null,
                "options": [
                  {
                    "id": 2474,
                    "lesson_mcq_questions_id": 1283,
                    "answer": "aa",
                    "marked_as_right_answer": false,
                    "created_at": "2024-05-29T06:58:47.178Z",
                    "updated_at": "2024-05-29T06:58:47.178Z",
                    "order_no": null
                  },
                  {
                    "id": 2475,
                    "lesson_mcq_questions_id": 1283,
                    "answer": "eee",
                    "marked_as_right_answer": true,
                    "created_at": "2024-05-29T06:58:47.189Z",
                    "updated_at": "2024-05-29T06:58:47.189Z",
                    "order_no": null
                  },
                  {
                    "id": 2476,
                    "lesson_mcq_questions_id": 1283,
                    "answer": "test",
                    "marked_as_right_answer": false,
                    "created_at": "2024-05-29T06:58:47.198Z",
                    "updated_at": "2024-05-29T06:58:47.198Z",
                    "order_no": null
                  }
                ]
              }
            ],
            "background_image": null,
            "images": null,
            "videos": null,
            "audios": null,
            "created_at": "2024-05-29T06:58:47.155Z",
            "updated_at": "2024-05-29T06:58:47.155Z"
          }
        }
      ],  
      "meta": {
        "lesson_name": "main mcq",
        "class_name": "test"
      }
    }

export const getMultimediaResponseMock=
{
  "data": [
    {
      "id": "7036",
      "type": "lesson_markup_tool",
      "attributes": {
        "lesson_stage_id": 7342,
        "lessons_id": 2622,
        "stage_number": "2",
        "title": "multimedia",
        "question": null,
        "videos_url": [
          null
        ],
        "description": null,
        "canvas_data": null,
        "countdown_timer": null,
        "lesson_stage_name": "add_multimedia",
        "pairs": [],
        "questions": [],
        "background_image": null,
        "images": [
          {
            "id": 2357,
            "url": "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBckFJIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--1944fe88d1f81504dcbe7d62f355c2df1ed8bea8/file_example_MP3_700KB.mp3"
          }
        ],
        "videos": null,
        "audios": null,
        "created_at": "2024-07-09T04:58:53.388Z",
        "updated_at": "2024-07-09T04:58:53.476Z"
      }
    }
    ],  
    "meta": {
      "lesson_name": "main mcq",
      "class_name": "test"
    }
  }
export const getQuizStagesResponseMock = 
{
  "data": [
    {
      "id": "373",
      "type": "quiz_markup_tool",
      "attributes": {
        "quiz_stage_id": 384,
        "quiz_id": 472,
        "stage_number": 1,
        "point": false,
        "double_point": false,
        "title": null,
        "description": null,
        "countdown_timer": "00:00",
        "quiz_stage_name": "MCQ",
        "matching_pairs": [],
        "questions": [
          {
            "question": {
              "id": 1376,
              "lesson_markup_tools_id": 373,
              "question": "MCQ: who will win the election?",
              "created_at": "2024-06-03T07:23:31.999Z",
              "updated_at": "2024-06-03T07:23:31.999Z"
            },
            "question_background_image": null,
            "options": [
              {
                "id": 2663,
                "lesson_mcq_questions_id": 1376,
                "answer": "BJP",
                "marked_as_right_answer": false,
                "created_at": "2024-06-03T07:23:32.014Z",
                "updated_at": "2024-06-03T07:23:32.014Z",
                "order_no": null
              },
              {
                "id": 2664,
                "lesson_mcq_questions_id": 1376,
                "answer": "congresss",
                "marked_as_right_answer": false,
                "created_at": "2024-06-03T07:23:32.021Z",
                "updated_at": "2024-06-03T07:23:32.021Z",
                "order_no": null
              },
              {
                "id": 2665,
                "lesson_mcq_questions_id": 1376,
                "answer": "AAP",
                "marked_as_right_answer": false,
                "created_at": "2024-06-03T07:23:32.029Z",
                "updated_at": "2024-06-03T07:23:32.029Z",
                "order_no": null
              },
              {
                "id": 2666,
                "lesson_mcq_questions_id": 1376,
                "answer": "No one",
                "marked_as_right_answer": true,
                "created_at": "2024-06-03T07:23:32.037Z",
                "updated_at": "2024-06-03T07:23:32.037Z",
                "order_no": null
              }
            ]
          }
        ],
        "background_image": null,
        "images": null,
        "videos": null,
        "music": null
      }
    },
    {
      "id": "374",
      "type": "quiz_markup_tool",
      "attributes": {
        "quiz_stage_id": 385,
        "quiz_id": 472,
        "stage_number": 2,
        "point": false,
        "double_point": false,
        "title": null,
        "description": null,
        "countdown_timer": "00:00",
        "quiz_stage_name": "polling_question",
        "matching_pairs": [],
        "questions": [
          {
            "question": {
              "id": 1377,
              "lesson_markup_tools_id": 374,
              "question": "POllllllllin question",
              "created_at": "2024-06-03T07:24:05.111Z",
              "updated_at": "2024-06-03T07:24:05.111Z"
            },
            "question_background_image": null,
            "options": [
              {
                "id": 2667,
                "lesson_mcq_questions_id": 1377,
                "answer": "testing11111111111111",
                "marked_as_right_answer": null,
                "created_at": "2024-06-03T07:24:05.118Z",
                "updated_at": "2024-06-03T07:24:05.118Z",
                "order_no": null
              },
              {
                "id": 2668,
                "lesson_mcq_questions_id": 1377,
                "answer": "pollllllllllllllllllingggggggg",
                "marked_as_right_answer": null,
                "created_at": "2024-06-03T07:24:05.122Z",
                "updated_at": "2024-06-03T07:24:05.122Z",
                "order_no": null
              },
              {
                "id": 2669,
                "lesson_mcq_questions_id": 1377,
                "answer": "wwwwwwwwwwwwwwwwwwwwwww",
                "marked_as_right_answer": null,
                "created_at": "2024-06-03T07:24:05.126Z",
                "updated_at": "2024-06-03T07:24:05.126Z",
                "order_no": null
              }
            ]
          }
        ],
        "background_image": null,
        "images": null,
        "videos": null,
        "music": null
      }
    },
    {
      "id": "375",
      "type": "quiz_markup_tool",
      "attributes": {
        "quiz_stage_id": 386,
        "quiz_id": 472,
        "stage_number": 3,
        "point": true,
        "double_point": true,
        "title": "Matching Qestion&gt;",
        "description": null,
        "countdown_timer": null,
        "quiz_stage_name": "matching_question",
        "matching_pairs": [
          {
            "id": 1411,
            "pair_question": "1+1",
            "pair_answer": "2",
            "pair_correct_answer": "2",
            "order_no": 1,
            "lesson_markup_tools_id": null,
            "created_at": "2024-06-03T07:24:37.172Z",
            "updated_at": "2024-06-03T07:24:37.172Z",
            "quiz_markup_tools_id": 375,
            "assignment_markup_tools_id": null
          },
          {
            "id": 1412,
            "pair_question": "2+2",
            "pair_answer": "4",
            "pair_correct_answer": "4",
            "order_no": 2,
            "lesson_markup_tools_id": null,
            "created_at": "2024-06-03T07:24:37.179Z",
            "updated_at": "2024-06-03T07:24:37.179Z",
            "quiz_markup_tools_id": 375,
            "assignment_markup_tools_id": null
          },
          {
            "id": 1413,
            "pair_question": "3+3",
            "pair_answer": "6",
            "pair_correct_answer": "6",
            "order_no": 3,
            "lesson_markup_tools_id": null,
            "created_at": "2024-06-03T07:24:37.185Z",
            "updated_at": "2024-06-03T07:24:37.185Z",
            "quiz_markup_tools_id": 375,
            "assignment_markup_tools_id": null
          }
        ],
        "questions": [],
        "background_image": null,
        "images": null,
        "videos": null,
        "music": null
      }
    },
    {
      "id": "376",
      "type": "quiz_markup_tool",
      "attributes": {
        "quiz_stage_id": 387,
        "quiz_id": 472,
        "stage_number": 4,
        "point": true,
        "double_point": true,
        "title": "OPen ended question",
        "description": null,
        "countdown_timer": null,
        "quiz_stage_name": "open_ended_question",
        "matching_pairs": [],
        "questions": [],
        "background_image": null,
        "images": null,
        "videos": null,
        "music": null
      }
    }
  ],
  "meta": {
    "quiz_name": "Perfect Quiz",
    "class_name": "BxBlockContentManagement::Quiz",
    "is_music":true
  }
}
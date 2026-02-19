import { ACTIONS, COURSES_PAGES } from "../../../components/src/types";

export const addTextPropsMock = {
  selectedStage: {
    id: 1,
    title: "Title",
    count: 1,
    attributes: {
      description: ["Hello"],
    },
  },
};
export const mockPollState={
  id: 1,
  title: "Title",
  stageNumber: 1,
  stageType: "MCQ",
  attributes: {
    title: "Title",
    stage_number: 1,
    lesson_stage_name: "MCQ",
    questions: [
      {
        question: {
          id: 13,
          lesson_markup_tools_id: 674,
          question: '2+2=5',
          created_at: '2024-02-22T11:06:09.312Z',
          updated_at: '2024-02-22T11:06:09.312Z'
        },
        question_background_image: "imageUrl",
        options: [
          {
            id: 25,
            lesson_mcq_questions_id: 13,
            answer: 'true',
            created_at: '2024-02-22T11:06:09.350Z',
            updated_at: '2024-02-22T11:06:09.350Z',
            order_no: null
          },
          {
            id: 26,
            lesson_mcq_questions_id: 13,
            answer: 'false',
            created_at: '2024-02-22T11:06:09.358Z',
            updated_at: '2024-02-22T11:06:09.358Z',
            order_no: null
          }
        ]
      },
      {
        question: {
          id: 14,
          lesson_markup_tools_id: 674,
          question: '10+10=20',
          created_at: '2024-02-22T11:06:09.364Z',
          updated_at: '2024-02-22T11:06:09.364Z'
        },
        question_background_image: null,
        options: [
          {
            id: 27,
            lesson_mcq_questions_id: 14,
            answer: 'true',
            created_at: '2024-02-22T11:06:09.381Z',
            updated_at: '2024-02-22T11:06:09.381Z',
            order_no: null
          },
          {
            id: 28,
            lesson_mcq_questions_id: 14,
            answer: 'false',
            created_at: '2024-02-22T11:06:09.396Z',
            updated_at: '2024-02-22T11:06:09.396Z',
            order_no: null
          }
        ]
      }
    ],
  },
  multiple:false
}

export const editLayoutPropsMock = {
  addTextStage: jest.fn(),
  action: ACTIONS.ADD_TEXT,
  redirectToDashboard: jest.fn(),
  addChartStage: jest.fn(),
  lessonName: "Lesson 1",
  setTitle: jest.fn(),
  title: "",
  setAddTextState: jest.fn(),
  addTextState: "",
  chartState: { question: "", description: [...Array(2)] },
  setChartState: jest.fn(),
  updateMultiMediaStage: jest.fn(),
  selectedView: COURSES_PAGES.LESSON,
  matchSetState:{checkedA:false,
  checkedB:false,checkedC:false},
  pollState:mockPollState
};

export const editSecondLayoutPropsMock = {
  action: "IMPORT",
  assignmentData : {
    data: {
      attributes: {
        description: 'Assignment description',
        lesson_stage_name: 'add_text', 
      }
    }
  },
  showInputPreview:jest.fn(),
  addTextStage: jest.fn(),
  redirectToDashboard: jest.fn(),
  addChartStage: jest.fn(),
  lessonName: "Lesson 1",
  setTitle: jest.fn(),
  title: "",
  setAddTextState: jest.fn(),
  addTextState: "",
  chartState: { question: "", description: [{topic:"topic-heading-"}], },
  setChartState: jest.fn(),
  updateMultiMediaStage: jest.fn(),
  selectedView: COURSES_PAGES.LESSON,
};


export const editChartLayoutPropsMock = {
  action: "IMPORT",
  assignmentData : {
    data: {
      attributes: {
        description: 'Assignment description',
        lesson_stage_name: "kwl_chart", 
      }
    }
  },
  showInputPreview:jest.fn(),
  addTextStage: jest.fn(),
  redirectToDashboard: jest.fn(),
  addChartStage: jest.fn(),
  lessonName: "Lesson 1",
  setTitle: jest.fn(),
  title: "",
  setAddTextState: jest.fn(),
  addTextState: "",
  chartState: { question: "", description: [{topic:"topic-heading-",answer:"topic"}] },
  setChartState: jest.fn(),
  updateMultiMediaStage: jest.fn(),
  selectedView: COURSES_PAGES.LESSON,
};

export const editVennLayoutPropsMock = {
  action: "IMPORT",
  assignmentData : {
    data: {
      attributes: {
        description: "Assignment description",
        lesson_stage_name: "venn_diagram", 
      }
    }
  },
  vennState:{question:"venn"},
  showInputPreview:jest.fn(),
  addTextStage: jest.fn(),
  redirectToDashboard: jest.fn(),
  addChartStage: jest.fn(),
  lessonName: "Lesson 1",
  setTitle: jest.fn(),
  title: "",
  setAddTextState: jest.fn(),
  addTextState: "",
  chartState: { question: "", description: [...Array(2)] },
  setChartState: jest.fn(),
  updateMultiMediaStage: jest.fn(),
  selectedView: COURSES_PAGES.LESSON,
};


export const editPollLayoutPropsMock = {
  action: "IMPORT",
  assignmentData : {
    data: {
      attributes: {
        "lesson_stage_id": 5447,
        "lessons_id": 2051,
        "stage_number": "1",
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
              "id": 1782,
              "lesson_markup_tools_id": 5197,
              "question": "POLLING",
              "created_at": "2024-06-24T12:23:40.539Z",
              "updated_at": "2024-06-24T12:23:40.539Z"
            },
            "question_background_image": null,
            "options": [
              {
                "id": 3420,
                "lesson_mcq_questions_id": 1782,
                "answer": "1",
                "marked_as_right_answer": null,
                "created_at": "2024-06-24T12:23:40.580Z",
                "updated_at": "2024-06-24T12:23:40.580Z",
                "order_no": null
              },
              {
                "id": 3421,
                "lesson_mcq_questions_id": 1782,
                "answer": "2",
                "marked_as_right_answer": null,
                "created_at": "2024-06-24T12:23:40.590Z",
                "updated_at": "2024-06-24T12:23:40.590Z",
                "order_no": null
              }
            ]
          }
        ],
        "background_image": null,
        "images": null,
        "videos": "abc.mp4",
        "audios": null,
        "created_at": "2024-06-24T12:23:40.514Z",
        "updated_at": "2024-06-24T12:23:40.514Z"
      
      }
    }
  },
  setOptions:jest.fn(),
  showInputPreview:jest.fn(),
  addTextStage: jest.fn(),
  options:[ {id: 2,
    text: 4}],
  redirectToDashboard: jest.fn(),
  addChartStage: jest.fn(),
  lessonName: "Lesson 1",
  setTitle: jest.fn(),
  title: "",
  setAddTextState: jest.fn(),
  addTextState: "",
  chartState: { question: "", description: [...Array(2)] },
  setChartState: jest.fn(),
  updateMultiMediaStage: jest.fn(),
  selectedView: COURSES_PAGES.LESSON,
};

export const editPollwithoutstagePropsMock = {
  action: "IMPORT",
  assignmentData : {
    data: {
      attributes: {
        "lesson_stage_id": 5447,
        "lessons_id": 2051,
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
              "id": 1782,
              "lesson_markup_tools_id": 5197,
              "question": "POLLING",
              "created_at": "2024-06-24T12:23:40.539Z",
              "updated_at": "2024-06-24T12:23:40.539Z"
            },
            "question_background_image": null,
            "options": [
              {
                "id": 3420,
                "lesson_mcq_questions_id": 1782,
                "answer": "1",
                "marked_as_right_answer": null,
                "created_at": "2024-06-24T12:23:40.580Z",
                "updated_at": "2024-06-24T12:23:40.580Z",
                "order_no": null
              },
              {
                "id": 3421,
                "lesson_mcq_questions_id": 1782,
                "answer": "2",
                "marked_as_right_answer": null,
                "created_at": "2024-06-24T12:23:40.590Z",
                "updated_at": "2024-06-24T12:23:40.590Z",
                "order_no": null
              }
            ]
          }
        ],
        "background_image": null,
        "images": null,
        "videos": "abc.mp4",
        "audios": null,
        "created_at": "2024-06-24T12:23:40.514Z",
        "updated_at": "2024-06-24T12:23:40.514Z"
      
      }
    }
  },
  setOptions:jest.fn(),
  showInputPreview:jest.fn(),
  addTextStage: jest.fn(),
  options:[ {id: 2,
    text: 4}],
  redirectToDashboard: jest.fn(),
  addChartStage: jest.fn(),
  lessonName: "Lesson 1",
  setTitle: jest.fn(),
  title: "",
  setAddTextState: jest.fn(),
  addTextState: "",
  chartState: { question: "", description: [...Array(2)] },
  setChartState: jest.fn(),
  updateMultiMediaStage: jest.fn(),
  selectedView: COURSES_PAGES.LESSON,
};



export const editwithoutPollLayoutPropsMock = {
  action: "IMPORT",
  assignmentData : {
    data: {
      attributes: {
        "lesson_stage_id": 5447,
        "lessons_id": 2051,
        "stage_number": "1",
        "title": null,
        "question": null,
        "videos_url": [],
        "description": null,
        "canvas_data": null,
        "countdown_timer": null,
        "lesson_stage_name": "mcq",
        "pairs": [
          {
            "id": 1820,
            "pair_question": "1",
            "pair_answer": "2",
            "pair_correct_answer": "2",
            "order_no": 1,
            "lesson_markup_tools_id": null,
            "created_at": "2024-06-25T09:08:39.797Z",
            "updated_at": "2024-06-25T09:08:39.797Z",
            "quiz_markup_tools_id": 792,
            "assignment_markup_tools_id": null
          },
          {
            "id": 1821,
            "pair_question": "3",
            "pair_answer": "4",
            "pair_correct_answer": "4",
            "order_no": 2,
            "lesson_markup_tools_id": null,
            "created_at": "2024-06-25T09:08:39.807Z",
            "updated_at": "2024-06-25T09:08:39.807Z",
            "quiz_markup_tools_id": 792,
            "assignment_markup_tools_id": null
          }
        ],
        "questions": [
          {
            "question": {
              "id": 1782,
              "lesson_markup_tools_id": 5197,
              "question": "POLLING",
              "created_at": "2024-06-24T12:23:40.539Z",
              "updated_at": "2024-06-24T12:23:40.539Z"
            },
            "question_background_image": null,
            "options": [
              {
                "id": 3420,
                "lesson_mcq_questions_id": 1782,
                "answer": "1",
                "marked_as_right_answer": null,
                "created_at": "2024-06-24T12:23:40.580Z",
                "updated_at": "2024-06-24T12:23:40.580Z",
                "order_no": null
              },
              {
                "id": 3421,
                "lesson_mcq_questions_id": 1782,
                "answer": "2",
                "marked_as_right_answer": null,
                "created_at": "2024-06-24T12:23:40.590Z",
                "updated_at": "2024-06-24T12:23:40.590Z",
                "order_no": null
              }
            ]
          }
        ],
        "background_image": null,
        "images": null,
        "videos": "abc.mp4",
        "audios": null,
        "created_at": "2024-06-24T12:23:40.514Z",
        "updated_at": "2024-06-24T12:23:40.514Z"
      
      }
    }
  },
  setOptions:jest.fn(),
  showInputPreview:jest.fn(),
  addTextStage: jest.fn(),
  options:[ {id: 2,
    text: 4}],
  redirectToDashboard: jest.fn(),
  addChartStage: jest.fn(),
  lessonName: "Lesson 1",
  setTitle: jest.fn(),
  title: "",
  setAddTextState: jest.fn(),
  addTextState: "",
  chartState: { question: "", description: [...Array(2)] },
  setChartState: jest.fn(),
  updateMultiMediaStage: jest.fn(),
  selectedView: COURSES_PAGES.LESSON,
};

export const editMatchmock = {
  action: "IMPORT",
  assignmentData : {
    data: {
      attributes: {
        pairs: [
          {
            id: 1,
            pair_question: "4",
            pair_answer: "5",
            order_no: 1
          },
          {
            id: 1823,
            pair_question: "3",
            pair_answer: "4",
            order_no: 2,
          }
        ],   
      }
    }
  },
  setOptions:jest.fn(),
  showInputPreview:jest.fn(),
  addTextStage: jest.fn(),
  options:[ {id: 2,
    text: 4}],
  redirectToDashboard: jest.fn(),
  addChartStage: jest.fn(),
  lessonName: "Lesson 1",
  setTitle: jest.fn(),
  title: "",
  setAddTextState: jest.fn(),
  addTextState: "",
  chartState: { question: "", description: [...Array(2)] },
  setChartState: jest.fn(),
  updateMultiMediaStage: jest.fn(),
  selectedView: COURSES_PAGES.LESSON,
}


export const editOpenEndedmock = {
  action: "IMPORT",
  showInputPreview:jest.fn(),
    assignmentData : {
    data: {
      attributes: {
        "lesson_stage_id": 5500,
        "lessons_id": 2078,
        "stage_number": "1",
        "title": "OpenEnded",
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
        "created_at": "2024-06-25T10:02:26.398Z",
        "updated_at": "2024-06-25T10:02:26.398Z"  
      }
    }
  },
  addOpenEndedTextState:jest.fn(),
  selectedView: COURSES_PAGES.LESSON,
}


export const editMultimediadmock = {
  action: "IMPORT",
  showInputPreview:jest.fn(),
    assignmentData : {
    data: {
      attributes: {
        images:[{
          id:1,
          url:"https/image"
        }],   
      }
    }
  },
  addOpenEndedTextState:jest.fn(),
  selectedView: COURSES_PAGES.LESSON,
}


export const editLessonMatch = {
  assignmentData : {
    data: {
      attributes: {
        "data": {
          "id": "5198",
          "type": "lesson_markup_tool",
          "attributes": {
            "lesson_stage_id": 5448,
            "lessons_id": 2051,
            "stage_number": "2",
            "title": "Matcgh",
            "question": null,
            "videos_url": [],
            "description": null,
            "canvas_data": null,
            "countdown_timer": null,
            "lesson_stage_name": "matching_question",
            "pairs": [
              {
                "id": 1801,
                "pair_question": "1",
                "pair_answer": "2",
                "pair_correct_answer": "2",
                "order_no": 1,
                "lesson_markup_tools_id": 5198,
                "created_at": "2024-06-24T12:38:47.273Z",
                "updated_at": "2024-06-24T12:38:47.273Z",
                "quiz_markup_tools_id": null,
                "assignment_markup_tools_id": null
              },
              {
                "id": 1802,
                "pair_question": "3",
                "pair_answer": "4",
                "pair_correct_answer": "4",
                "order_no": 2,
                "lesson_markup_tools_id": 5198,
                "created_at": "2024-06-24T12:38:47.281Z",
                "updated_at": "2024-06-24T12:38:47.281Z",
                "quiz_markup_tools_id": null,
                "assignment_markup_tools_id": null
              },
              {
                "id": 1803,
                "pair_question": "5",
                "pair_answer": "6",
                "pair_correct_answer": "6",
                "order_no": 3,
                "lesson_markup_tools_id": 5198,
                "created_at": "2024-06-24T12:38:47.286Z",
                "updated_at": "2024-06-24T12:38:47.286Z",
                "quiz_markup_tools_id": null,
                "assignment_markup_tools_id": null
              }
            ],
            "questions": [],
            "background_image": null,
            "images": null,
            "videos": null,
            "audios": null,
            "created_at": "2024-06-24T12:38:47.244Z",
            "updated_at": "2024-06-24T12:38:47.244Z"
          }
        }
      }
    },
  }
};


export const editPollPropsMock = {
  action: "IMPORT",
  assignmentData : {
    data: {
      attributes: {
        description: "Assignment description",
        lesson_stage_name: "venn_diagram", 
      }
    }
  },
  showInputPreview:jest.fn(),
  addTextStage: jest.fn(),
  redirectToDashboard: jest.fn(),
  addChartStage: jest.fn(),
  lessonName: "Lesson 1",
  setTitle: jest.fn(),
  title: "",
  setAddTextState: jest.fn(),
  addTextState: "",
  chartState: { question: "", description: [...Array(2)] },
  setChartState: jest.fn(),
  updateMultiMediaStage: jest.fn(),
  selectedView: COURSES_PAGES.LESSON,
};



export const editSecondLayoutCloudMock = {
  action: "IMPORT",
  showInputPreview:jest.fn(),
  assignmentData : {
    data: {
      attributes: {
        description: 'Assignment description',
        lesson_stage_name: 'add_word_cloud', 
      }
    }
  },
  addWordCloudStateData : [
    { id: 1, text: 'Text 1' },
    { id: 2, text: 'Text 2' },
  ],
  addWordCloudStage:jest.fn(),
  enteriesCount:"Hello",
  setEnteriesCount:jest.fn(),
  addTextStage: jest.fn(),
  redirectToDashboard: jest.fn(),
  addChartStage: jest.fn(),
  lessonName: "Lesson 1",
  setTitle: jest.fn(),
  title: "",
  setAddTextState: jest.fn(),
  addTextState: "",
  chartState: { question: "", description: [...Array(2)] },
  setChartState: jest.fn(),
  updateMultiMediaStage: jest.fn(),
  selectedView: COURSES_PAGES.LESSON,
};

export const editLayoutPropsMock2 = {
  addTextStage: jest.fn(),
  addChartStage: jest.fn(),
  action: ACTIONS.KWL_CHART,
  redirectToDashboard: jest.fn(),
  lessonName: "Lesson 1",
  setTitle: jest.fn(),
  title: "",
  setAddTextState: jest.fn(),
  addTextState: "",
  chartState: { question: "", description: [...Array(2)] },
  setChartState: jest.fn(),
  multiMediaData:{},
  matchSetState:{checkedA:false,
    checkedB:false,checkedC:false},
  updateMultiMediaStage: jest.fn()
};

export const editLayoutPropsMock3 = {
  addTextStage: jest.fn(),
  addChartStage: jest.fn(),
  action: ACTIONS.VENN_DIAGRAM,
  redirectToDashboard: jest.fn(),
  lessonName: "Lesson 1",
  setTitle: jest.fn(),
  title: "",
  setAddTextState: jest.fn(),
  addTextState: "",
  chartState: { question: "", description: [...Array(2)] },
  setChartState: jest.fn(),
  multiMediaData:{},
  vennState:{},
  setVennState:jest.fn(),
  updateMultiMediaStage: jest.fn()
};

export const editLayoutPropsMock4 = {
  addTextStage: jest.fn(),
  addChartStage: jest.fn(),
  action: "",
  redirectToDashboard: jest.fn(),
  lessonName: "Lesson 1",
  setTitle: jest.fn(),
  title: "",
  setAddTextState: jest.fn(),
  addTextState: "",
  chartState: { question: "", description: [...Array(2)] },
  setChartState: jest.fn(),
  multiMediaData:{},
  vennState:{},
  setVennState:jest.fn(),
  updateMultiMediaStage: jest.fn(),
  matchSetState:{
    checkedA:false,
    checkedB:false,
    checkedC:false
  },
  loading:true,
pollState:mockPollState
};

export const mockMcqState={
  id: 1,
  title: "Title",
  stageNumber: 1,
  stageType: "MCQ",
  attributes: {
    title: "Title",
    stage_number: 1,
    lesson_stage_name: "MCQ",
    questions: [
      {
        question: {
          id: 13,
          lesson_markup_tools_id: 674,
          question: '2+2=5',
          created_at: '2024-02-22T11:06:09.312Z',
          updated_at: '2024-02-22T11:06:09.312Z'
        },
        question_background_image: "imageUrl",
        options: [
          {
            id: 25,
            lesson_mcq_questions_id: 13,
            answer: 'true',
            marked_as_right_answer: false,
            created_at: '2024-02-22T11:06:09.350Z',
            updated_at: '2024-02-22T11:06:09.350Z',
            order_no: null
          },
          {
            id: 26,
            lesson_mcq_questions_id: 13,
            answer: 'false',
            marked_as_right_answer: true,
            created_at: '2024-02-22T11:06:09.358Z',
            updated_at: '2024-02-22T11:06:09.358Z',
            order_no: null
          }
        ]
      },
      {
        question: {
          id: 14,
          lesson_markup_tools_id: 674,
          question: '10+10=20',
          created_at: '2024-02-22T11:06:09.364Z',
          updated_at: '2024-02-22T11:06:09.364Z'
        },
        question_background_image: null,
        options: [
          {
            id: 27,
            lesson_mcq_questions_id: 14,
            answer: 'true',
            marked_as_right_answer: true,
            created_at: '2024-02-22T11:06:09.381Z',
            updated_at: '2024-02-22T11:06:09.381Z',
            order_no: null
          },
          {
            id: 28,
            lesson_mcq_questions_id: 14,
            answer: 'false',
            marked_as_right_answer: false,
            created_at: '2024-02-22T11:06:09.396Z',
            updated_at: '2024-02-22T11:06:09.396Z',
            order_no: null
          }
        ]
      }
    ],
  },
}




export const editLayoutMcqPropsMock = {
  addTextStage: jest.fn(),
  addChartStage: jest.fn(),
  action: "ADD MCQ",
  redirectToDashboard: jest.fn(),
  lessonName: "Lesson 1",
  setTitle: jest.fn(),
  title: "",
  setAddTextState: jest.fn(),
  addTextState: "",
  chartState: {},
  setChartState: jest.fn(),
  multiMediaData:{},
  vennState:{},
  setVennState:jest.fn(),
  addWordCloudState:{},
  setWordCloudState:jest.fn(),
  addWordCloudStage:jest.fn(),
  enteriesCount:{},
  setEnteriesCount:jest.fn(),
  preview:{}, 
  setPreview:jest.fn(),
  addMcqStage:jest.fn(),
  mcqState: mockMcqState,  
  matchSetState:{
    checkedA:false,
    checkedB:false,
    checkedC:false
  },
  mcqData:[
    { text: 'Option 1', isCorrect: false },
    { text: 'Option 2', isCorrect: true },
  ],
  handleOpenSuccessModal:jest.fn(),    
  pollState:mockPollState 
};
export const editLayoutPollPropsMock = {
  addTextStage: jest.fn(),
  addChartStage: jest.fn(),
  action: "ADD POLL",
  matchSetState:{
    checkedA:false,
    checkedB:false,
    checkedC:false
  },
  redirectToDashboard: jest.fn(),
  lessonName: "Lesson 1",
  setTitle: jest.fn(),
  title: "",
  setAddTextState: jest.fn(),
  addTextState: "",
  chartState: {},
  setChartState: jest.fn(),
  multiMediaData:{},
  vennState:{},
  setVennState:jest.fn(),
  addWordCloudState:{},
  setWordCloudState:jest.fn(),
  addWordCloudStage:jest.fn(),
  enteriesCount:{},
  setEnteriesCount:jest.fn(),
  preview:{}, 
  setPreview:jest.fn(),
  addMcqStage:jest.fn(),
  mcqState: mockPollState,
  addPollStage: jest.fn(),
  pollState:mockPollState
};
export const editLayoutOpenEndedPropsMock = {
  addTextStage: jest.fn(),
  matchSetState:{
    checkedA:false,
    checkedB:false,
    checkedC:false
  },
  addChartStage: jest.fn(),
  action: "open_ended_question",
  redirectToDashboard: jest.fn(),
  lessonName: "Lesson 1",
  setTitle: jest.fn(),
  title: "",
  setAddTextState: jest.fn(),
  addTextState: "",
  chartState: {},
  setChartState: jest.fn(),
  multiMediaData:{},
  vennState:{},
  setVennState:jest.fn(),
  addWordCloudState:{},
  setWordCloudState:jest.fn(),
  addWordCloudStage:jest.fn(),
  enteriesCount:{},
  setEnteriesCount:jest.fn(),
  preview:{}, 
  setPreview:jest.fn(),
  addMcqStage:jest.fn(),
  addOpenEndedTextState: "text",
  addPollStage: jest.fn(),
  addOpenEndedStage:jest.fn(),
  pollState:mockPollState 
};

export const buttonsLayoutPropsMock = {
   handleActionChange: jest.fn(),
   getStages: jest.fn(),
   setFileMock : jest.fn(),
   setUploadModalMock : jest.fn(),
   alertMock : jest.spyOn(window, 'alert').mockImplementation(() => {}),
   addMultiMediaStage:"multimedia",
   setMcqfile:jest.fn(), 
   setPollfile:jest.fn(),
   setOpenEndedQuestionfile:jest.fn(),
   selectedView:COURSES_PAGES.LESSON,
   addMultiMediaStageForAssignment:"multimedia",
   isOpen:false,
   setIsOpen:jest.fn() ,
   setStep:jest.fn(),
   handleClassSelection:jest.fn(),
   step: 0,
  token: "test-token",
  setDataName: jest.fn(),
  saveModalOpen: jest.fn(),
  type:"folder"
}

export const buttonsAssignLayoutPropsMock = {
  handleActionChange: jest.fn(),
  getStages: jest.fn(),
  setFileMock : jest.fn(),
  setUploadModalMock : jest.fn(),
  alertMock : jest.spyOn(window, 'alert').mockImplementation(() => {}),
  addMultiMediaStage:"multimedia",
  setMcqfile:jest.fn(), 
  setPollfile:jest.fn(),
  setOpenEndedQuestionfile:jest.fn(),
  selectedView:COURSES_PAGES.ASSIGNMENT,
  addMultiMediaStageForAssignment:"multimedia",
  isOpen:false,
  setIsOpen:jest.fn() ,
  setStep:jest.fn(),
  handleClassSelection:jest.fn(),
  step: 0,
 token: "test-token",
 setDataName: jest.fn(),
 saveModalOpen: jest.fn(),
 type:"folder",
}

export const buttonsLayoutAssignment = {
  handleActionChange: jest.fn(),
  getStages: jest.fn(),
  setFileMock : jest.fn(),
  setUploadModalMock : jest.fn(),
  alertMock : jest.spyOn(window, 'alert').mockImplementation(() => {}),
  addMultiMediaStage:"multimedia",
  setMcqfile:jest.fn(), 
  setPollfile:jest.fn(),
  setOpenEndedQuestionfile:jest.fn(),
  selectedView:COURSES_PAGES.ASSIGNMENT,
  addMultiMediaStageForAssignment:"multimedia",
  isOpen:false,
  setIsOpen:jest.fn() ,
  setStep:jest.fn(),
  handleClassSelection:jest.fn(),
  step: 0,
 token: "test-token",
 setDataName: jest.fn(),
 saveModalOpen: jest.fn(),
 type:"folder"
}


export const buttonsFoldersMock ={
  step:3,
  handleOpenEndedClick:{
    checkedA:false,
    checkedB:false,
    checkedC:false,
},
  handleActionChange: jest.fn(),
  setStep:jest.fn(),
  getStages: jest.fn(),
  addMultiMediaStage: "multimedia",
  setMcqfile: jest.fn(),
  setPollfile: jest.fn(),
  setOpenEndedQuestionfile: jest.fn(),
  selectedView: COURSES_PAGES.LESSON,
  saveModalOpen: jest.fn(),
  setIsPreviewClicked: jest.fn(),
  type:"lesson_folder"
}

export const stagePropsMock = {
  stage: {
    id: 1,
    title: "Title",
    description: ["Hello"],
    count: 1,
  },
  selectStage: jest.fn(),
};
export const newStagePropsMock = {
  stage: {
    id: undefined,
    title: "Title",
    newStage: true,
    stageNumber: 1,
  },
  selectStage: jest.fn(),
};

export const stageLayoutPropsMock = {
  stages: [
    {
      id: 1,
      title: "Title",
      description: ["Hello"],
      count: 1,
    },
  ],
  selectStage: jest.fn(),
};

export const addTextStageDataMock = {
  title: "Title",
  description: ["Description"],
  stage_number: 4,
  type: COURSES_PAGES.LESSON
};

export const addMatchingQPropsMock = {
  title: "Title",
  lessonId: 1,
  stage_number: 4,
  point:"",
  double_point:"",
  pairs:[
    {
      "id": 0,
      "pair_question": "aa",
      "pair_answer": "bbb",
      "pair_correct_answer": "aaa"
    },
    {
      "id": 1,
      "pair_question": "bb",
      "pair_answer": "aaa",
      "pair_correct_answer": "bbb"
    }
  ],
  type:COURSES_PAGES.LESSON
};

export const addTextStageResponseMock = {
  data: {
    id: 1,
    attributes: {
      title: "Title",
      stage_number: 1,
      lesson_stage_name: "add_text",
    },
  },
};
export const addQuizStageResponseMock = {
  data: {
    id: 1,
    attributes: {
      title: "Title",
      stage_number: 1,
      quiz_stage_name: "add_text",
    },
  },
};
export const addMactingQResponseMock = {
  data: {
    id: 1,
    attributes: {
      title: "Title",
      stage_number: 1,
      lesson_stage_name: "add_text",
    },
  },
};

export const stateStagesMock = [
  {
    id: 1,
    title: "Title",
    stageNumber: 1,
    stageType: "add_text",
    attributes: {
      title: "Title",
      stage_number: 1,
      lesson_stage_name: "add_text",
    },
  },
];

export const getStagesResponseMock = {
  data: [
    {
      id: 1,
      attributes: {
        title: "Title",
        stage_number: 1,
        lesson_stage_name: "add_text",
      },
    },
  ],
};

export const addKwlChartDataMock = {
  title: "Title",
  question: "question",
  description: [
    { topic: "topic1", answer: "answer1" },
    { topic: "topic2", answer: "answer2" },
    { topic: "topic3", answer: "answer3" },
  ],
  stage_number: 2,
  type:COURSES_PAGES.LESSON,
  id:0
};

export const addKwlChartResponseMock = {
  data: {
    id: 2,
    attributes: {
      title: "Title 2",
      stage_number: 2,
      lesson_stage_name: "kwl_chart",
    },
  },
};

export const stateStagesMock2 = [
  {
    id: 1,
    title: "Title",
    stageNumber: 1,
    stageType: "add_text",
    attributes: {
      title: "Title",
      stage_number: 1,
      lesson_stage_name: "add_text",
    },
  },
  {
    id: 2,
    title: "Title 2",
    stageNumber: 2,
    stageType: "kwl_chart",
    attributes: {
      title: "Title 2",
      stage_number: 2,
      lesson_stage_name: "kwl_chart",
    },
  },
];

export const addMultiMediaStageDataMock = {
  title: "Title",
  description: ["Description"],
  stage_number: 4,
  isVideo:true
};
export const addMultiMediaStageDataMock2 = {
  title: "Title",
  description: ["Description"],
  stage_number: 4,
  isVideo:true
};

export const addMultiMediaStageResponseMock = {
  data: [
    {
      id: '633',
      type: 'lesson_markup_tool',
      attributes: {
        lesson_stage_id: 425,
        lessons_id: 241,
        stage_number: null,
        title: 'First title',
        question: null,
        videos_url: ['https://youtu.be/22bLNq6iCjU?si=SWQebBxMPwTdfRgV'],
        description: null,
        countdown_timer: null,
        lesson_stage_name: 'add_multimedia',
        pairs: [],
        questions: [],
        background_image: null,
        images: null,
        videos: null,
      },
    },
    {
      id: '634',
      type: 'lesson_markup_tool',
      attributes: {
        lesson_stage_id: 426,
        lessons_id: 241,
        stage_number: null,
        title: 'Second title',
        question: null,
        videos_url: ['https://youtu.be/22bLNq6iCjU?si=SWQebBxMPwTdfRgV'],
        description: null,
        countdown_timer: null,
        lesson_stage_name: 'add_multimedia',
        pairs: [],
        questions: [],
        background_image: null,
        images: null,
        videos: null,
      },
    },
    {
      id: '635',
      type: 'lesson_markup_tool',
      attributes: {
        lesson_stage_id: 427,
        lessons_id: 241,
        stage_number: null,
        title: 'Third title',
        question: null,
        videos_url: [null],
        description: null,
        countdown_timer: null,
        lesson_stage_name: 'add_multimedia',
        pairs: [],
        questions: [],
        background_image: null,
        images: [
          {
            id: 700,
            url: 'https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBcndDIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--90cedd2a6e5b66184233e30fcd23817577af7dbe/profile2.jpeg',
          },
        ],
        videos: null,
      },
    },
  ]
};

export const updateMultiMediaStageResponseMock = 
  {
    data: 
      {
        id: "598",
        type: "lesson_markup_tool",
        attributes: {
          lesson_stage_id: 376,
          lessons_id: 295,
          stage_number: null,
          title: "multimedia",
          question: null,
          videos_url: [null],
          description: null,
          countdown_timer: null,
          lesson_stage_name: "add_multimedia",
          pairs: [],
          questions: [],
          background_image: null,
          images: [
            {
              id: 683,
              url: "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBcXNDIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--fdfc0b83cc6ddfdbb94db9f4361729a121860010/accountsIcon.svg"
            }
          ],
          videos: null
        }
      }
  };

  export const responseJsonMock6={
    data: [
      {
        id: "628",
        type: "lesson_markup_tool",
        attributes: {
          lesson_stage_id: 419,
          lessons_id: 300,
          stage_number: null,
          title: "multimedia",
          question: null,
          videos_url: [
            null
          ],
          description: null,
          countdown_timer: null,
          lesson_stage_name: "add_multimedia",
          pairs: [],
          questions: [],
          background_image: null,
          images: null,
          videos: [
            {
              id: 697,
              url: "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBcmtDIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--b836d644ecf6d788aabac575907c6be85567a1dd/big_buck_bunny_720p_1mb.mp4"
            }
          ]
        }
      },
      {
        id: "628",
        type: "lesson_markup_tool",
        attributes: {
          lesson_stage_id: 419,
          lessons_id: 300,
          stage_number: null,
          title: "multimedia",
          question: null,
          videos_url: [
            null
          ],
          description: null,
          countdown_timer: null,
          lesson_stage_name: "add_multimedia",
          pairs: [],
          questions: [],
          background_image: null,
          images: null,
          videos: [
            {
              id: 697,
              url: "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBcmtDIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--b836d644ecf6d788aabac575907c6be85567a1dd/big_buck_bunny_720p_1mb.mp4"
            }
          ]
        }
      }
    ]
}
export const responseJsonMock7 =  {
  data: 
    {
      id: "628",
      type: "lesson_markup_tool",
      attributes: {
        lesson_stage_id: 419,
        lessons_id: 300,
        stage_number: null,
        title: "multimedia",
        question: null,
        videos_url: [
          null
        ],
        description: null,
        countdown_timer: null,
        lesson_stage_name: "add_multimedia",
        pairs: [],
        questions: [],
        background_image: null,
        images: null,
        videos: [
          {
            id: 697,
            url: "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBcmtDIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--b836d644ecf6d788aabac575907c6be85567a1dd/big_buck_bunny_720p_1mb.mp4"
          }
        ]
      }
    },
}


export const studentCountModalPropsMock = {
  openStudentCountModal: true,
  handleCloseStudentCountModal: jest.fn(),
  selectedOption: {
    actionName: ACTIONS.KWL_CHART,
  },
  handleActionChange: jest.fn(),
};

export const kwlChartPropsMock = {
  setChartState: jest.fn(),
  chartState: { question: "Hello", description: [...Array(2)] },
};
export const WH_CHARTPropsMock = {
  setChartState: jest.fn(),
  chartState: { question: "Hello", description: [...Array(6)] },
};
export const addGraphicModalPropsMock = {
  openGraphicModal: true,
  handleCloseGraphicModal: jest.fn(),
  handleOpenStudentCountModal: jest.fn(),
  handleActionChange:jest.fn(),
  selectedView:COURSES_PAGES.LESSON
};

export const multimediaModalPropsMock={
    open: false,
    onClose:jest.fn(),
    addMultiMediaStage:jest.fn()
}

export const multimediaPropsMock={
  multiMediaData: [
    {
      videos_url: ['https://www.youtube.com/watch?v=example'],
    }
  ],
}

export const lessonPropsMock2= {
  handleOpenEndedClick:jest.fn(),
  redirectToDashboard: jest.fn(),
  handleMcqClick:jest.fn(),
  handlePollClick:jest.fn(),
  handleMatchClick:jest.fn(),
  addTextStage: jest.fn(),
  addKwlChartStage: jest.fn(),
  addMultiMediaStage: jest.fn(),
  stages: [{
    id: "2475",
    stageType: ACTIONS.ADD_WORD_CLOUD,
    stageNumber: 1,
    title: "Text stage question",
    attributes: {
        videos: null,
        stage_number: "1",
        description: ["description1"],
        videos_url: [],
    },
    type: "lesson_markup_tool"
}, {
    id: "2",
    stageNumber: 2,
    title: "Text stage question",
    attributes: {
        description: ["description1"],
        videos_url: [null],
        videos: null,
        stage_number: "1"
    },
    type: "lesson_markup_tool"
}, {
    id: "3",
    stageNumber: 3,
    title: "Text stage question",
    attributes: {
        description: ["description1"],
        videos_url: [null],
        videos: null,
        stage_number: "1"
    },
    type: "lesson_markup_tool"
}],
};  

export const chartAddedSuccessModalPropsMock = {
  successModal: true,
  handleCloseSuccessModal: jest.fn(),
  action: ACTIONS.KWL_CHART,
  lessonName: "Lesson 1",
};

export const lessonPropsMock = {
  redirectToDashboard: jest.fn(),
  stages: [
    {
      id: 1,
      actionStage:ACTIONS.ADD_TEXT,
      title: "Title",
      stageNumber: 1,
      stageType: "add_text",
      attributes: {
        title: "Title",
        stage_number: 1,
        lesson_stage_name: "add_text",
        description:["Hello"],
        point:false,
        double_point:false
      },
      editMultiMediaId:"1",
    },
  ],
  handleOpenEndedClick:jest.fn(),
  handleMcqClick:jest.fn(),
  handlePollClick:jest.fn(),
  handleMatchClick:jest.fn(),
  addTextStage: jest.fn(),
  addChartStage: jest.fn(),
  lessonName: "Lesson 1",
  addMcqStage: jest.fn()
};

export const lessonChartPropsMock = {
  handleOpenEndedClick:{
    checkedA:false,
    checkedB:false,
    checkedC:false,
},
  redirectToDashboard: jest.fn(),
  stages: [
    {
      id: 2,
      actionStage:ACTIONS.KWL_CHART || ACTIONS.T_CHART || ACTIONS.SEED_DISCUSSION || ACTIONS.WH_CHART,
      title: "Title",
      stageNumber: 1,

      attributes: {
        title: "Title",
        stage_number: 1,
        description:["Hello"],
        question:"What is color of apple?"
      },
      editMultiMediaId:"2",
    },
  ],
  addTextStage: jest.fn(),
  addChartStage: jest.fn(),
  lessonName: "Lesson 1",
  addMcqStage: jest.fn()
};

export const chartAddedSuccessModalPropsMock2 = {
  successModal: true,
  handleCloseSuccessModal: jest.fn(),
  action: ACTIONS.WH_CHART,
  lessonName: "Lesson 1",
};
export const chartAddedSuccessModalPropsMock3 = {
  successModal: true,
  handleCloseSuccessModal: jest.fn(),
  action: ACTIONS.T_CHART,
  lessonName: "Lesson 1",
};
export const chartAddedSuccessModalPropsMock4 = {
  successModal: true,
  handleCloseSuccessModal: jest.fn(),
  action: ACTIONS.SEED_DISCUSSION,
  lessonName: "Lesson 1",
};
export const chartAddedSuccessModalPropsMock5 = {
  successModal: true,
  handleCloseSuccessModal: jest.fn(),
  action: ACTIONS.VENN_DIAGRAM,
  lessonName: "Lesson 1",
};

export const studentCountModalPropsMock2 = {
  openStudentCountModal: true,
  handleCloseStudentCountModal: jest.fn(),
  selectedOption: {
    actionName: ACTIONS.T_CHART,
  },
  handleActionChange: jest.fn(),
};
export const studentCountModalPropsMock3 = {
  openStudentCountModal: true,
  handleCloseStudentCountModal: jest.fn(),
  selectedOption: {
    actionName: ACTIONS.WH_CHART,
  },
  handleActionChange: jest.fn(),
};
export const studentCountModalPropsMock4 = {
  openStudentCountModal: true,
  handleCloseStudentCountModal: jest.fn(),
  selectedOption: {
    actionName: ACTIONS.SEED_DISCUSSION,
  },
  handleActionChange: jest.fn(),
};
export const studentCountModalPropsMock5 = {
  openStudentCountModal: true,
  handleCloseStudentCountModal: jest.fn(),
  selectedOption: {
    actionName: ACTIONS.VENN_DIAGRAM,
  },
  handleActionChange: jest.fn(),
};

export const QuestionTypeSelectionModalPropsMock={
  open: false,
  onClose:jest.fn(),
  handleActionChange:jest.fn(),
  setMcqfile:jest.fn(),
  setPollfile:jest.fn(),
}

export const mcqPropsMock={
  open: false,
  onClose:jest.fn(),
  addMultiMediaStage:jest.fn()
}

export const getStagesImagesResponseMock = {
  data: {
    id: "176",
    type: "lesson_markup_tool",
    attributes: {
      lesson_stage_id: 18,
      lessons_id: 136,
      stage_number: 3,
      title: "ADD MULTIMEDIA",
      question: null,
      videos_url: [
        "https://www.youtube.com/watch?v=xNRJwmlRBNU"
      ],
      description: null,
      countdown_timer: null,
      lesson_stage_name: "add_multimedia",
      pairs: [],
      questions: [],
      background_image: null,
      images: [
        {
          id: 371,
              url: "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBbk1CIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--2dc1e2c9ad879f971c7d5b06066f096100ac63e1/bioDemo.jpeg"
          }
      ],
      videos: [
          {
              id: 373,
              url: "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBblVCIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--033cb31a5bba8cf608cfe6834d667364d7228327/big_buck_bunny_720p_2mb.mp4"
          }
      ]
  }
}
};

export const mockStage = {
  attributes: {
    background_image: null,
    countdown_timer: null,
    description: null,
    images: "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eas&kIn19--49b7458540dc8feaf704787278442311183b2511/profile.jpeg",
    lesson_stage_id: 52,
    lesson_stage_name: "add_multimedia",
    lessons_id: 165,
    pairs: [],
    question: null,
    questions: [],
    stage_number: 2,
    title: "multimedia",
    videos: null,
    videos_url: []
  },
  id: "229",
  stageNumber: 2,
  stageType: "add_multimedia",
  title: "multimedia"
}

export const mockVideoUrl = ["https://img.youtube.com/vi/xNRJwmlRBNU/default.jpg"]


export const mockimageUrl = [
  {
    id: 399,
    url: "https://demo/profile2.jpeg"
  }
]

export const mockvideoUrl = [
  {
    id: 399,
    url: "https://demo/video.mp4"
  }
]

export const getMultimediaStagesResponseMock = {
  data: [
    {
      id: 1,
      attributes: {
        title: "Title",
        stage_number: 1,
        lesson_stage_name: "add_multimedia",
      },
    },
  ],
};

export const stateMultimediaStagesMock = [{
  attributes: {
    lesson_stage_name: "add_text",
    stage_number: 1,
    title: "Title",
  },
  id: 1,
  stageNumber: 1,
  stageType: "add_text",
  title: "Title",
},
{
  attributes: {
    lesson_stage_name: "kwl_chart",
    stage_number: 2,
    title: "Title 2",
  },
  id: 2,
  stageNumber: 2,
  stageType: "kwl_chart",
  title: "Title 2",
},
{
  attributes: {
    background_image: null,
    countdown_timer: null,
    description: null,
    images: null,
    lesson_stage_id: 425,
    lesson_stage_name: "add_multimedia",
    lessons_id: 241,
    pairs: [],
    question: null,
    questions: [],
    stage_number: null,
    title: "First title",
    videos: null,
    videos_url: ["https://youtu.be/22bLNq6iCjU?si=SWQebBxMPwTdfRgV"],
  },
  id: "633",
  stageNumber: null,
  stageType: "add_multimedia",
  title: "First title",
},
{
  attributes: {
    background_image: null,
    countdown_timer: null,
    description: null,
    images: null,
    lesson_stage_id: 426,
    lesson_stage_name: "add_multimedia",
    lessons_id: 241,
    pairs: [],
    question: null,
    questions: [],
    stage_number: null,
    title: "Second title",
    videos: null,
    videos_url: ["https://youtu.be/22bLNq6iCjU?si=SWQebBxMPwTdfRgV"],
  },
  id: "634",
  stageNumber: null,
  stageType: "add_multimedia",
  title: "Second title",
},
{
  attributes: {
    background_image: null,
    countdown_timer: null,
    description: null,
    images: [
      {
        id: 700,
        url: "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBcndDIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--90cedd2a6e5b66184233e30fcd23817577af7dbe/profile2.jpeg",
      },
    ],
    lesson_stage_id: 427,
    lesson_stage_name: "add_multimedia",
    lessons_id: 241,
    pairs: [],
    question: null,
    questions: [],
    stage_number: null,
    title: "Third title",
    videos: null,
    videos_url: [null],
  },
  id: "635",
  stageNumber: null,
  stageType: "add_multimedia",
  title: "Third title",
},
]
export const addVennDiagramPropsMock={
  vennState:{},
  setVennState:jest.fn()
}

export const addWordCloudDataMock = {
  title: "Title",
  question: "question",
  description: [
    { answer1: ""},
  ],
  stage_number: 2,
  backgroundImage:"image",
  type:COURSES_PAGES.LESSON
};

export const addWordCloudResponsePropsMock={
    data: {
        id: "511",
        type: "lesson_markup_tool",
        attributes: {
            lesson_stage_id: 285,
            lessons_id: 247,
            stage_number: 5,
            title: null,
            question: "creating add_word_cloud stage",
            videos_url: [],
            description: [
                {
                    "answer": "A",
                },
                {
                  "answer2": "B",
                },
                {
                  "answer3": "C"
               }
            ],
            countdown_timer: null,
            lesson_stage_name: "add_word_cloud",
            pairs: [],
            questions: [],
            background_image: null,
            images: null,
            videos: null
        }
    }
}

export const editLayoutPropsMock5 = {
  addTextStage: jest.fn(),
  addChartStage: jest.fn(),
  action: ACTIONS.ADD_WORD_CLOUD,
  redirectToDashboard: jest.fn(),
  lessonName: "Lesson 1",
  setTitle: jest.fn(),
  title: "",
  setAddTextState: jest.fn(),
  addTextState: "",
  chartState: { question: "", description: [...Array(2)] },
  setChartState: jest.fn(),
  multiMediaData:{},
  vennState:{},
  setVennState:jest.fn(),
  addWordCloudState:{description:[{"answer1":"A"},{"answer2":"B"}]},
  setWordCloudState:jest.fn(),
  addWordCloudStage:jest.fn(),
  matchSetState:{
    checkedA:false,
    checkedB:false,
    checkedC:false
  },
  pollState:mockPollState 
};
export const editLayoutPropsMock6 = {
  addTextStage: jest.fn(),
  addChartStage: jest.fn(),
  action: ACTIONS.ADD_MATCHING_Q,
  redirectToDashboard: jest.fn(),
  lessonName: "Lesson 1",
  setTitle: jest.fn(),
  title: "",
  setAddTextState: jest.fn(),
  addTextState: "",
  chartState: { question: "", description: [...Array(2)] },
  setChartState: jest.fn(),
  multiMediaData:{},
  vennState:{},
  matchSetState:{
    checkedA:false,
    checkedB:false,
    checkedC:false
  },
  setVennState:jest.fn(),
  addWordCloudState:{description:[{"answer1":"A"},{"answer2":"B"}]},
  setWordCloudState:jest.fn(),
  addWordCloudStage:jest.fn(),
  pairs:[
    {
      "id": 0,
      "pair_question": "aa",
      "pair_answer": "bbb",
      "pair_correct_answer": "aaa"
    },
    {
      "id": 1,
      "pair_question": "bb",
      "pair_answer": "aaa",
      "pair_correct_answer": "bbb"
    }
  ],
  setPairs:jest.fn(),
  pairCount:2,
  setPairCount:jest.fn(),
  addMatchingQStage:jest.fn(),
  pollState:mockPollState 
};


export const lessonPreviewPagePropsMock1 = {
  handleOpenEndedClick:{
    checkedA:false,
    checkedB:false,
    checkedC:false,
},
  selectedView:"helloWorld",
  stages:[{
    id: "2475",
    stageNumber: 1,
    stageType: ACTIONS.ADD_TEXT,
    title: "Text stage question",
    attributes:{
     description:["description1"],
     videos_url:["Testestestes"],
     videos:"abc.mp4"
   },
   type:"lesson_markup_tool"
 },{
  id: "2",
  stageNumber: 2,
  stageType: ACTIONS.ADD_TEXT,
  title: "Text stage question",
  attributes:{
   description:["description1"],
   videos_url:[null],
   videos:"abc.mp4"
 },
 type:"lesson_markup_tool"
},{
  id: "3",
  stageNumber: 3,
  stageType: ACTIONS.ADD_TEXT,
  title: "Text stage question",
  attributes:{
   description:["description1"],
   videos_url:[null],
   videos:"abc.mp4"
 },
 type:"lesson_markup_tool"
}],
    "data": [
      {
        "id": "1",
        "type": "quiz_markup_tool",
        "attributes": {
          "quiz_stage_id": 963,
          "quiz_id": 778,
          "canvas_data": "",
          "stage_number": 1,
          "point": true,
          "double_point": true,
          "title": "",
          "description": null,
          "countdown_timer": "00:00",
          "quiz_stage_name": "ACTIONS.ADD_TEXT",
          "matching_pairs": [],
      
        }
      },
      {
        "id": "2",
        "type": "quiz_markup_tool",
        "attributes": {
          "quiz_stage_id": 963,
          "quiz_id": 778,
          "canvas_data": "",
          "stage_number": 1,
          "point": true,
          "double_point": true,
          "title": "",
          "description": null,
          "countdown_timer": "00:00",
          "quiz_stage_name": "ACTIONS.ADD_TEXT",
          "matching_pairs": [],
      
        }
      },
      {
        "id": "3",
        "type": "quiz_markup_tool",
        "attributes": {
          "quiz_stage_id": 963,
          "quiz_id": 778,
          "canvas_data": "",
          "stage_number": 1,
          "point": true,
          "double_point": true,
          "title": "",
          "description": null,
          "countdown_timer": "00:00",
          "quiz_stage_name": "ACTIONS.ADD_TEXT",
          "matching_pairs": [],
      
        }
      }
    ],

  }


  export const lessonPreviewPropsMock1 = {
    handleOpenEndedClick:{
      checkedA:false,
      checkedB:false,
      checkedC:false,
  },
    selectedView:"",
    stages:[{
      id: "2475",
      stageNumber: 1,
      stageType: ACTIONS.ADD_TEXT,
      title: "Text stage question",
      attributes:{
       description:["description1"],
       videos_url:[null],
       videos:"abc.mp4"
     },
     type:"lesson_markup_tool"
   },{
    id: "2",
    stageNumber: 2,
    stageType: ACTIONS.ADD_TEXT,
    title: "Text stage question",
    attributes:{
     description:["description1"],
     videos_url:[null],
     videos:"abc.mp4"
   },
   type:"lesson_markup_tool"
  },{
    id: "3",
    stageNumber: 3,
    stageType: ACTIONS.ADD_TEXT,
    title: "Text stage question",
    attributes:{
     description:["description1"],
     videos_url:[null],
     videos:"abc.mp4"
   },
   type:"lesson_markup_tool"
  }],
  
    }


export const lessonPropsMock3= {
  handleMcqClick:jest.fn(),
  handlePollClick:jest.fn(),
  handleMatchClick:jest.fn(),
  handleOpenEndedClick:jest.fn(),
  redirectToDashboard: jest.fn(),
  stages: [
    {
      id: 1,
      title: "Title",
      stageNumber: 1,
      stageType: ACTIONS.ADD_WORD_CLOUD,
      attributes: {
        title: "Title",
        stage_number: 1,
        lesson_stage_name: ACTIONS.ADD_WORD_CLOUD,
        description:[{"answer1":"A","answer2":"answer"}]
      },
    },
  ],
  addTextStage: jest.fn(),
  addKwlChartStage: jest.fn(),
  addMultiMediaStage: jest.fn(),
  addWordCloudStage: jest.fn(),
  addOpenEndedTextState:jest.fn(),
};  

export const lessonPropsMock4 = {
  redirectToDashboard: jest.fn(),
  handleMcqClick:jest.fn(),
  handlePollClick:jest.fn(),
  handleMatchClick:jest.fn(),
  handleOpenEndedClick:jest.fn(),
  stages: [
    {
      id: 1,
      actionStage:ACTIONS.KWL_CHART || ACTIONS.T_CHART || ACTIONS.SEED_DISCUSSION || ACTIONS.WH_CHART,
      title: "Title",
      stageNumber: 1,
      stageType: ACTIONS.VENN_DIAGRAM,
      attributes: {
        title: "Title",
        stage_number: 1,
        lesson_stage_name: ACTIONS.VENN_DIAGRAM,
        question:"text"
      },
    },
  ],
  addTextStage: jest.fn(),
  addChartStage: jest.fn(),
  lessonName: "Lesson 1",
};

export const mockmcqData= {
  title: "",
  image: "",
  description: [
    {
      id: 1, isCorrect: true, text: "answer1"
    }
  ],
  type:COURSES_PAGES.LESSON
}

export const mockOpenEndedData= {
  title: "",
  image: "",
  description: "",
  type:COURSES_PAGES.LESSON,
  point:"",
  double_point:""

}
export const mockpollData = {
  title: "",
  image: "",
  description: [
    {
      id: 1,  text: "answer1"
    }
  ],
  type:COURSES_PAGES.LESSON,
  double_point: "Test", point: "Test",
  countdown_timer: "09: 20",
  multiple:false
}

export const mockMcqResponseData={
  data: {
    id: '676',
    type: 'lesson_markup_tool',
    attributes: {
      lesson_stage_id: 474,
      lessons_id: 312,
      stage_number: 6,
      title: null,
      question: null,
      videos_url: [],
      description: null,
      countdown_timer: null,
      lesson_stage_name: 'MCQ',
      pairs: [],
      questions: [
        {
          question: {
            id: 17,
            lesson_markup_tools_id: 676,
            question: '2+2=4',
            created_at: '2024-02-22T12:21:04.394Z',
            updated_at: '2024-02-22T12:21:04.394Z'
          },
          question_background_image: null,
          options: [
            {
              id: 33,
              lesson_mcq_questions_id: 17,
              answer: 'true',
              marked_as_right_answer: false,
              created_at: '2024-02-22T12:21:04.408Z',
              updated_at: '2024-02-22T12:21:04.408Z',
              order_no: null
            }
          ]
        }
      ],
      background_image: null,
      images: null,
      videos: null
    }
  }
};

export const mockOpenEndedResponseData={
  data: {
      id: "1243",
      type: "lesson_markup_tool",
      attributes: {
          lesson_stage_id: 1054,
          lessons_id: 82,
          stage_number: 10,
          title: "What have you understand from this lesson",
          question: null,
          videos_url: [],
          description: "Keep in mind that not all websites use cURL commands directly in their interfaces. Some might provide other ways to interact with their APIs, such as through a web-based interface or documentation that allows you to test and explore API endpoints.\n\n\n\n\n\n\n",
          countdown_timer: null,
          lesson_stage_name: "open_ended_question",
          pairs: [],
          questions: [],
          background_image: null,
          images: null,
          videos: null
      }
  }
};

export const mockPollResponseData = {
  data: {
    id: '676',
    type: 'lesson_markup_tool',
    attributes: {
      lesson_stage_id: 474,
      lessons_id: 312,
      stage_number: 6,
      title: null,
      question: null,
      videos_url: [],
      description: null,
      countdown_timer: null,
      lesson_stage_name: 'polling_question',
      pairs: [],
      questions: [
        {
          question: {
            id: 17,
            lesson_markup_tools_id: 676,
            question: '2+2=4',
            created_at: '2024-02-22T12:21:04.394Z',
            updated_at: '2024-02-22T12:21:04.394Z'
          },
          question_background_image: null,
          options: [
            {
              id: 33,
              lesson_mcq_questions_id: 17,
              created_at: '2024-02-22T12:21:04.408Z',
              updated_at: '2024-02-22T12:21:04.408Z',
              order_no: null
            }
          ]
        }
      ],
      background_image: null,
      images: null,
      videos: null
    }
  }
};
export const addMcqStageResponseMock = {
  id: '674',
  type: 'lesson_markup_tool',
  attributes: {
    lesson_stage_id: 472,
    lessons_id: 312,
    stage_number: 6,
    title: null,
    question: null,
    videos_url: [],
    description: null,
    countdown_timer: null,
    lesson_stage_name: 'MCQ',
    pairs: [],
    questions: [
      {
        question: {
          id: 13,
          lesson_markup_tools_id: 674,
          question: '2+2=5',
          created_at: '2024-02-22T11:06:09.312Z',
          updated_at: '2024-02-22T11:06:09.312Z'
        },
        question_background_image: null,
        options: [
          {
            id: 25,
            lesson_mcq_questions_id: 13,
            answer: 'true',
            marked_as_right_answer: false,
            created_at: '2024-02-22T11:06:09.350Z',
            updated_at: '2024-02-22T11:06:09.350Z',
            order_no: null
          },
          {
            id: 26,
            lesson_mcq_questions_id: 13,
            answer: 'false',
            marked_as_right_answer: true,
            created_at: '2024-02-22T11:06:09.358Z',
            updated_at: '2024-02-22T11:06:09.358Z',
            order_no: null
          }
        ]
      },
      {
        question: {
          id: 14,
          lesson_markup_tools_id: 674,
          question: '10+10=20',
          created_at: '2024-02-22T11:06:09.364Z',
          updated_at: '2024-02-22T11:06:09.364Z'
        },
        question_background_image: null,
        options: [
          {
            id: 27,
            lesson_mcq_questions_id: 14,
            answer: 'true',
            marked_as_right_answer: true,
            created_at: '2024-02-22T11:06:09.381Z',
            updated_at: '2024-02-22T11:06:09.381Z',
            order_no: null
          },
          {
            id: 28,
            lesson_mcq_questions_id: 14,
            answer: 'false',
            marked_as_right_answer: false,
            created_at: '2024-02-22T11:06:09.396Z',
            updated_at: '2024-02-22T11:06:09.396Z',
            order_no: null
          }
        ]
      }
    ],
    background_image: null,
    images: null,
    videos: null
  }
};

export const addPollStageResponseMock = {
  id: '674',
  type: 'lesson_markup_tool',
  attributes: {
    lesson_stage_id: 472,
    lessons_id: 312,
    stage_number: 6,
    title: null,
    question: null,
    videos_url: [],
    description: null,
    countdown_timer: null,
    lesson_stage_name: 'polling_question',
    pairs: [],
    questions: [
      {
        question: {
          id: 13,
          lesson_markup_tools_id: 674,
          question: '2+2=5',
          created_at: '2024-02-22T11:06:09.312Z',
          updated_at: '2024-02-22T11:06:09.312Z'
        },
        question_background_image: null,
        options: [
          {
            id: 25,
            lesson_mcq_questions_id: 13,
            created_at: '2024-02-22T11:06:09.350Z',
            updated_at: '2024-02-22T11:06:09.350Z',
            order_no: null
          },
          {
            id: 26,
            lesson_mcq_questions_id: 13,
            created_at: '2024-02-22T11:06:09.358Z',
            updated_at: '2024-02-22T11:06:09.358Z',
            order_no: null
          }
        ]
      },
      {
        question: {
          id: 14,
          lesson_markup_tools_id: 674,
          question: '10+10=20',
          created_at: '2024-02-22T11:06:09.364Z',
          updated_at: '2024-02-22T11:06:09.364Z'
        },
        question_background_image: null,
        options: [
          {
            id: 27,
            lesson_mcq_questions_id: 14,
            created_at: '2024-02-22T11:06:09.381Z',
            updated_at: '2024-02-22T11:06:09.381Z',
            order_no: null
          },
          {
            id: 28,
            lesson_mcq_questions_id: 14,
            created_at: '2024-02-22T11:06:09.396Z',
            updated_at: '2024-02-22T11:06:09.396Z',
            order_no: null
          }
        ]
      }
    ],
    background_image: null,
    images: null,
    videos: null
  }
};

export const mcqModalProps= {
  open: true,
  onClose: jest.fn(),
  addMcqStage: jest.fn(),
  setMcqfile: jest.fn(),
}

export const mcqSuccessModalProps= {
  successModal: true,
  handleCloseSuccessModal: jest.fn(),
  lessonName: "Lesson 1",
}


export const lessonPropsMock5 = {
  redirectToDashboard: jest.fn(),
  // handleOpenEndedClick:{function (options: { checkedA: boolean; checkedB: boolean; checkedC: boolean; }): void {
  // } },
  handleOpenEndedClick:jest.fn(),
  handleMcqClick:jest.fn(),
  handleMatchClick:jest.fn(),
  handlePollClick:jest.fn(),
  stages: [
    {
      id: 1,
      actionStage : "add_multimedia",
      title: "Title",
      stageNumber: 1,
      stageType: "MCQ",
      attributes: {
        title: "Title",
        stage_number: 1,
        lesson_stage_name: "MCQ",
        questions: [
          {
            question: {
              id: 13,
              lesson_markup_tools_id: 674,
              question: '2+2=5',
              created_at: '2024-02-22T11:06:09.312Z',
              updated_at: '2024-02-22T11:06:09.312Z'
            },
            question_background_image: null,
            options: [
              {
                id: 25,
                lesson_mcq_questions_id: 13,
                answer: 'true',
                marked_as_right_answer: false,
                created_at: '2024-02-22T11:06:09.350Z',
                updated_at: '2024-02-22T11:06:09.350Z',
                order_no: null
              },
              {
                id: 26,
                lesson_mcq_questions_id: 13,
                answer: 'false',
                marked_as_right_answer: true,
                created_at: '2024-02-22T11:06:09.358Z',
                updated_at: '2024-02-22T11:06:09.358Z',
                order_no: null
              }
            ]
          },
          {
            question: {
              id: 14,
              lesson_markup_tools_id: 674,
              question: '10+10=20',
              created_at: '2024-02-22T11:06:09.364Z',
              updated_at: '2024-02-22T11:06:09.364Z'
            },
            question_background_image: null,
            options: [
              {
                id: 27,
                lesson_mcq_questions_id: 14,
                answer: 'true',
                marked_as_right_answer: true,
                created_at: '2024-02-22T11:06:09.381Z',
                updated_at: '2024-02-22T11:06:09.381Z',
                order_no: null
              },
              {
                id: 28,
                lesson_mcq_questions_id: 14,
                answer: 'false',
                marked_as_right_answer: false,
                created_at: '2024-02-22T11:06:09.396Z',
                updated_at: '2024-02-22T11:06:09.396Z',
                order_no: null
              }
            ]
          }
        ],
      },
    },
  ],
  addTextStage: jest.fn(),
  addChartStage: jest.fn(),
  lessonName: "Lesson 1",
};
export const lessonPropsMock7 = {
  redirectToDashboard: jest.fn(),
  handleOpenEndedClick:jest.fn(),
  handleMcqClick:jest.fn(),
  handlePollClick:jest.fn(),
  handleMatchClick:jest.fn(),
  stages: [
    {
      id: 1,
      actionStage :ACTIONS.VENN_DIAGRAM,
      title: "Title",
      stageNumber: 1,
      stageType: 'polling_question',
      attributes: {
        title: "Title",
        stage_number: 1,
        lesson_stage_name: 'polling_question',
        questions: [
          {
            question: {
              id: 13,
              lesson_markup_tools_id: 674,
              question: '2+2=5',
              created_at: '2024-02-22T11:06:09.312Z',
              updated_at: '2024-02-22T11:06:09.312Z'
            },
            question_background_image: null,
            options: [
              {
                id: 25,
                lesson_mcq_questions_id: 13,
                created_at: '2024-02-22T11:06:09.350Z',
                updated_at: '2024-02-22T11:06:09.350Z',
                order_no: null
              },
              {
                id: 26,
                lesson_mcq_questions_id: 13,
                created_at: '2024-02-22T11:06:09.358Z',
                updated_at: '2024-02-22T11:06:09.358Z',
                order_no: null
              }
            ]
          },
          {
            question: {
              id: 14,
              lesson_markup_tools_id: 674,
              question: '10+10=20',
              created_at: '2024-02-22T11:06:09.364Z',
              updated_at: '2024-02-22T11:06:09.364Z'
            },
            question_background_image: null,
            options: [
              {
                id: 27,
                lesson_mcq_questions_id: 14,
                created_at: '2024-02-22T11:06:09.381Z',
                updated_at: '2024-02-22T11:06:09.381Z',
                order_no: null
              },
              {
                id: 28,
                lesson_mcq_questions_id: 14,
                created_at: '2024-02-22T11:06:09.396Z',
                updated_at: '2024-02-22T11:06:09.396Z',
                order_no: null
              }
            ]
          }
        ],
      },
    },
  ],
  addTextStage: jest.fn(),
  addChartStage: jest.fn(),
  lessonName: "Lesson 1",
};
export const lessonPropsMock8 = {
  redirectToDashboard: jest.fn(),
  handleOpenEndedClick:jest.fn(),
  handleMcqClick:jest.fn(),
  handlePollClick:jest.fn(),
  handleMatchClick:jest.fn(),
  stages: [
    {
      id: 1,
      actionStage:ACTIONS.ADD_WORD_CLOUD,
      title: "Title",
      stageNumber: 1,
      stageType: 'open_ended_question',
      attributes: {
        background_image:{
         url:"https//www.com"
        },
        title: "Title",
        stage_number: 1,
        lesson_stage_name: 'open_ended_question',
      },
    },
  ],
  addTextStage: jest.fn(),
  addChartStage: jest.fn(),
  lessonName: "Lesson 1",
  addOpenEndedStage:jest.fn()
};

export const lessonPropsMock11 = {
  redirectToDashboard: jest.fn(),
  handleOpenEndedClick:jest.fn(),
  handleMcqClick:jest.fn(),
  handlePollClick:jest.fn(),
  handleMatchClick:jest.fn(),
  stages: [
    {
      id: 1,
      actionStage:ACTIONS.ADD_POLL ||"polling_question",
      title: "Title",
      stageNumber: 1,
      stageType: 'open_ended_question',
      attributes: {
        background_image:{
         url:"https//www.com"
        },
        title: "Title",
        stage_number: 1,
        lesson_stage_name: 'open_ended_question',
      },
    },
  ],
  addTextStage: jest.fn(),
  addChartStage: jest.fn(),
  lessonName: "Lesson 1",
  addOpenEndedStage:jest.fn()
}

export const lessonPropsMock12 = {
  redirectToDashboard: jest.fn(),
  handleOpenEndedClick:jest.fn(),
  handleMcqClick:jest.fn(),
  handlePollClick:jest.fn(),
  handleMatchClick:jest.fn(),
  stages: [
    {
      id: 1,
      actionStage:ACTIONS.OPEN_ENDED_QUESTION || "open_ended_question",
      title: "Title",
      stageNumber: 1,
      stageType: 'open_ended_question',
      attributes: {
        background_image:{
         url:"https//www.com"
        },
        title: "Title",
        stage_number: 1,
        lesson_stage_name: 'open_ended_question',
      },
    },
  ],
  addTextStage: jest.fn(),
  addChartStage: jest.fn(),
  lessonName: "Lesson 1",
  addOpenEndedStage:jest.fn()
}

export const lessonPropsMock13 = {
  redirectToDashboard: jest.fn(),
  handleOpenEndedClick:jest.fn(),
  handleMcqClick:jest.fn(),
  handlePollClick:jest.fn(),
  handleMatchClick:jest.fn(),
  stages: [
    {
      id: 1,
      actionStage:ACTIONS.ADD_MATCHING_Q,
      title: "Title",
      stageNumber: 1,
      stageType: 'open_ended_question',
      attributes: {
        pairs:[
        {a:"b",c:"d"}
        ],
        background_image:{
         url:"https//www.com"
        },
        title: "Title",
        stage_number: 1,
        lesson_stage_name: 'open_ended_question',
      },
    },
  ],
  addTextStage: jest.fn(),
  addChartStage: jest.fn(),
  lessonName: "Lesson 1",
  addOpenEndedStage:jest.fn()
}


export const lessonPropsMock10 = {
  redirectToDashboard: jest.fn(),
  handleOpenEndedClick:jest.fn(),
  handleMcqClick:jest.fn(),
  handlePollClick:jest.fn(),
  handleMatchClick:jest.fn(),
  stages: [
    {
      id: 1,
      actionStage:ACTIONS.ADD_MCQ || "MCQ",
      title: "Title",
      stageNumber: 1,
      stageType: 'open_ended_question',
      attributes: {
        background_image:{
         url:"https//www.com"
        },
        title: "Title",
        stage_number: 1,
        lesson_stage_name: 'open_ended_question',
      },
    },
  ],
  addTextStage: jest.fn(),
  addChartStage: jest.fn(),
  lessonName: "Lesson 1",
  addOpenEndedStage:jest.fn()
};
export const lessonPropsMock9 = {
  redirectToDashboard: jest.fn(),
  handleOpenEndedClick:jest.fn(),
  handleMcqClick:jest.fn(),
  handlePollClick:jest.fn(),
  handleMatchClick:jest.fn(),
  stages: [
    {
      id: 1,
      title: "Title",
      stageNumber: 1,
      stageType: ACTIONS.ADD_MATCHING_Q,
      attributes: {
        title: "Title",
        stage_number: 1,
        lesson_stage_name: ACTIONS.ADD_MATCHING_Q,
        pairs:[
          {
            "id": 0,
            "pair_question": "aa",
            "pair_answer": "bbb",
            "pair_correct_answer": "aaa"
          },
          {
            "id": 1,
            "pair_question": "bb",
            "pair_answer": "aaa",
            "pair_correct_answer": "bbb"
          }
        ]
      },
    },
  ],
  addTextStage: jest.fn(),
  addChartStage: jest.fn(),
  lessonName: "Lesson 1",
  addOpenEndedStage:jest.fn(),
  setPairs:jest.fn(),
  setPairCount:jest.fn()
};


export const addTextStageResponseMock2 = {
  data: {
    id: 1,
    attributes: {
      title: "Title",
      stage_number: 1,
      assignment_stage_name: "add_text",
    },
  },
};
export const addTextStageDataMock2 = {
  title: "Title",
  description: ["Description"],
  stage_number: 4,
  type: COURSES_PAGES.ASSIGNMENT
};

export const stateAddStagesMock2 = [
  {
    id: 1,
    title: "Title",
    stageNumber: 1,
    stageType: "add_text",
    attributes: {
      title: "Title",
      stage_number: 1,
      assignment_stage_name: "add_text",
    },
  },
];

export const buttonsLayoutPropsMock2 = {
  handleActionChange: jest.fn(),
  addMultiMediaStage:"multimedia",
  setMcqfile:jest.fn(), 
  setPollfile:jest.fn(),
  setOpenEndedQuestionfile:jest.fn(),
  selectedView:COURSES_PAGES.ASSIGNMENT,
  addMultiMediaStageForAssignment:"multimedia",
  saveModalOpen: jest.fn()
  
}

export const getStagesResponseMock2 = {
  data: [
    {
      id: 1,
      attributes: {
        title: "Title",
        stage_number: 1,
        assignment_stage_name: "add_text",
      },
    },
  ],
};

export const stateStagesMockForAssignment = [
  {
    id: 1,
    title: "Title",
    stageNumber: 1,
    attributes: {
      title: "Title",
      stage_number: 1,
      assignment_stage_name: "add_text",
    },
  },
];

export const addMatchingQModalPropsMock = {
  open:true,
  onClose:jest.fn(),
  lessonName:"Lesson 1"
}

export const addKwlChartDataMock2 = {
  title: "Title",
  question: "question",
  description: [
    { topic: "topic1", answer: "answer1" },
    { topic: "topic2", answer: "answer2" },
    { topic: "topic3", answer: "answer3" },
  ],
  stage_number: 2,
  type:COURSES_PAGES.ASSIGNMENT
};

export const addKwlChartResponseMockForAssignment = {
  data: {
    id: 2,
    attributes: {
      title: "Title 2",
      stage_number: 2,
      assignment_stage_name: "kwl_chart",
    },
  },
};

export const addGraphicModalPropsMockForAssignment = {
  openGraphicModal: true,
  handleCloseGraphicModal: jest.fn(),
  handleOpenStudentCountModal: jest.fn(),
  handleActionChange:jest.fn(),
  selectedView:COURSES_PAGES.ASSIGNMENT
};
export const addWordCloudDataMock2 = {
  title: "Title",
  question: "question",
  description: [
    { answer1: ""},
  ],
  stage_number: 2,
  backgroundImage:"image",
  type:COURSES_PAGES.ASSIGNMENT
};
export const addWordCloudResponsePropsMockForAssignment={
  data: {
      id: "511",
      type: "assignment_markup_tool",
      attributes: {
          assignment_id: 2,
          stage_number: 3,
          title: "title",
          description: [
              {
                  "answer": "A",
              },
              {
                "answer2": "B",
              },
              {
                "answer3": "C"
             }
          ],
          countdown_timer: null,
          assignment_stage_name: "add_word_cloud",
          background_image: null,
      }
  }
}
export const mockmcqData2= {
  title: "",
  image: "",
  description: [
    {
      id: 1, isCorrect: true, text: "answer1"
    }
  ],
  type:COURSES_PAGES.ASSIGNMENT
}
export const mockMcqResponseData2={
  data: {
    id: '512',
    type: 'assignment_markup_tool',
    attributes: {
      assignment_id: 312,
      stage_number: 4,
      title: null,
      question: null,
      description: null,
      assignment_stage_name: 'MCQ',
      questions: [
        {
          question: {
            id: 17,
            assignment_markup_tools_id: 676,
            question: '2+2=4',
            created_at: '2024-02-22T12:21:04.394Z',
            updated_at: '2024-02-22T12:21:04.394Z'
          },
          question_background_image: null,
          options: [
            {
              id: 33,
              assignment_mcq_questions_id: 17,
              answer: 'true',
              marked_as_right_answer: false,
              created_at: '2024-02-22T12:21:04.408Z',
              updated_at: '2024-02-22T12:21:04.408Z',
              order_no: null
            }
          ]
        }
      ],
      background_image: null,
    }
  }
};
export const mockpollData2 = {
  title: "",
  image: "",
  description: [
    {
      id: 1,  text: "answer1"
    }
  ],
  type:COURSES_PAGES.ASSIGNMENT,
    double_point: "",
     point: "Tes",
     background_image: "preview.png",
     countdown_timer: "08:18",
     multiple:false
}
export const mockPollResponseData2 = {
  data: {
    id: '676',
    type: 'assignment_markup_tool',
    attributes: {
      assignment_id: 312,
      stage_number: 5,
      title: null,
      question: null,
      description: null,
      assignment_stage_name: 'polling_question',
      questions: [
        {
          question: {
            id: 17,
            assignment_markup_tools_id: 676,
            question: '2+2=4',
            created_at: '2024-02-22T12:21:04.394Z',
            updated_at: '2024-02-22T12:21:04.394Z'
          },
          question_background_image: null,
          options: [
            {
              id: 33,
              assignment_mcq_questions_id	: 17,
              created_at: '2024-02-22T12:21:04.408Z',
              updated_at: '2024-02-22T12:21:04.408Z',
              order_no: null
            }
          ]
        }
      ],
      background_image: null,
    }
  }
};
export const mockOpenEndedData2= {
  title: "",
  image: "",
  description: "",
  type:COURSES_PAGES.ASSIGNMENT,
  double_point: "",
  point: ""
}
export const mockOpenEndedResponseData2={
  data: {
      id: "1243",
      type: "assignment_markup_tool",
      attributes: {
          assignment_id: 312,
          stage_number: 6,
          title: "What have you understand from this lesson",
          question: null,
          description: "Keep in mind that not all websites use cURL commands directly in their interfaces. Some might provide other ways to interact with their APIs, such as through a web-based interface or documentation that allows you to test and explore API endpoints.\n\n\n\n\n\n\n",
          assignment_stage_name: "open_ended_question",
          background_image: null,
      }
  }
};

export const mockOpenEndedQuiz={
  data: {
    id: "1243",
    type: "quiz_markup_tool",
    attributes: {
        assignment_id: 312,
        stage_number: 6,
        title: "What have you understand from this lesson",
        question: null,
        description: "Keep in mind that not all websites use cURL commands directly in their interfaces. Some might provide other ways to interact with their APIs, such as through a web-based interface or documentation that allows you to test and explore API endpoints.\n\n\n\n\n\n\n",
        quiz_stage_name: "open_ended_question",
        background_image: null,
    }
}
};
export const addMatchingQPropsMock2 = {
  title: "Title",
  assignmentId: 1,
  stage_number: 7,
  double_point: "",
  point: "",
  pairs:[
    {
      "id": 0,
      "pair_question": "aa",
      "pair_answer": "bbb",
      "pair_correct_answer": "aaa"
    },
    {
      "id": 1,
      "pair_question": "bb",
      "pair_answer": "aaa",
      "pair_correct_answer": "bbb"
    }
  ],
  type:COURSES_PAGES.ASSIGNMENT
};
export const addMactingQResponseMockForAssignment= {
  data: {
    id: 1,
    attributes: {
      title: "Title",
      stage_number: 7,
      assignment_stage_name: "add_text",
    },
  },
};
export const addMultiMediaStageDataMockForAssignment = {
  title: "Title",
  description: ["Description"],
  stage_number: 4,
  isVideo:true
};
export const addMultiMediaStageResponseMockForAssignment = {
  data: [
    {
      id: '633',
      type: 'assignment_markup_tool',
      attributes: {
        assignment_id: 312,
        stage_number: null,
        title: 'First title',
        question: null,
        videos_url: ['https://youtu.be/22bLNq6iCjU?si=SWQebBxMPwTdfRgV'],
        description: null,
        countdown_timer: null,
        assignment_stage_name: 'add_multimedia',
        background_image: null,
        images: null,
        videos: null,
      },
    },
    {
      id: '634',
      type: 'assignment_markup_tool',
      attributes: {
        assignment_id: 312,
        stage_number: null,
        title: 'Second title',
        question: null,
        videos_url: ['https://youtu.be/22bLNq6iCjU?si=SWQebBxMPwTdfRgV'],
        description: null,
        countdown_timer: null,
        assignment_stage_name: 'add_multimedia',
        pairs: [],
        questions: [],
        background_image: null,
        images: null,
        videos: null,
      },
    },
    {
      id: '635',
      type: 'assignment_markup_tool',
      attributes: {
        assignment_id: 241,
        stage_number: null,
        title: 'Third title',
        question: null,
        videos_url: [null],
        description: null,
        assignment_stage_name: 'add_multimedia',
        questions: [],
        background_image: null,
        images: [
          {
            id: 700,
            url: 'https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBcndDIiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--90cedd2a6e5b66184233e30fcd23817577af7dbe/profile2.jpeg',
          },
        ],
        videos: null,
      },
    },
  ]
};

export const addMcqStageResponseMockForAssignment = {
  id: '674',
  type: 'assignment_markup_tool',
  attributes: {
    assignment_stage_id: 472,
    assignment_id: 312,
    stage_number: 6,
    title: null,
    question: null,
    description: null,
    assignment_stage_name: 'MCQ',
    pairs: [],
    questions: [
      {
        question: {
          id: 13,
          assignment_markup_tools_id: 674,
          question: '2+2=5',
          created_at: '2024-02-22T11:06:09.312Z',
          updated_at: '2024-02-22T11:06:09.312Z'
        },
        question_background_image: null,
        options: [
          {
            id: 25,
            assignment_mcq_questions_id: 13,
            answer: 'true',
            marked_as_right_answer: false,
            created_at: '2024-02-22T11:06:09.350Z',
            updated_at: '2024-02-22T11:06:09.350Z',
            order_no: null
          },
          {
            id: 26,
            assignment_mcq_questions_id: 13,
            answer: 'false',
            marked_as_right_answer: true,
            created_at: '2024-02-22T11:06:09.358Z',
            updated_at: '2024-02-22T11:06:09.358Z',
            order_no: null
          }
        ]
      }
    ],
    background_image: null,
    images: null,
    videos: null
  }
};



export const addMcqStageResponseMockForQuiz = {
  id: '674',
  type: 'quiz_markup_tool',
  attributes: {
    quiz_stage_id: 472,
    quiz_id: 312,
    stage_number: 6,
    title: null,
    question: null,
    description: null,
    quiz_stage_name: 'MCQ',
    pairs: [],
    questions: [
      {
        question: {
          id: 13,
          quiz_markup_tools_id: 674,
          question: '2+2=5',
          created_at: '2024-02-22T11:06:09.312Z',
          updated_at: '2024-02-22T11:06:09.312Z'
        },
        question_background_image: null,
        options: [
          {
            id: 25,
            quiz_mcq_questions_id: 13,
            answer: 'true',
            marked_as_right_answer: false,
            created_at: '2024-02-22T11:06:09.350Z',
            updated_at: '2024-02-22T11:06:09.350Z',
            order_no: null
          },
          {
            id: 26,
            quiz_mcq_questions_id: 13,
            answer: 'false',
            marked_as_right_answer: true,
            created_at: '2024-02-22T11:06:09.358Z',
            updated_at: '2024-02-22T11:06:09.358Z',
            order_no: null
          }
        ]
      }
    ],
    background_image: null,
    images: null,
    videos: null
  }
};




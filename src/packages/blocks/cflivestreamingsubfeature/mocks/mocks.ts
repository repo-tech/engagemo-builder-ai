import { ACTIONS } from "../../../components/src/types";

export const studentCommentsMock = {
  messages: [
    {
      room: "test",
      name: "user",
      message: "text",
      createdAt: {
        seconds: 1707907572,
        },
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
      description: ["text"],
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
    },
  },
};

export const liveScreenMock7 = {
  showQuestion:false,
  stage:{
    attributes:{
      pairs:[
        {
          id: 0,
          pair_question: "aa",
          pair_answer: "bbb",
          pair_correct_answer: "aaa"
        },
        
      ]
    }
  }
};

export const wordCloudLiveScreenMock = {
  currentStage: {
    attributes: {
      lesson_stage_name: ACTIONS.ADD_WORD_CLOUD,
      title: "text",
      description: [
        { answer1: ""},
      ],
    },
  },
};


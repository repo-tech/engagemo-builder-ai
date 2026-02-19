import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";

import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
const navigation = require("react-navigation");
import Comments from "../../src/Comments.web";

const screenProps = {
    navigation: navigation,
    id: "Comments",
    tooltipPos: {},
    stageId: "1",
    setOpenComment: jest.fn(),
    setAnchorEl:jest.fn(),
    comment:{id: "1",
      commentDesc: "comment",
     hozPos:"1",
     verPos:"2",
     name:"string",
     createdAt:"string"},
     getCommentData:jest.fn(),
     anchorEl:null,
     anchorEll:null,
    setAnchorEll:jest.fn(),
    removeCommentIcon:jest.fn(),
    commentArr: [{
      id: "1",
      commentDesc: "erdftgyhj",
      hozPos: "339.09999084472656",
      verPos: "0",
      name: "Mary",
      createdAt: "2024-07-01T05:30:41.261Z",
    }],
  removeCommentIconn:jest.fn(),
  handleRemoveComment:jest.fn(),
  enableLimitSnackbar:jest.fn()
  }
  const screenProps1 = {
    navigation: navigation,
    id: "Comments",
    tooltipPos: {},
    stageId: "1",
    setOpenComment: jest.fn(),
    setAnchorEl:jest.fn(),
    comment:{id: "1",
      commentDesc: "comment",
     hozPos:"1",
     verPos:"2",
     name:"string",
     createdAt:"string"},
     getCommentData:jest.fn(),
     anchorEl:'<div></div>',
     anchorEll:null,
    setAnchorEll:jest.fn(),
    removeCommentIcon:jest.fn(),
    commentArr: [{
      id: "1",
      commentDesc: "erdftgyhj",
      hozPos: "339.09999084472656",
      verPos: "0",
      name: "Mary",
      createdAt: "2024-07-01T05:30:41.261Z",
    }],
  removeCommentIconn:jest.fn(),
  handleRemoveComment:jest.fn(),
  enableLimitSnackbar:jest.fn()
  }
const feature = loadFeature(
  "./__tests__/features/comments-scenario.web.feature"
);

defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });
  beforeEach(() => {
    const mockEndContainer = {
      nodeType: 3,
      textContent: 'end',
      previousSibling: {
        textContent: 'middle',
        previousSibling: {
          textContent: 'start',
          previousSibling: null,
        },
      },
      parentNode: { nodeType: 1 },
    };
    const mockRange = {
      setStart: jest.fn(),
      setEnd: jest.fn(),
      commonAncestorContainer: {
        nodeName: "BODY",
        ownerDocument: document,
      },
      getBoundingClientRect: jest.fn().mockReturnValue({
        top: 10, 
        left: 10, 
        right: 50, 
        bottom: 40, 
        width: 40, 
        height: 30
      }),
      getClientRects: jest.fn().mockReturnValue([{
        top: 10, 
        left: 10, 
        right: 50, 
        bottom: 40, 
        width: 40, 
        height: 30
      }]),
      toString: jest.fn().mockReturnValue("mocked selected text"),
      extractContents: jest.fn().mockImplementation(() => {
        const frag = document.createDocumentFragment();
        const span = document.createElement('span');
        span.textContent = 'test';
        frag.appendChild(span);
        return frag;
      }),
      insertNode : jest.fn(),
      startContainer: { nodeType: 3, parentNode: { nodeType: 1 }, textContent: 'start' },
      endContainer: mockEndContainer,
    };
    const mockSelection = {
      rangeCount: 1,
      isCollapsed: false,
      getRangeAt: jest.fn(() => mockRange),
      addRange: jest.fn(),
      removeAllRanges: jest.fn(),
      collapse: jest.fn(),
      toString: () => "mocked selected text",
      type: "Range", 
      anchorNode: null,
      collapseToEnd: jest.fn(),  
    collapseToStart: jest.fn(), 
    removeRange: jest.fn(),  
      anchorOffset: 0,
      focusNode: null,
      focusOffset: 0,
      containsNode: jest.fn(),
      extend: jest.fn(),
      selectAllChildren: jest.fn(),
      deleteFromDocument: jest.fn(),
      setPosition: jest.fn(),
      setBaseAndExtent: jest.fn(),
      empty: jest.fn()
    };
    Object.defineProperty(window, 'getSelection', {
      value: jest.fn().mockReturnValue(mockSelection),
      writable: true
    });
  });
  test("Comments component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: Comments;
    given("Comments loading", () => {
      wrapper = shallow(<Comments {...screenProps} />);
    });
    when("Comments will load with out errors", () => {
      instance = wrapper.instance() as Comments;
    })
    then("Comments will load with out errors", () => {
      window.getSelection = jest.fn();
      expect(wrapper).toBeTruthy();
    });
    then("Comments functions are executed with out errors", () => {
      const commentModal= wrapper.find(`[data-test-id="add-comment"]`)
      const handleCloseDeleteModal: any = commentModal.prop("onClose")
      handleCloseDeleteModal();
      wrapper.find(`[data-test-id="comment-name"]`).at(0).simulate("change", {
        target: { value: "RoR Developers" },
      })
      wrapper.find(`[data-test-id="create-option"]`).at(0).simulate("click",{ preventDefault: jest.fn() })
     
       window.getSelection = jest.fn();
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          "data": {
              "id": "127",
              "type": "add_comment",
              "attributes": {
                  "id": 127,
                  "comment_description": "Need to explain better way ",
                  "lesson_markup_tools_id": null,
                  "quiz_markup_tool_id": 778,
                  "assignment_markup_tool_id": null,
                  "horizontal": "561.117",
                  "vertical": "145",
                  "created_at": "2024-06-27T08:53:20.811Z",
                  "updated_at": "2024-06-27T08:53:20.811Z",
                  "account": {
                      "data": {
                          "id": "262",
                          "type": "account",
                          "attributes": {
                              "email": "mary123@gmail.com",
                              "full_name": "Mary",
                              "activated": true,
                              "gender": "female",
                              "date_of_birth": null,
                              "institution": "IIT",
                              "summary": "Good teacher",
                              "school_admin": 218,
                              "grade_id": null,
                              "course": null,
                              "teacher_id": null,
                              "full_phone_number": "",
                              "profile_status": "complete",
                              "role": "Teacher",
                              "password": "Password@123",
                              "phone_number": null,
                              "date_created": "30/10/2023",
                              "student_count": 9,
                              "teacher_count": 88,
                              "classes": [],
                              "updated_at": "2023-10-30T10:07:43.353Z"
                          }
                      }
                  }
              }
          }
      }
      );
      instance.apiCreateCommentCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Success", receivedReqApiMessage);
      expect(wrapper).toBeTruthy();
    });
    then("Comments functions are executed with error if storage limit is reached", () => {
      const commentModal= wrapper.find(`[data-test-id="add-comment"]`)
      const handleCloseDeleteModal: any = commentModal.prop("onClose")
      handleCloseDeleteModal();
      wrapper.find(`[data-test-id="comment-name"]`).at(0).simulate("change", {
        target: { value: "RoR Developers" },
      })
      wrapper.find(`[data-test-id="create-option"]`).at(0).simulate("click",{ preventDefault: jest.fn() })
     
       window.getSelection = jest.fn();
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { error: "Request size exceeds the 2 GB limit." }
      );
      instance.apiCreateCommentCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Success", receivedReqApiMessage);
      expect(wrapper).toBeTruthy();
    });
  });
  test("Comments component render to show comment", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: Comments;
    given("Comments component render to show comment loading", () => {
      wrapper = shallow(<Comments {...screenProps1} />);
    });
    when("Comments renders to show comment will load with out errors", () => {
      instance = wrapper.instance() as Comments;
    })
    then("Comments component render to show comment will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("Edit and delete functions are executed with out errors", () => {
      wrapper.find(`[data-test-id="delete-option"]`).at(0).simulate("click",{ preventDefault: jest.fn() })
     const deleteModal= wrapper.find(`[data-test-id="delete-modal"]`)
      const handleCloseDeleteModal: any = deleteModal.prop("handleCloseDeleteModal")
      handleCloseDeleteModal();
      
      const deleteCommentApi: any = deleteModal.prop("deleteCommentApi")
      deleteCommentApi();

      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          "message": "Comment Delete Successfully"
      }
      );
      instance.apiDeleteCommentCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Success", receivedReqApiMessage);
      expect(wrapper).toBeTruthy();
      wrapper.find(`[data-test-id="edit-option"]`).at(0).simulate("click",{ preventDefault: jest.fn() })
      wrapper.find(`[data-test-id="update-option"]`).at(0).simulate("click",{ preventDefault: jest.fn() })
     wrapper.setState({isEdit:true})

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          "data": {
              "id": "127",
              "type": "add_comment",
              "attributes": {
                  "id": 127,
                  "comment_description": "Need to explain better way ",
                  "lesson_markup_tools_id": null,
                  "quiz_markup_tool_id": 778,
                  "assignment_markup_tool_id": null,
                  "horizontal": "561.117",
                  "vertical": "145",
                  "created_at": "2024-06-27T08:53:20.811Z",
                  "updated_at": "2024-06-27T08:53:20.811Z",
                  "account": {
                      "data": {
                          "id": "262",
                          "type": "account",
                          "attributes": {
                              "email": "mary123@gmail.com",
                              "full_name": "Mary",
                              "activated": true,
                              "gender": "female",
                              "date_of_birth": null,
                              "institution": "IIT",
                              "summary": "Good teacher",
                              "school_admin": 218,
                              "grade_id": null,
                              "course": null,
                              "teacher_id": null,
                              "full_phone_number": "",
                              "profile_status": "complete",
                              "role": "Teacher",
                              "password": "Password@123",
                              "phone_number": null,
                              "date_created": "30/10/2023",
                              "student_count": 9,
                              "teacher_count": 88,
                              "classes": [],
                              "updated_at": "2023-10-30T10:07:43.353Z"
                          }
                      }
                  }
              }
          }
      }
      );
      instance.updateCommentCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Success", receivedReqApiMessage);
      expect(wrapper).toBeTruthy();
      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { error: "Request size exceeds the 2 GB limit." }
      );
      instance.updateCommentCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Success", receivedReqApiMessage);
      expect(wrapper).toBeTruthy();
    });
  });
});

import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";

import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import Notes from "../../src/Notes.web";
import TeacherNotes from "../../src/Teacher/TeacherNotes.web";
import AddEditNotesModal from "../../src/Teacher/components/AddEditNotesModal";
import DeleteNotesModal from "../../src/Teacher/components/DeleteNotesModal.web";
import SaveNotesPopup from "../../src/Teacher/components/SaveNotesPopup.web";
import NotesController from "../../src/NotesController";
import { 
  addEditModalpropsMock, 
  addNotesResponseMock, 
  deleteModalPropsMock, 
  getNotesForLessonResponseMock, 
  updateNotesResponseMock 
} from "../../mocks/mocks";
const navigation = require("react-navigation");

const screenProps = {
  navigation: navigation,
  id: "Notes",
  handleCloseModal: jest.fn(),
  open: { show: false, type: "Add", id: 1, name: "lesson", itemType:"lesson" },
  handleShowNotesIcon: jest.fn(),
};

const feature = loadFeature(
  "./__tests__/features/Notes-scenario.web.feature"
);

defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });

  test("User navigates to Notes", ({ given, when, then }) => {
    let exampleBlockA: ShallowWrapper;
    let instance: Notes;

    given("I am a User loading Notes", () => {
      exampleBlockA = shallow(<Notes {...screenProps} />);
    });

    when("I navigate to the Notes", () => {
      instance = exampleBlockA.instance() as Notes;
    });

    then("Notes will load with out errors", () => {
      expect(exampleBlockA).toBeTruthy();
    });

    then("I can enter text with out errors", () => {
      let textInputComponent = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "txtInput"
      );
      const event = {
        preventDefault() { },
        target: { value: "hello@aol.com" },
      };
      // textInputComponent.simulate("change", event);
    });

    then("I can select the button with with out errors", () => {
      let buttonComponent = exampleBlockA.findWhere(
        (node) => node.prop("data-test-id") === "btnAddExample"
      );
      // buttonComponent.simulate("press");
      expect(exampleBlockA).toBeTruthy();
    });

    then("I can leave the screen with out errors", () => {
      instance.componentWillUnmount();
      expect(exampleBlockA).toBeTruthy();
    });
  });
  test("Teacher Notes component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("Teacher Notes component loading", () => {
      wrapper = shallow(<TeacherNotes {...screenProps} />);
    });
    then("Teacher Notes component will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("AddEditNotes component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("AddEditNotes component loading", () => {
      wrapper = shallow(<AddEditNotesModal {...addEditModalpropsMock} />);
    });
    then("AddEditNotes component will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("AddEditNote for handleSave will load with out errors", () => {
      const submitBtn: any = wrapper.find(`[data-test-id="save-btn"]`).at(0)
      const handleSave: any = submitBtn.prop("handleClick")
      handleSave({ target: {} })
      expect(wrapper).toBeTruthy();
      const handleChange: any = wrapper.find(`[data-test-id="change-input"]`).at(0)
      const onChange: any = handleChange.prop("onChange")
      onChange({ target: {value:"notes"} })
      expect(wrapper).toBeTruthy();
    });
  });
  test("DeleteNotesModal component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("DeleteNotesModal component loading", () => {
      wrapper = shallow(<DeleteNotesModal {...deleteModalPropsMock} />);
    });
    then("DeleteNotesModal component will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("DeleteNotesModal for delete note will load with out errors", () => {
      const submitBtn: any = wrapper.find(`[data-test-id="delete-btn"]`).at(0)
      const handleDelete: any = submitBtn.prop("handleClick")
      handleDelete({ target: {} })
      expect(wrapper).toBeTruthy();
    });
  });
  test("SaveNotesModal component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    given("SaveNotesModal component loading", () => {
      wrapper = shallow(<SaveNotesPopup {...{ handleCloseSavedSuccessPopUp: jest.fn() }} />);
    });
    then("SaveNotesModal component will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("NotesController component", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let instance: NotesController;
    let message: Message;
    given("NotesController loading", () => {
      wrapper = shallow(<Notes {...screenProps} />);
      instance = wrapper.instance() as NotesController;
    });
    then("addNotes will execute without error", () => {
      instance.addNotes(399, "notes")
      window.localStorage.setItem("authToken", "token");
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        addNotesResponseMock
      );
      instance.apiAddNotesId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    })
    then("updateNotesApi will execute without error", () => {
      instance.updateNoteData(31, "notes")
      window.localStorage.setItem("authToken", "token");
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        updateNotesResponseMock
      );
      instance.apiUpdateNoteDataId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    })
    then("deleteNoteApi will execute without error", () => {
      instance.deleteNoteApi()
      window.localStorage.setItem("authToken", "token");
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { message: "Delete Successfully." }
      );
      instance.apiDeleteNoteCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    })
    then("getNotesData will execute without error", () => {
      instance.getNotesData()
      window.localStorage.setItem("authToken", "token");
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        getNotesForLessonResponseMock
      );
      instance.apiGetNoteDataCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);
    })
    then("handleOpenSavedSuccessModal will load without error", () => {
      instance.handleOpenSavedSuccessModal()
      screenProps.handleCloseModal()
      instance.setState({showSaveNotesSuccessModal:true})
    })
    then("handleOpenDeleteModal will load without error", () => {
      instance.handleOpenDeleteModal()
      screenProps.handleCloseModal()
      instance.setState({showDeletePopUp: true, lessonName:"lesson"})
    })
    then("handleCloseSavedSuccessPopUp will load without error", () => {
      instance.handleCloseSavedSuccessPopUp()
      instance.setState({showSaveNotesSuccessModal: false,lessonName:"" })
      instance.setState({notesList:{note:""}})
      screenProps.handleShowNotesIcon()
    })
    then("handleChangeNotesInput will load without error", () => {
      instance.handleChangeNotesInput("note")
      instance.setState({notesList:{note:"note"}})
    })
    then("handleCloseDeleteModal will load without error", ()=>{
      instance.handleCloseDeleteModal()
      instance.setState({ showDeletePopUp: false,lessonName:"" });
      instance.setState({notesList:{note:""}})
    })
  })
});

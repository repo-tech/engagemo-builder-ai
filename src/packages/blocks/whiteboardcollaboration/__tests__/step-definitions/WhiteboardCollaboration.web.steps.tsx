import { defineFeature, loadFeature } from "jest-cucumber";
import { mount, shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";
import { fabric } from "fabric";
import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React, { useRef } from "react";
import WhiteboardCollaboration from "../../src/WhiteboardCollaboration.web";
import socketIO, { io } from "socket.io-client";
import WhiteboardCollaborationController, { configJSON } from "../../src/WhiteboardCollaborationController";
import { Roles } from "../../../../components/src/types";
const firebase = require('firebase');
import "../../../../components/src/typesCustom/EraserFabric"
require('firebase/firestore');

const navigation = require("react-navigation");

const screenProps = {
  navigation: navigation,
  id: "WhiteboardCollaboration",
  fullscreen:true,
  saveCurrentCanvas:jest.fn().mockImplementation((flag:boolean) => flag),
  getCanvas:false
};
const feature = loadFeature(
  "./__tests__/features/WhiteboardCollaboration-scenario.web.feature"
);
let colName : string = ""
const getCanvasMock = () => {
  return {"canvas":"{\"version\":\"5.3.0\",\"objects\":[{\"type\":\"path\",\"version\":\"5.3.0\",\"originX\":\"left\",\"originY\":\"top\",\"left\":301.77,\"top\":91.57,\"width\":224,\"height\":20,\"fill\":null,\"stroke\":\"rgb(0, 0, 0)\",\"strokeWidth\":1,\"strokeDashArray\":null,\"strokeLineCap\":\"round\",\"strokeDashOffset\":0,\"strokeLineJoin\":\"round\",\"strokeUniform\":false,\"strokeMiterLimit\":10,\"scaleX\":1,\"scaleY\":1,\"angle\":0,\"flipX\":false,\"flipY\":false,\"opacity\":1,\"shadow\":null,\"visible\":true,\"backgroundColor\":\"\",\"fillRule\":\"nonzero\",\"paintFirst\":\"fill\",\"globalCompositeOperation\":\"source-over\",\"skewX\":0,\"skewY\":0,\"path\":[[\"M\",302.2656625976563,112.06666564941406],[\"Q\",302.26666259765625,112.06666564941406,302.26666259765625,111.56666564941406],[\"Q\",302.26666259765625,111.06666564941406,302.76666259765625,111.06666564941406],[\"Q\",303.26666259765625,111.06666564941406,310.76666259765625,111.56666564941406],[\"Q\",318.26666259765625,112.06666564941406,324.76666259765625,112.06666564941406],[\"Q\",331.26666259765625,112.06666564941406,341.26666259765625,112.06666564941406],[\"Q\",351.26666259765625,112.06666564941406,356.76666259765625,112.06666564941406],[\"Q\",362.26666259765625,112.06666564941406,369.26666259765625,112.06666564941406],[\"Q\",376.26666259765625,112.06666564941406,383.76666259765625,111.56666564941406],[\"Q\",391.26666259765625,111.06666564941406,398.26666259765625,109.56666564941406],[\"Q\",405.26666259765625,108.06666564941406,411.26666259765625,106.56666564941406],[\"Q\",417.26666259765625,105.06666564941406,423.76666259765625,103.56666564941406],[\"Q\",430.26666259765625,102.06666564941406,450.76666259765625,97.06666564941406],[\"Q\",471.26666259765625,92.06666564941406,488.26666259765625,92.06666564941406],[\"Q\",505.26666259765625,92.06666564941406,515.7666625976562,92.06666564941406],[\"L\",526.2676625976562,92.06666564941406]]}],\"background\":\"white\"}"}
}
jest.mock("firebase", () => {
  const mFirestore: any = {
    collection: jest.fn((collectionName:string) => {colName=collectionName;
    return mFirestore}),
    where: jest.fn(() => mFirestore),
    doc: jest.fn(() => mFirestore),
    update: jest.fn(() => mFirestore),
    set: jest.fn(() => mFirestore),
    onSnapshot: jest.fn((callback) => {
          if(colName == "canvas") {
            const mockSnapshot = {
              docs: [{
                data:()=>getCanvasMock()}]
            };
            callback(mockSnapshot);
          }
        }),
  };
  return {
    initializeApp: jest.fn(),
    apps:[],
    firestore: jest.fn(() => mFirestore),
  };
});

jest.mock("../../../../framework/src/StorageProvider", () => {
  return {
      set:jest.fn(()=>true),
      get: jest.fn(()=>'{"version":"5.3.0","objects":[],"background":"white"}' ),
      remove: jest.fn(),
  };
});

defineFeature(feature, (test) => {
  let canvasRef: any;
  beforeEach(() => {
    jest.resetModules();
    canvasRef = document.createElement('canvas');
    const ctx = canvasRef.getContext('2d');
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
    jest.doMock("jest-canvas-mock", () => ({ Platform: { OS: "web" } }));
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: jest.fn().mockImplementation(query => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      }))
    });
    jest.mock('react', () => {
      const originReact = jest.requireActual('react');
      const canvas = jest.fn();
      return {
        ...originReact,
        useRef: canvas,
      };
    });
    let mockEmitter = jest.fn();
    beforeEach(() => {
      jest.mock('socket.io-client', () => {
        const mockedSocket = {
          emit: mockEmitter,
          on: jest.fn((event: string, callback: Function) => { }),
        };
        return jest.fn(() => {
          return mockedSocket;
        }
        );
      });
    });
  });
  // jest.mock("firebase/app", () => {
  //   const firestore = jest.fn();
  //   firestore.mockReturnValue({
  //     collection: jest.fn().mockReturnThis(),
  //     where: jest.fn().mockReturnThis(),
  //     onSnapshot: jest.fn(),
  //   });
  //   return { firestore };
  // });
  test("WhiteboardCollaboration component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: any
    jest.mock('fabric', () => {
      const mockFabric = {
        Line: jest.fn().mockImplementation(() => ({
          // Mock any necessary methods and properties
          set: jest.fn(),
          angle: 45, // Mocked angle for testing
        })),
        Triangle: jest.fn().mockImplementation(() => ({
          // Mock any necessary methods and properties
          set: jest.fn(),
        })),
        Group: jest.fn().mockImplementation(() => ({
          // Mock any necessary methods and properties
          set: jest.fn(),
        })),
      };
      return mockFabric;
    });

    given("WhiteboardCollaboration loading", () => {
      wrapper = shallow(<WhiteboardCollaboration {...screenProps} />);
      instance = wrapper.instance() as WhiteboardCollaborationController;
    });

    then("WhiteboardCollaboration will load with out errors", () => {
      expect(wrapper).toBeTruthy();
      const canvasMock: any = {
        getActiveObject: jest.fn(
          () => ({
            type: "textbox",
            get: jest.fn(),
            set: jest.fn(),
        })),
        getActiveObjects: jest.fn(
          ()=>([{type:"textbox",
            get: jest.fn(),
            set: jest.fn(),
            isType: jest.fn(()=>true)
            }])),
        remove: jest.fn(),
        add: jest.fn(),
        renderAll: jest.fn(),
        removeAllRanges: jest.fn(),
        dispose: jest.fn(),
        loadFromJSON: jest.fn(),
        getObjects: jest.fn(()=>{
          return ([{
            selectable:true
          }])
        }),
        discardActiveObject:jest.fn(()=>canvasMock),
        getPointer:jest.fn(()=>({x:10,y:10})),
        selection:true,
        viewportTransform:jest.fn(()=>[0,0,0,10,20]),
        freeDrawingBrush:{
          color:'red'
        }
      };
      instance.canvas = canvasMock;
      instance.componentWillUnmount();
      instance.handleEraser(); 
      instance.onObjectSelected();
      instance.canvas = "{}"
      wrapper.setProps({fullscreen:false,getCanvas:true})
      wrapper.update()
      instance.canvas = canvasMock
      wrapper.update()
      
      let buttonComponent2 = wrapper.findWhere(
        (node) => node.prop("data-testId") === "textToolId"
      );
      buttonComponent2.simulate("click");
      let buttonComponent7 = wrapper.findWhere(
        (node) => node.prop("data-testId") === "undoId"
      );
      buttonComponent7.simulate("click");
      let buttonComponent8 = wrapper.findWhere(
        (node) => node.prop("data-testId") === "redoId"
      );
      buttonComponent8.simulate("click");

      let panIcon = wrapper.findWhere(
        (node) => node.prop("data-testId") === "panIcon"
      );
      panIcon.simulate("click");
      panIcon.simulate("click");
      let buttonComponent9 = wrapper.findWhere(
        (node) => node.prop("data-testId") === "deleteId"
      );
      buttonComponent9.simulate("click");
      instance.onObjectSelected();
      let buttonComponent10 = wrapper.findWhere(
        (node) => node.prop("data-testId") === "familyId"
      );
      buttonComponent10.simulate("change", { target: { event: { value: "abc" } } })
      let buttonComponent11 = wrapper.findWhere(
        (node) => node.prop("data-testId") === "fontSizeId"
      );
      buttonComponent11.simulate("change", { target: { event: { value: "abc" } } })
      let buttonComponent12 = wrapper.findWhere(
        (node) => node.prop("data-testId") === "addRectangleId"
      );
      buttonComponent12.simulate("click");
      buttonComponent12.simulate("click");
      buttonComponent12.simulate("click");
      let buttonComponent15 = wrapper.findWhere(
        (node) => node.prop("data-testId") === "rectId"
      );
      buttonComponent15.simulate("click");
      let buttonComponent16 = wrapper.findWhere(
        (node) => node.prop("data-testId") === "circleId"
      );
      buttonComponent16.simulate("click");
      let buttonComponent17 = wrapper.findWhere(
        (node) => node.prop("data-testId") === "polyId"
      );
      buttonComponent17.simulate("click");
      let buttonComponent18 = wrapper.findWhere(
        (node) => node.prop("data-testId") === "starId"
      );
      buttonComponent18.simulate("click");
      let buttonComponent19 = wrapper.findWhere(
        (node) => node.prop("data-testId") === "triangleId"
      );
      buttonComponent19.simulate("click");
      let buttonComponent20 = wrapper.findWhere(
        (node) => node.prop("data-testId") === "squareRectId"
      );
      buttonComponent20.simulate("click");
         // Find the canvas element
        const canvasObj = wrapper.findWhere(
          (node) => node.prop("id") === "canvasId"
        );
        canvasObj.simulate('mousedown',{test:true});
        instance.handleMouseDown({e:true});
        instance.handleMouseMove({e:true});
        instance.handleMouseUp()

        buttonComponent18.simulate("click");
        let colorPicker = wrapper.findWhere(
          (node) => node.prop("data-testId") === "colorPickerState"
        );
        // colorPicker.simulate("change",{hex:'F00'});
        // colorPicker.at(0).props().onChange({hex:'F00'})
    })
  });
  
  test("WhiteboardCollaborationController component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: any
    let canvasMock:any
    (window as any).getSelection = jest.fn(() => ({
      isCollapsed: false,
      getRangeAt: jest.fn(() => ({
        surroundContents: jest.fn(),
      })),
      removeAllRanges: jest.fn(),
    }));
    given("WhiteboardCollaborationController loading", () => {
      canvasMock = {
        getActiveObject: jest.fn(
          () => ({
            type: "textbox",
            get: jest.fn(),
            set: jest.fn(),
          })),
          getActiveObjects: jest.fn(
            () => ([{
              type: "textbox",
              isType: jest.fn(()=>true),
              get: jest.fn(),
              set: jest.fn(),
              fill :'red',
              stroke: 'red'
            }])),
        remove: jest.fn(),
        add: jest.fn(),
        renderAll: jest.fn(),
        removeAllRanges: jest.fn(),
        dispose: jest.fn(),
        loadFromJSON: jest.fn(),
        getObjects: jest.fn(),
        on: jest.fn(),
        off: jest.fn(),
        toJSON: jest.fn(),
        getPointer: jest.fn(),
        clear: jest.fn(),
        setBackgroundColor: jest.fn(),
        discardActiveObject:jest.fn(()=>canvasMock),
        freeDrawingBrush:{
          color:'red'
        }
      };
      wrapper = shallow(<WhiteboardCollaboration {...screenProps} />);
      instance = wrapper.instance() as WhiteboardCollaborationController;
      instance.canvas = canvasMock;
    });
    then("WhiteboardCollaborationController will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    })
    then('componentDidMount function call', async () => {
      window.localStorage.setItem("role", "Teacher");
      instance.setState({
        canvasRef: {
          current: document.createElement('canvas'), // Mock canvas ref
        }
      })


    instance.canvasRef = instance.state.canvasRef;
      instance.componentDidMount()
      
      instance.setState({
        canvas: new fabric.Canvas(instance.canvasRef.current, {
          backgroundColor: "white",
          isDrawingMode: false,
        })
      })

    })
    then('addArrow function call', async () => {
      instance.addArrow();

      const line = new fabric.Line([50, 50, 150, 150], {
        stroke: "blue",
        strokeWidth: 2,
        selectable: true,
      });
      const angle = Math.atan2(150 - 50, 150 - 50) * (180 / Math.PI);
      const triangle = new fabric.Triangle({
        left: 163,
        top: 155,
        width: 10,
        height: 10,
        fill: "blue",
        angle: angle + 90,
        selectable: true,
      });

      const group = new fabric.Group([line, triangle], {
        selectable: true,
      });

      instance.canvas?.add(group);
    })
    then('handleChange2 function call', async () => {
      let color = { hex: "#000" }
      instance.canvas = canvasMock;
      instance.handleChange2(color)
      instance.setState({ color: color.hex });
      instance.applyColor(color.hex);
    })
    then('handleEraser function call', async () => {
      instance.handleEraser(); 
      instance.onObjectSelected();
    })
    then('addText function call', async () => {
      instance.addText()
      instance.setState({
        textModal: false, open: false,
        selectedTool: "text"
      });
    })
    then('addCircle function call', async () => {
      instance.addCircle()
      instance.setState({ eraserMode: true, selectedTool: "eraser" });
    })
    then('saveCanvasState function call', async () => {
      instance.saveCanvasState()
      instance.setState({ undoStack: [], currentIndex: 0 + 1 });
    })
    then('undo function call', async () => {
      instance.setState({ undoStack: [{ abc: "123" }, { abc: "123" }] })
      instance.undo()
      instance.setState({ selectedTool: "undo", currentIndex: 2 })
      const prevState = [{ abc: "123" }];
      instance.canvas?.loadFromJSON(prevState, () => {
        instance.canvas?.renderAll();
        instance.setState({ undoStack: [], currentIndex: 1 });
      })
    })
    then('redo function call', async () => {
      instance.setState({ selectedTool: "redo", currentIndex: 0, undoStack: [{ abc: "123" }, { abc: "123" }] })
      instance.redo()
      const nextState = [{ abc: "123" }];
      instance.canvas?.loadFromJSON(nextState, () => {
        instance.canvas?.renderAll();
        instance.setState({ undoStack: [], currentIndex: 1 });
      })
    })
    then('deleteObject function call', async () => {
      instance.deleteObject()
      instance.setState({ selectedTool: "delete" })
    })
    then('addRoundedRectangle function call', async () => {
      instance.addRoundedRectangle()
      instance.setState({ selectedTool: "delete" })
    })
    then('addRectangle function call', async () => {
      instance.addRectangle()
      instance.setState({ selectedTool: "delete" })
    })
    then('toggleBold function call', async () => {
      instance.toggleBold()
      instance.setState({ selectedTool: "delete" })
    })
    then('activatePen function call', async () => {
      instance.activatePen()
      instance.setState({ penStop: !true, selectedTool: "pen" })
      let penClick = wrapper.findWhere(
        (node:any) => node.prop("data-testId") === "highlighterId"
      );
      penClick.simulate("click");
    })
    then('drawPolygon function call', async () => {
      instance.drawPolygon()
      instance.setState({ selectedTool: "delete" })
    })
    then('drawStar function call', async () => {
      instance.drawStar()
      instance.setState({ selectedTool: "delete" })
    })
    then('drawTriangle function call', async () => {
      instance.drawTriangle()
      instance.setState({ selectedTool: "delete" })
    })
    then('handleChange function call', async () => {
      instance.handleChange()
      instance.setState({ selectedFontFamily: {} });
      let selection = window.getSelection()
      const range = selection?.getRangeAt(0);
      const span = document.createElement('span');
      range?.surroundContents(span);
      selection?.removeAllRanges();
    })
    then('handleFontSize function call', async () => {
      instance.handleFontSize()
      instance.setState({ selectedFontFamily: {} });
      let selection = window.getSelection()
      const range = selection?.getRangeAt(0);
      const span = document.createElement('span');
      range?.surroundContents(span);
      selection?.removeAllRanges();
      instance.setState({ selectedFontSize: {} })
    })
    then('applyColor function call', async () => {
      let color = { hex: "#000" }
      instance.applyColor(color)
      const activeObject = instance.canvas?.getActiveObject();
      instance.canvas?.renderAll();

    })
    then('onObjectModified function call', async () => {
      instance.onObjectModified()
      instance.saveCanvasState()
      instance.setCanvasInFirebase()
    })

    then('setCanvasInFirebase function call', async () => {
      instance.setCanvasInFirebase()
    })
    then('printCanvas function call', async () => {
      let Data = {
        "version": "5.3.0",
        "background": "white",
        "objects": [
          {
            "fill": "blue",
            "stroke": "black",
            "type": "polygon",
            "width": 100,
            "strokeDashArray": null,
            "globalCompositeOperation": "source-over",
            "top": 45,
            "backgroundColor": "",
            "scaleX": 1,
            "angle": 0,
            "opacity": 1,
            "skewX": 0,
            "strokeMiterLimit": 4,
            "strokeDashOffset": 0,
            "height": 90,
            "originX": "left",
            "strokeUniform": false,
            "fillRule": "nonzero",
            "skewY": 0,
            "points": [
              {
                "y": 0,
                "x": 50
              },
              {
                "x": 65,
                "y": 30
              },
              {
                "x": 100,
                "y": 30
              },
              {
                "y": 50,
                "x": 75
              },
              {
                "x": 85,
                "y": 90
              },
              {
                "y": 70,
                "x": 50
              },
              {
                "y": 90,
                "x": 15
              },
              {
                "y": 50,
                "x": 25
              },
              {
                "y": 30,
                "x": 0
              },
              {
                "y": 30,
                "x": 35
              }
            ],
            "flipX": false,
            "scaleY": 1,
            "version": "5.3.0",
            "originY": "top",
            "shadow": null,
            "strokeWidth": 2,
            "flipY": false,
            "left": 24,
            "visible": true,
            "strokeLineJoin": "miter",
            "paintFirst": "fill",
            "strokeLineCap": "butt"
          },
          {
            "scaleX": 1,
            "strokeDashOffset": 0,
            "type": "polygon",
            "visible": true,
            "width": 200,
            "version": "5.3.0",
            "fillRule": "nonzero",
            "skewY": 0,
            "originY": "top",
            "flipX": false,
            "left": 215,
            "stroke": null,
            "skewX": 0,
            "originX": "left",
            "height": 190,
            "paintFirst": "fill",
            "points": [
              {
                "y": 10,
                "x": 100
              },
              {
                "y": 10,
                "x": 200
              },
              {
                "y": 100,
                "x": 250
              },
              {
                "y": 200,
                "x": 150
              },
              {
                "x": 50,
                "y": 100
              }
            ],
            "globalCompositeOperation": "source-over",
            "angle": 0,
            "strokeMiterLimit": 4,
            "strokeDashArray": null,
            "backgroundColor": "",
            "opacity": 1,
            "strokeUniform": false,
            "flipY": false,
            "scaleY": 1,
            "top": 63,
            "strokeLineCap": "butt",
            "shadow": null,
            "strokeWidth": 1,
            "strokeLineJoin": "miter",
            "fill": "green"
          }
        ]
      }
      instance.printCanvas(Data)
    })
    then('componentDidMount with student role function call', async () => {
      instance.setState({
        canvasRef: {
          current: document.createElement('canvas'), // Mock canvas ref
        }
      })
      instance.setState({
        canvas: new fabric.Canvas(instance.canvasRef.current, {
          backgroundColor: "white",
          isDrawingMode: false,
        })
      })
      instance.componentDidMount()
      window.localStorage.setItem("role", "Student");
      const room = `LIVE_12324`
      const db = firebase.firestore();
      const unsubscribeCanvas = db
        .collection("canvas")
        .where("LIVE_12324", "==", room)
        .onSnapshot(
          (querySnapshot: any) => {
            const canvasData = [
              {
                ...getCanvasMock(),
                screen: "Whiteboard",
                room: `LIVE_12324`
              },
              {
                ...getCanvasMock(),
                screen: "Whiteboard",
                room: `LIVE_12324`
              },
            ];
            // if (canvasData.length)
            //   instance.printCanvas(canvasData[0].canvas)
          }
        )
      instance.unsubscribeFunctions = [
        unsubscribeCanvas
      ]
      instance.initFirebase()

    })
    then("initializeFirebase will load with out errors", () => {
      instance.initFirebase()
    });
    then("handleSelectChange will load with out errors", () => {
      instance.handleSelectChange({ target: { value: 265 } })
      instance.updateValues(124)
      instance.handlePercentageValue(124)
    });
    then("updateValues will load with out errors", () => {
      instance.updateValues(124)
      instance.setState({ opacity: 1, size: 100 })
    });
    then("updateCanvasObjects will load with out errors", () => {
      const mockObject1 = { left: 40, top: 40, width: 20, height: 20, selectable: true ,set:jest.fn()};
      const mockObject2 = { left: 70, top: 70, width: 20, height: 20, selectable: true ,set:jest.fn()};
      let mockSet = jest.fn()
      const mockCanvas = {
        getObjects: jest.fn().mockReturnValue([
          { set: mockSet },
          { set: mockSet },
        ]),
        renderAll: mockSet,
      };

      // instance.canvas = mockCanvas;

      // instance.updateCanvasObjects(0.5, 50);
      // instance.canvas.getObjects.mockReturnValue([mockObject1, mockObject2]);

    });
    then("handleIncrement will load with out errors", () => {
      instance.handleIncrement()
      const newValue = Math.min(instance.state.size + 25, 100);
      instance.setState({ percentageValue: instance.state.percentageValue + 25 })
      instance.updateValues(newValue);
    });
    then("handleDecrement will load with out errors", () => {
      instance.handleDecrement()
      const newValue = Math.max(instance.state.size - 25, 100);
      instance.setState({ percentageValue: instance.state.percentageValue - 25 })
      instance.updateValues(newValue);
    });
    then("handlePercentageValue will load with out errors", () => {
      instance.handlePercentageValue(124)
      instance.setState({ percentageValue: 123 })
    });
    then("handlePointer will load with out errors", () => {
      instance.handlePointer()
      instance.setState({
        textModal: false,
        selectedTool: "",
        eraserMode: false,
        open: false,
        colorPicker: false, penStop: false,
      })
      instance.canvas = canvasMock;
      window.localStorage.setItem("role", "Teacher");
      instance.componentWillUnmount();
    });
  
  })

  test("WhiteboardCollaboration component for student", ({ given, when, then }) => {
    let wrapper: any;
    let instance: any
    const canvasMock:any = {
      getActiveObject: jest.fn(
        () => ({
          type: "textbox",
          get: jest.fn(),
          set: jest.fn(),
        })),
        getActiveObjects: jest.fn(
          () => ([{
            type: "textbox",
            isType: jest.fn(()=>true),
            get: jest.fn(),
            set: jest.fn(),
            fill :'red',
            stroke: 'red'
          }])),
      remove: jest.fn(),
      add: jest.fn(),
      renderAll: jest.fn(),
      removeAllRanges: jest.fn(),
      dispose: jest.fn(),
      loadFromJSON: jest.fn(),
      getObjects: jest.fn(),
      on: jest.fn(),
      off: jest.fn(),
      toJSON: jest.fn(),
      getPointer: jest.fn(),
      clear: jest.fn(),
      setBackgroundColor: jest.fn(),
      discardActiveObject:jest.fn(()=>canvasMock),
      freeDrawingBrush:{
        color:'red'
      }
    };
    (window as any).getSelection = jest.fn(() => ({
      isCollapsed: false,
      getRangeAt: jest.fn(() => ({
        surroundContents: jest.fn(),
      })),
      removeAllRanges: jest.fn(),
    }));
    given("WhiteboardCollaboration loading for student", () => {
      window.localStorage.setItem("role", "Student");
      wrapper = mount(<WhiteboardCollaboration {...screenProps} />);
      instance = wrapper.instance() as WhiteboardCollaborationController;
      instance.canvas = canvasMock;
    });
    when("WhiteboardCollaboration will load with out errors for student", () => {
      expect(wrapper).toBeTruthy();
    })
    then("check student can not use tools",()=>{
      let eraserClick = wrapper.findWhere(
        (node:any) => node.prop("data-testId") === "addEraserId"
      );
      eraserClick.simulate("click");

      let textToolId = wrapper.findWhere(
        (node:any) => node.prop("data-testId") === "textToolId"
      );
      textToolId.simulate("click");


      let undoId = wrapper.findWhere(
        (node:any) => node.prop("data-testId") === "undoId"
      );
      undoId.simulate("click");

      let redoId = wrapper.findWhere(
        (node:any) => node.prop("data-testId") === "redoId"
      );
      redoId.simulate("click");

      let deleteId = wrapper.findWhere(
        (node:any) => node.prop("data-testId") === "deleteId"
      );
      deleteId.simulate("click");

      let panIcon = wrapper.findWhere(
        (node:any) => node.prop("data-testId") === "panIcon"
      );
      panIcon.at(0).simulate("click");
    })
  
  })

});

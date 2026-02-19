Feature: WhiteboardCollaboration
    
 Scenario: WhiteboardCollaboration component
        Given WhiteboardCollaboration loading
        Then WhiteboardCollaboration will load with out errors
 Scenario: WhiteboardCollaborationController component
        Given WhiteboardCollaborationController loading
        Then WhiteboardCollaborationController will load with out errors
        Then componentDidMount function call
        Then addArrow function call
        Then handleChange2 function call
        Then handleEraser function call
        Then addText function call
        Then addCircle function call
        Then saveCanvasState function call
        Then undo function call
        Then redo function call
        Then deleteObject function call
        Then addRoundedRectangle function call
        Then addRectangle function call
        Then toggleBold function call
        Then activatePen function call
        Then drawPolygon function call
        Then drawStar function call
        Then drawTriangle function call
        Then handleChange function call
        Then handleFontSize function call
        Then applyColor function call
        Then onObjectModified function call
        Then setCanvasInFirebase function call
        Then printCanvas function call
        Then componentDidMount with student role function call
        Then initializeFirebase will load with out errors
        Then handleSelectChange will load with out errors
        Then updateValues will load with out errors
        Then updateCanvasObjects will load with out errors
        Then handleIncrement will load with out errors
        Then handleDecrement will load with out errors
        Then handlePercentageValue will load with out errors
        Then handlePointer will load with out errors

Scenario:WhiteboardCollaboration component for student
       Given WhiteboardCollaboration loading for student
       When WhiteboardCollaboration will load with out errors for student
       Then check student can not use tools

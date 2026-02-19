import { Message } from "../../framework/src/Message";
import MessageEnum, { getName } from "../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../framework/src/RunEngine";

const sendMessage = jest.fn(runEngine.sendMessage);
function mockSuccessData(data: any): [string, () => void] {
    const requestMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
    );
    requestMessage.addData(getName(MessageEnum.RestAPIResponceDataMessage), requestMessage.messageId);
    requestMessage.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
        data
    );
    return [requestMessage.messageId, () => sendMessage("Unit Test", requestMessage)]
  }
  export const apiCall = (instance:any, apiID:string, mockData:any) => {
    const [errorId, runGetError] = mockSuccessData({error:"something went wrong"})
    instance[apiID] = errorId;
    runGetError();
    const [errorsId, runGetErrors] = mockSuccessData({errors: [{1:"Not found list"}]})
    instance[apiID] = errorsId;
    runGetErrors();
    const [successId, runGetApiCall] = mockSuccessData(mockData)
    instance[apiID] = successId;
    runGetApiCall();
  }
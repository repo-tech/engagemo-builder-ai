// test-setup.js
import { configure } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';

configure({ adapter: new Adapter() });

jest.mock('react-native/Libraries/Utilities/Platform', () => ({
    OS: 'macos',
    select: () => null
}));

global.URL.createObjectURL = jest.fn(() => 'mock-url');




  global.Headers = class {
    constructor() {
      this.map = {};
    }
  
    append(name, value) {
      if (!this.map[name]) {
        this.map[name] = [];
      }
      this.map[name].push(value);
    }
  
    get(name) {
      return this.map[name] ? this.map[name].join(', ') : null;
    }
  };

mockData = {
  lesson_folders :  {
    "data":[
       {
          "id":"22",
          "type":"lesson_folder",
          "attributes":{
             "account_id":262,
             "folder_name":"folder1",
             "teacher_class_id":104,
             "lessons":{
                "data":[
                  {
                    "id": "2742",
                    "type": "lesson",
                    "attributes": {
                      "lesson_name": "hy",
                      "account_id": 262,
                      "teacher_classes_id": 132,
                      "teacher_class": {
                        "data": {
                          "id": "132",
                          "type": "teacher_class",
                          "attributes": {
                            "class_name": "testeddddd",
                            "teacher_id": 262
                          }
                        }
                      },
                      "teacher_class_attributes": {
                        "id": 132,
                        "class_name": "testeddddd",
                        "account_id": 262,
                      },
                    }
                  }
                ]
             },
             "created_at":"2024-03-14T04:55:43.265Z",
             "updated_at":"2024-03-14T04:55:43.265Z"
          }
       }
    ]
  },
  lessons:{
    "data":[
       {
          "id":"372",
          "type":"lessons",
          "attributes":{
             "teacher_classes_id":104,
             "lesson_name":"deewd",
             "start_date":"",
             "end_date":"",
             "start_time":null,
             "end_time":null,
             "teacher_id":262,
             "status":"incomplete",
             "details":"",
             "shared":false,
             "downloaded":false,
             "created_at":"2024-06-11T13:41:09.593Z",
             "updated_at":"2024-06-11T13:41:09.593Z",
             "lesson_stage_name":null,
             "sub_stage_name":null,
             "lesson_attachment":null,
             "class_name":"wer",
             "total_stage":0,
             "days_left":0,
             "size":0.0,
             "object_type":"assignment"
          }    
       }
    ]
 },
 assignment_folders :  {
  "data":[
     {
        "id":"22",
        "type":"assignment_folder",
        "attributes":{
           "account_id":262,
           "folder_name":"folder1",
           "teacher_class_id":104,
           "assignments":{
              "data":[
                {
                  "id": "2742",
                  "type": "assignment",
                  "attributes": {
                    "assignment_name": "hy",
                    "assignment_objective": "",
                    "account_id": 262,
                    "teacher_classes_id": 132,
                    "teacher_class": {
                      "data": {
                        "id": "132",
                        "type": "teacher_class",
                        "attributes": {
                          "class_name": "testeddddd",
                          "teacher_id": 262
                        }
                      }
                    },
                    }
                }
              ]
           },
           "created_at":"2024-03-14T04:55:43.265Z",
           "updated_at":"2024-03-14T04:55:43.265Z"
        }
     }
  ]
},
assignments:{
  "data":[
     {
        "id":"372",
        "type":"assignments",
        "attributes":{
           "teacher_classes_id":104,
           "assignmen_name":"deewd",
           "start_date":"",
           "end_date":"",
           "start_time":null,
           "end_time":null,
           "teacher_id":262,
           "status":"incomplete",
           "details":"",
           "shared":false,
           "downloaded":false,
           "created_at":"2024-06-11T13:41:09.593Z",
           "updated_at":"2024-06-11T13:41:09.593Z",
           "lesson_stage_name":null,
           "sub_stage_name":null,
           "lesson_attachment":null,
           "class_name":"wer",
           "total_stage":0,
           "days_left":0,
           "size":0.0,
           "object_type":"assignment"
        }    
     }
  ]
},
  data: [
    {
      id: "12749",
      type: "teacher_class",
      attributes: {
        class_name: "New class",
        class_code: "263295178284",
        start_date: "2024-05-22",
        end_date: "2024-05-23",
        class_status: "Incomplete",
        created_at: "2024-06-03T08:08:45.864Z",
        updated_at: "2024-06-03T08:08:45.864Z",
        attachment: null,
        full_name: "test_teacher",
        student_count: 0,
        teacher_id: 5
      }
    },
    {
      id: "44",
      type: "teacher_class",
      attributes: {
        class_name: "Ruby Class",
        class_code: "635934242596",
        start_date: null,
        end_date: null,
        class_status: "pending",
        created_at: "2024-05-21T09:49:30.305Z",
        updated_at: "2024-05-21T09:49:30.305Z",
        attachment: null,
        full_name: "test_teacher",
        student_count: 0,
        teacher_id: 5
      }
    }
  ],
  meta: {
    current_page: 1,
    total_page: 1,
    next_page: null,
    privacy_page: null,
    per_page_count: null,
    total_student_count: 0
  },
  
}

global.fetch = jest.fn((url, options) => {
  if (options.method === 'GET') {
    return Promise.resolve({
      json: jest.fn(() => Promise.resolve(mockData)),
    });
  } else if (options.method === 'POST') {
    return Promise.resolve({
      json: () => Promise.resolve(mockData),
    });
  } else if (options.method === 'PUT') {
    return Promise.resolve({
      json: () => Promise.resolve({}),
    });
  } else if (options.method === 'DELETE') {
    return Promise.resolve({
      json: () => Promise.resolve({}),
    });
  }
  return Promise.reject(new Error('Unhandled request'));
});

jest.mock("../../framework/src/StorageProvider", () => {
  let store = {}
  return {
    set: function (key, value) {
      store[key] = value.toString();
    },
    get: function (key)
 {
      return store[key];
    },
    remove: function (key)
 {
      delete store[key];
    },
  };
});

let localStorageMock = (function () {
  let store = {}
  return {
    getItem: function (key)
 {
      return store[key];
    },
    setItem: function (key, value) {
      store[key] = value?.toString();
    },
    clear: function () {
      store = {};
    },
    removeItem: function (key)
 {
      delete store[key];
    }
  };
})();

const entries = jest.fn()
const append = jest.fn()
global.FormData = () => ({ entries, append })

Object.defineProperty(window, 'localStorage', { value: localStorageMock });

const mockObserve = jest.fn();
const mockUnobserve = jest.fn();
const mockDisconnect = jest.fn();

class MockResizeObserver {
  observe = mockObserve;
  unobserve = mockUnobserve;
  disconnect = mockDisconnect;
  constructor(callback) {}
}

global.ResizeObserver = MockResizeObserver;

class MockFileReader {
  onloadend;
  result;
  readAsDataURL;
  constructor() {
    this.onloadend = jest.fn(()=>{
      return {
        target :{result : "hfdhsuedhuhued"}
      }
    });
    this.result = "null";
    this.readAsDataURL = jest.fn();
  }
  addEventListener(event, listener) {
    if (event === 'load') {
      this.onloadend = listener;
    }else if(event == "readerEvent"){
      this.onloadend = listener;
    }
  }
}
global.FileReader = jest.fn(() => new MockFileReader());
global.gapi = {
  auth: {
    getToken: jest.fn(() => ({ access_token: 'mockAccessToken' }))
  }
};

jest.mock("gapi-script",()=>( {  
  gapi : {
   load: jest.fn((lib, callback) => callback()),
   auth2: {
     init: jest.fn().mockResolvedValue({
       signIn: jest.fn().mockResolvedValue({
         getBasicProfile: () => ({
           getId: jest.fn().mockReturnValue('123'),
           getName: jest.fn().mockReturnValue('John Doe'),
           getEmail: jest.fn().mockReturnValue('john.doe@example.com'),
           getImageUrl: jest.fn().mockReturnValue('http://example.com/image.jpg'),
         }),
         getAuthResponse: () => ({
           id_token: 'mock_id_token',
         }),
       }),
       signOut: jest.fn().mockResolvedValue({}),
     }),
     getAuthInstance: jest.fn().mockReturnValue({
       isSignedIn: {
         listen: jest.fn(), 
         get: ()=>true
       },
       currentUser: {
         get: jest.fn().mockReturnValue({
           getBasicProfile: jest.fn().mockReturnValue({
             getId: jest.fn().mockReturnValue('123'),
             getName: jest.fn().mockReturnValue('John Doe'),
             getEmail: jest.fn().mockReturnValue('john.doe@example.com'),
             getImageUrl: jest.fn().mockReturnValue('http://example.com/image.jpg'),
           }),
           getAuthResponse: jest.fn().mockReturnValue({
             id_token: 'mock_id_token',
           }),
         }),
       },
       signIn: jest.fn(()=>{
         get: ()=>true
       }),
       signOut: jest.fn()
     }),
   },
   client:{
     init: jest.fn().mockResolvedValue({}),
     request: jest.fn().mockResolvedValue({}),
     drive:{
       files:{
         list: jest.fn().mockResolvedValue({
           result: {
             files: [
               {
                 "mimeType": "application/vnd.google-apps.document",
                 "id": "1HkBUF0ugXKwTz6jOpTW__aFAt6bquXgE6HHok5KLyTU",
                 "name": "Untitled document",
                 "modifiedTime": "2024-03-04T16:16:46.586Z"
               },
               {
                 "mimeType": "application/vnd.google-apps.document",
                 "id": "1HkBUF0ugXKwTz6jOpTW__aFAt6bquXgE6HHok5KL",
                 "name": "Dummy PDF",
                 "modifiedTime": "2024-03-04T16:17:46.586Z"
               }
             ],
             
           },

         })
       }
     },
     getToken: jest.fn().mockResolvedValue({
       idToken: "mock-id-token",
       accessToken: "mock-access-token"
     })
   }
 }
}
))

jest.mock('@react-native-google-signin/google-signin', () => {
  return jest.fn()
})












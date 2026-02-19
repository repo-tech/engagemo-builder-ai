// test-setup.js
import { configure } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';

configure({ adapter: new Adapter() });

jest.mock('@material-ui/core', () => ({
    ...jest.requireActual('@material-ui/core'),
    useMediaQuery: jest.fn(),
  }));

global.localStorage = {
  getItem: jest.fn().mockImplementation(() => ""),
  setItem: jest.fn(),
  clear: jest.fn(),
}

jest.mock("@react-native-community/async-storage-backend-legacy", () => {
  return jest.fn().mockImplementation(() => ({
      LegacyStorage: () => { },
      get: jest.fn(),
      remove: jest.fn(),
  }));
});

jest.mock('@react-native-community/async-storage', () => ({
  set: jest.fn(() => {
      return new Promise((resolve) => {
          resolve(null);
      });
  }),
  get: jest.fn(() => {
      return Promise.resolve(true)
  }),
  create: jest.fn()
}));

jest.mock('gapi-script', () => ({
  gapi: {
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
          get: () => true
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
        signIn: jest.fn(() => ({ get: () => true })),
        signOut: jest.fn()
      }),
    },

    client: {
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

          }),
          get: jest.fn().mockResolvedValue({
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
            headers: { 'Content-Type': 'text/plain' }


          }),
        }
      },
    },
    auth: {
      getToken: jest.fn().mockReturnValue({
        access_token: 'mock-access-token'
      }),
    },
  },
}));

global.Headers = class {
  constructor(init) {
    this.headers = new Map();
    if (init) {
      for (let [key, value] of Object.entries(init)) {
        this.headers.set(key, value);
      }
    }
  }

  append(key, value) {
    this.headers.set(key, value);
  }

  get(key) {
    return this.headers.get(key);
  }
};

    
  jest.mock('@react-native-google-signin/google-signin', () => {
    return jest.fn()
  })	

  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve({ rates: { CAD: 1.42 } }),
    })
  );

  jest.mock("../../framework/src/StorageProvider", () => ({
    get: (key)=>{
    if(key==="item"){
      return Promise.resolve('Lessons')
    } else if (key === "sharedId"){
      return Promise.resolve('1234')
    } else if (key === "cameFromDashboard") {
      return Promise.resolve(JSON.stringify({
        attributes: {
          full_name: 'Minu',
          teacher_id: 12,
        },
        id: "123",
      }))
    }
  }
}))

global.FormData=jest.fn(()=>({append:jest.fn()}))
// test-setup.js
import { configure } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';

configure({ adapter: new Adapter() });

jest.mock('react-native/Libraries/Utilities/Platform', () => ({
    OS: 'macos',
    select: () => null
}));


HTMLCanvasElement.prototype.getContext = jest.fn(() => {
    return {
      fillRect: jest.fn(),
      clearRect: jest.fn(),
      getImageData: jest.fn(() => ({ data: [] })),
      putImageData: jest.fn(),
      createImageData: jest.fn(() => []),
      setTransform: jest.fn(),
      drawImage: jest.fn(),
      save: jest.fn(),
      fillText: jest.fn(),
      restore: jest.fn(),
      beginPath: jest.fn(),
      moveTo: jest.fn(),
      lineTo: jest.fn(),
      closePath: jest.fn(),
      stroke: jest.fn(),
      strokeRect: jest.fn(),
      strokeText: jest.fn(),
      translate: jest.fn(),
      scale: jest.fn(),
      rotate: jest.fn(),
      arc: jest.fn(),
      arcTo: jest.fn(),
      fill: jest.fn(),
      measureText: jest.fn(() => ({ width: 0 })),
      transform: jest.fn(),
      rect: jest.fn(),
      clip: jest.fn(),
      bezierCurveTo: jest.fn(),
      quadraticCurveTo: jest.fn(),
      createLinearGradient: jest.fn(() => ({
        addColorStop: jest.fn(),
      })),
      createRadialGradient: jest.fn(() => ({
        addColorStop: jest.fn(),
      })),
      createPattern: jest.fn(),
    };
  });

  global.Blob = jest.fn().mockImplementation((content, options) => ({
    content,
    options,
    type: options.type,
    size: content.length,
  }));
  global.FormData = jest.fn().mockImplementation(() => ({
    append: jest.fn(),
  }));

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

global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({ rates: { CAD: 1.42 } }),
  })
);

const entries = jest.fn()
const append = jest.fn()
global.FormData = () => ({ entries, append })
// test-setup.js
import { configure } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';

configure({ adapter: new Adapter() });

jest.mock("@react-native-community/async-storage-backend-legacy", () => {
    return jest.fn().mockImplementation(() => ({
        LegacyStorage: () => { },
        get: jest.fn(),
        remove: jest.fn(),
    }));
});
jest.mock("../../framework/src/StorageProvider", () => {
    return {
        set:jest.fn(),
        get: jest.fn(),
        remove: jest.fn(),
    };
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
jest.mock("@react-native-community/async-storage-backend-legacy", () => {
    return {
    __esModule: true,
    default: jest.fn().mockImplementation(() => {}),
    };
  });

  jest.mock('@material-ui/core', () => ({
    ...jest.requireActual('@material-ui/core'),
    useMediaQuery: jest.fn(),
  }));
  

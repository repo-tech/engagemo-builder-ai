// test-setup.js
import { configure } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';

configure({ adapter: new Adapter() });

jest.mock('react-native/Libraries/Utilities/Platform', () => ({
    OS: 'macos',
    select: () => null
}));

jest.mock("../../framework/src/StorageProvider", () => ({
    get: (key)=>{
    if (key === "cameFromDashboard") {
      return Promise.resolve(JSON.stringify({
        attributes: {
          full_name: 'Minu',
          teacher_id: 12,
        },
        id: "123",
      }))
    } else if (key === "role") {
        return Promise.resolve("Sub-Admins")
      }
  }
}))
// test-setup.js
import { configure } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';

configure({ adapter: new Adapter() });

jest.mock('react-native/Libraries/Utilities/Platform', () => ({
    OS: 'macos',
    select: () => null
}));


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
 global.fetch = jest.fn().mockResolvedValue({
  json: jest.fn().mockResolvedValue({
    data: {
      attributes: {
        full_name: 'John Doe',
        image: 'profile.jpg',
        role: 'admin'
      }
    }
  })
});

jest.mock('@material-ui/core', () => ({
  ...jest.requireActual('@material-ui/core'),
  useMediaQuery: jest.fn(),
}));
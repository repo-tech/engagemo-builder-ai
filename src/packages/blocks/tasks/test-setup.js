// test-setup.js
import { configure } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';

configure({ adapter: new Adapter() });

jest.mock("../../framework/src/StorageProvider", () => ({
  get: jest.fn().mockImplementationOnce((key) => {
    if (key === "taskAssignmentData") {
      return Promise.resolve(JSON.stringify({
        attributes: {
          quiz: {
            data: {
              attributes: {
                class_name: 'abcd',
                due_date: 10,
                id: 450,
                quiz_name: 'quiz 1'
              }
            }
          },
        },
        id: "123",
      }))
    }
  })
  .mockImplementation((key) => {
    if (key === "taskAssignmentData") {
      return Promise.resolve(JSON.stringify({
        attributes: {
           assignment: {
             data: {
               attributes: {
                 class_name: 'abcd',
                 days_left: 10,
                 assignment_id: 450,
                 assignment_name: 'assignment 1'
               }
             }
           },
          quiz: {
            data: {
              attributes: {
                class_name: 'abcd',
                due_date: 10,
                id: 450,
                quiz_name: 'quiz 1'
              }
            }
          },
        },
        id: "123",
      }))
    }
  })
  .mockImplementation((key) => {
    if (key === "studentTaskListTab") {
      return Promise.resolve('quiz')
    }
  })
}))
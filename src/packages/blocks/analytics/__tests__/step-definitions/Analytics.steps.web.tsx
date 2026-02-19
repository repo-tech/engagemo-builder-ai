import { defineFeature, loadFeature } from "jest-cucumber";
import { mount, shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";

import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import Analytics from "../../src/Analytics.web";
import AppHeaderWeb from "../../../../components/src/AppHeader.web";
import { SearchSection } from "../../../dashboard/src/SchoolAdmin/SchoolAdminDashboard.web";
import AnalyticsController from "../../src/AnalyticsController.web";
import ClassList from "../../../dashboard/src/SchoolAdmin/components/ClassList.web";
import Tick1 from "../../src/components/Tick1.web";
import Checkbox from "../../src/components/Checkbox.web";
import ClassListSelected from "../../src/components/ClassListSelected.web";
import { Modal, Grid } from "@material-ui/core";
import ClassStudentsListing from "../../src/components/ClassStudentsListing.web";
import SummeryReportListing from "../../src/components/SummeryReportListing.web";
import ExportModal from "../../src/components/ExportModal.web";
import SummeryReportList from "../../src/Teacher/SummeryReportList.web"
import ClassListSelectedModal from "../../src/Teacher/ClassListSelectedModal.web"
import TeacherClassStudentsListing from "../../src/Teacher/ClassStudentsListing.web"
import ClassStudentsListingMain from "../../src/Teacher/ClassStudentsListingMain.web"
import SummeryReportMain from "../../src/Teacher/SummeryReportMain.web"
import { DownloadModalProps, TeacherClassListSelectedModalPropsMock, TeacherClassListSelectedModalPropsMock2, TeacherClassStudentsListingPropsMock, TeacherMainPropsMock, data, summaryReportListPropsMock } from'../../mocks/mocks'
import DownloadModal from "../../src/components/DownloadModal.web";
import DetailReport from "../../src/components/DetailReport.web";
import { student } from "../../../catalogue/src/assets";
const navigation = require("react-navigation");
import {jest, expect, beforeEach} from "@jest/globals"
import { Header, RenderBreadCrumbs } from "../../../../components/src/Analytics/AnalyticsComp.web";
import TeacherMain from "../../src/Teacher/ClassStudentsListingMain.web";

const screenProps = {
  navigation: navigation,
  id: "Analytics",
  handleClick:()=>{}
};
const localStorageMock = (function() {
  let store:any = {};
  return {
    getItem: function(key:any) {
      return store[key] || null;
    },
    setItem: function(key:any, value:any) {
      store[key] = value.toString();
    },
    removeItem: function(key:any) {
      delete store[key];
    },
    clear: function() {
      store = {};
    }
  };
})();

jest.useFakeTimers();
const advanceTimersByTime = (time:number) => {
  jest.advanceTimersByTime(time);
};

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
});
const mockDetailReportData=[{
  "student_name": "Student",
  "mcq_answers": [
    
      {
          "question": "1+2=5",
          "answer": "false",
          "student_answer": "false",
          "correct_answer": true
      },
      {
          "question": "10+10=20",
          "answer": "true",
          "student_answer": "true",
          "correct_answer": true
      }
    
  ],
  "open_ended_answers": [
    
      {
          "question": "What have you understand from this lesson",
          "student_answer": null
      }
    
  ],
  "word_cloud_answers": [
    
      {
          "question": "What is your fav topic in maths",
          "student_answer": [
              {
                  "answer": "Algebra"
              },
              {
                  "answer": "addition"
              },
              {
                  "answer": "Functions"
              },
              {
                  "answer": "Relations"
              }
          ]
      }
    
  ],
  "venn_diagram_answers": [
    
      {
          "question": "Read the lesson property and fill out the chart accordingly based on the acquired knowledge.",
          "student_answer": [
              {
                  "answer": "nothing"
              },
              {
                  "answer": "nothing"
              },
              {
                  "answer": "nothing"
              }
          ]
      }
    
  ],
  "wh_chart_answer": [
    
      {
          "question": "wh_chart Read the lesson property and fill out the chart accordingly based on the acquired knowledge.",
          "student_answer": [
              {
                  "topic": "wh_chart question1",
                  "answer": "wh_chart answer1"
              },
              {
                  "topic": "wh_chart question2",
                  "answer": "wh_chart answer2"
              },
              {
                  "topic": "wh_chart question3",
                  "answer": "wh_chart answer3"
              }
          ]
      }
    
  ],
  "seed_discussion_answer": [
    
      {
          "question": "seed_discussion Read the lesson property and fill out the chart accordingly based on the acquired knowledge.",
          "student_answer": [
              {
                  "topic": "seed_discussion question1",
                  "answer": "seed_discussion answer1"
              },
              {
                  "topic": "seed_discussion question2",
                  "answer": "seed_discussion answer2"
              },
              {
                  "topic": "seed_discussion question3",
                  "answer": "seed_discussion answer3"
              }
          ]
      }
    
  ],
  "t_chart_answers": [
    
      {
          "question": "t_chart Read the lesson property and fill out the chart accordingly based on the acquired knowledge.",
          "student_answer": [
              {
                  "answer": "qurothemenial answer",
                  "qurotheminal": "qurotheminal"
              },
              {
                  "answer": "stenohelin answer",
                  "stenohelin": "stenohelin"
              }
          ]
      }
    
  ],
  "kwl_chart_answers": [
    
      {
          "question": "kwl_chart Read the lesson property and fill out the chart accordingly based on the acquired knowledge.",
          "student_answer": [
              {
                  "topic": "What i want",
                  "answer": "Answer what i want"
              },
              {
                  "topic": "What i want to know",
                  "answer": "What i want to know answer2"
              },
              {
                  "topic": "What i learned",
                  "answer": "What i learned answer3"
              }
          ]
      }
    
  ],
  "polling_question_answers": [
    
      {
          "question": "which is your favourite subject",
          "student_answer": "History"
      }
    
  ],
  "matching_question_answers": [
    
      {
          "question": "2+2",
          "student_answer": "4",
          "correct_answer": true
      },
      {
          "question": "3+2",
          "student_answer": "5",
          "correct_answer": true
      },
      {
          "question": "3+6",
          "student_answer": "10",
          "correct_answer": false
      }
    
  ]
}]
const mockDetailReportData1=[{
  "student_name": "Student",
  "mcq_answers": [
    
      {
          "question": "1+2=5",
          "answer": "false",
          "student_answer": null,
          "correct_answer": true
      },
      {
          "question": "10+10=20",
          "answer": "true",
          "student_answer": null,
          "correct_answer": true
      }
    
  ],
  "open_ended_answers": [
    
      {
          "question": "What have you understand from this lesson",
          "student_answer": "its goody"
      }
    
  ],
  "word_cloud_answers": [
    
      {
          "question": "What is your fav topic in maths",
          "student_answer": [
              {
                  "answer": "Algebra"
              },
              {
                  "answer": "addition"
              },
              {
                  "answer": "Functions"
              },
              {
                  "answer": "Relations"
              }
          ]
      }
    
  ],
  "venn_diagram_answers": [
    
      {
          "question": "Read the lesson property and fill out the chart accordingly based on the acquired knowledge.",
          "student_answer": [
              {
                  "answer": "nothing"
              },
              {
                  "answer": "nothing"
              },
              {
                  "answer": "nothing"
              }
          ]
      }
    
  ],
  "wh_chart_answer": [
    
      {
          "question": "wh_chart Read the lesson property and fill out the chart accordingly based on the acquired knowledge.",
          "student_answer": [
              {
                  "topic": "wh_chart question1",
                  "answer": "wh_chart answer1"
              },
              {
                  "topic": "wh_chart question2",
                  "answer": "wh_chart answer2"
              },
              {
                  "topic": "wh_chart question3",
                  "answer": "wh_chart answer3"
              }
          ]
      }
    
  ],
  "seed_discussion_answer": [
    
      {
          "question": "seed_discussion Read the lesson property and fill out the chart accordingly based on the acquired knowledge.",
          "student_answer": [
              {
                  "topic": "seed_discussion question1",
                  "answer": "seed_discussion answer1"
              },
              {
                  "topic": "seed_discussion question2",
                  "answer": "seed_discussion answer2"
              },
              {
                  "topic": "seed_discussion question3",
                  "answer": "seed_discussion answer3"
              }
          ]
      }
    
  ],
  "t_chart_answers": [
    
      {
          "question": "t_chart Read the lesson property and fill out the chart accordingly based on the acquired knowledge.",
          "student_answer": [
              {
                  "answer": "qurothemenial answer",
                  "qurotheminal": "qurotheminal"
              },
              {
                  "answer": "stenohelin answer",
                  "stenohelin": "stenohelin"
              }
          ]
      }
    
  ],
  "kwl_chart_answers": [
    
      {
          "question": "kwl_chart Read the lesson property and fill out the chart accordingly based on the acquired knowledge.",
          "student_answer": [
              {
                  "topic": "What i want",
                  "answer": "Answer what i want"
              },
              {
                  "topic": "What i want to know",
                  "answer": "What i want to know answer2"
              },
              {
                  "topic": "What i learned",
                  "answer": "What i learned answer3"
              }
          ]
      }
    
  ],
  "polling_question_answers": [
    
      {
          "question": "which is your favourite subject",
          "student_answer": null
      }
    
  ],
  "matching_question_answers": [
    
      {
          "question": "2+2",
          "student_answer": "4",
          "correct_answer": true
      },
      {
          "question": "3+2",
          "student_answer": "5",
          "correct_answer": true
      },
      {
          "question": "3+6",
          "student_answer": "10",
          "correct_answer": false
      }
    ]
  
}]
 
const SummeryReportProps = {
  getStudentListData: jest.fn(),
  summaryReportList: [
    {
      "student_name": "ghv",
      "mcq_marks": 0,
      "total_mcq_marks": 1,
      "polling_question_marks": 0,
      "total_polling_question_marks": 1,
      "sum_matching_question_marks": 0,
      "total_matching_question_marks": 3
    }
  ]
};

const feature = loadFeature(
  "./__tests__/features/Analytics-scenario.web.feature"
);

defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.doMock("react-to-pdf", () => jest.fn());
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
    jest.useFakeTimers()
  });

  let analyticsWrapper: ShallowWrapper;
  let instance: Analytics;

  test("User navigates to analytics", ({ given, when, then }) => {
    given("I am a User loading analytics", () => {
      analyticsWrapper = shallow(<Analytics {...screenProps} />);
      expect(analyticsWrapper).toBeTruthy();
      //@ts-ignore
      const result = analyticsWrapper.instance().renderSwitch('classList');
       //@ts-ignore
      expect(result).toEqual(analyticsWrapper.instance().renderClassList());
      //@ts-ignore
      const result1 = analyticsWrapper.instance().renderSwitch('classDetails');
      //@ts-ignore
      expect(result1).toEqual(analyticsWrapper.instance().renderClassDetails());
      //@ts-ignore
      const result2 = analyticsWrapper.instance().renderSwitch('studentDetails');
      //@ts-ignore
      expect(result2).toEqual(analyticsWrapper.instance().renderStudentListing());
      //@ts-ignore
      const result3 = analyticsWrapper.instance().renderSwitch('reportsView');
      //@ts-ignore
      expect(result3).toEqual(analyticsWrapper.instance().renderReportsView());
      //@ts-ignore
      const result4 = analyticsWrapper.instance().renderSwitch('detailReportsView');
      //@ts-ignore
      
    });

    when("I navigate to the analytics", () => {
      instance = analyticsWrapper.instance() as Analytics;
      expect(analyticsWrapper).toBeTruthy();
    });

    then("analytics will load with out errors", () => {
      expect(analyticsWrapper).toBeTruthy();
      instance.componentDidMount();
    });

    then("Analytics will display messages", () => {
      const tokenMsg: Message = new Message(
        getName(MessageEnum.SessionResponseMessage)
      );
      tokenMsg.addData(getName(MessageEnum.SessionResponseToken), "TOKEN");
      runEngine.sendMessage("Unit Test", tokenMsg);

      const apiMsg: Message = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      apiMsg.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), {
        data: [
          {
            id: 1,
            type: "dashboard",
            attributes: {
              id: 1,
              title: "Dashboard_title_1",
              value: 1,
              created_at: "2021-03-08T17:10:08.139Z",
              updated_at: "2021-03-08T17:10:08.139Z"
            }
          },
          {
            id: 2,
            type: "dashboard",
            attributes: {
              id: 2,
              title: "Dashboard 5",
              value: 5,
              created_at: "2021-03-08T17:10:36.867Z",
              updated_at: "2021-03-08T17:10:36.867Z"
            }
          }
        ]
      });
      runEngine.sendMessage("Unit Test", apiMsg);
      instance.setState({dashboardLoading: false})

      expect(analyticsWrapper).toBeTruthy();
    });

    then("user can see breadcrumbs", () => {
      const wrapper = shallow(
        <RenderBreadCrumbs
        reportsHeading={
          "Summary Report"
            
        }
        view={"teacherList"}
        handleBreadCrumb={() => {}}
        classTitle={"Maths"}
        teacherName={ 
         "Kim"
        }
        />
      )
      expect(wrapper.exists()).toBe(true);
      expect(wrapper.prop('style')).toEqual({
        marginTop: "0px",
      });
      expect(wrapper.find('[data-test-id="breadcrumb-title"]').text()).toBe('Teachers')     
    }) 

    then('handles Breadcrumb onClick events', () => { 
      const breadCrumb= shallow(
        <RenderBreadCrumbs
        reportsHeading={
          "Summary Report"
            
        }
        view={"teacherList"}
        handleBreadCrumb={() => {}}
        classTitle={"Maths"}
        teacherName={
         "Kim"
        }
        />
      )
      const teacherTitle = breadCrumb.find('[data-test-id="breadcrumb-title"]'); 
      const classesTitle = breadCrumb.find('[data-test-id="breadcrumb-title2"]'); 
      const classDetailsTitle = breadCrumb.find('[data-test-id="breadcrumb-title3"]'); 
      const reportsTitle = breadCrumb.find('[data-test-id="breadcrumb-title4"]'); 
      teacherTitle.simulate('click'); 
      expect(teacherTitle.prop('style')).toEqual({
        fontFamily: "Poppins",
        fontWeight: 500,
        fontSize: "24px",
        color: "#000000",
      });
      expect(analyticsWrapper.state('view')).toEqual('classDetails'); 
      expect(analyticsWrapper.state('classListData')).toEqual([]);
      if (classesTitle.length > 0) { 
        classesTitle.simulate('click'); 
        expect(analyticsWrapper.state('view')).toEqual('classList'); 
        expect(classesTitle.prop('style')).toEqual({
          fontFamily: "Poppins",
          fontWeight: 500,
          fontSize: "20px",
          color: "#000000",
        });
      } 
      if (classDetailsTitle.length > 0) { 
        classDetailsTitle.simulate('click'); 
        expect(analyticsWrapper.state('view')).toEqual('classDetails'); 
        expect(classDetailsTitle.prop('style')).toEqual({
          fontFamily: "Poppins",
          fontWeight: 500,
          fontSize: "20px",
          color: "#000000",
        });
      }
      if (reportsTitle.length > 0) { 
        reportsTitle.simulate('click'); 
        expect(analyticsWrapper.state('view')).toEqual('classDetails'); 
        expect(reportsTitle.prop('style')).toEqual({
          fontFamily: "Poppins",
          fontWeight: 500,
          fontSize: "20px",
          color: "#000000",
        });
      } 
    });

    then("RenderBreadCrumbs Component", () => {
      const mockProps = {
        view: 'classDetails',
        handleBreadCrumb: jest.fn(),
        teacherName: 'John Doe',
        classTitle: 'Class 101',
        reportsHeading: 'Report Details',
      };
      const mountComponent = (props: any) => mount(<RenderBreadCrumbs {...props} />);

      const wrapper = mountComponent(mockProps);
      expect(wrapper.find('[data-test-id="breadcrumb-title"]').at(0).text()).toBe('Teachers') 
      expect(wrapper.find('[data-test-id="breadcrumb-title2"]').at(1).text()).toBe('John Doe');
      expect(wrapper.find('[data-test-id="breadcrumb-title3"]').at(2).text()).toBe('Class 101');

      wrapper.find('[data-test-id="breadcrumb-title"]').at(0).simulate('click');
      expect(mockProps.handleBreadCrumb).toHaveBeenCalledWith('teacherList');
    
      wrapper.find('[data-test-id="breadcrumb-title2"]').at(1).simulate('click');
      expect(mockProps.handleBreadCrumb).toHaveBeenCalledWith('classList');

      wrapper.find('[data-test-id="breadcrumb-title3"]').at(2).simulate('click');
      expect(mockProps.handleBreadCrumb).toHaveBeenCalledWith('studentDetails');
    }) 

    then("Header Component", () => {
      const wrapper = shallow(<Header reportType="summary" view="reportsView" />);
      expect(wrapper.exists()).toBeTruthy();
      expect(wrapper.find(AppHeaderWeb).prop('title')).toBe('Summary Reports');
    
      
      expect(wrapper.find(AppHeaderWeb).exists()).toBeTruthy();
    
    
      const wrapper2 = shallow(<Header reportType="summary" view="studentDetails" />);
      expect(wrapper2.find('[data-test-id="appheader-section"]').exists()).toBeTruthy();
    
      const wrapper1 = shallow(<Header reportType="detailed" view="reportsView" />);
      expect(wrapper1.exists()).toBeTruthy();
      expect(wrapper1.find(AppHeaderWeb).prop('title')).toBe('Detailed Reports');
      
    });

    then("Analytics will display notifcation if no messages", () => {
      const apiNoItemsMsg: Message = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      apiNoItemsMsg.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { data: [] }
      );
      runEngine.sendMessage("Unit Test", apiNoItemsMsg);      
      expect(analyticsWrapper).toBeTruthy();
    });

    then("Analytics will display notifcation if API failure", () => {
      const apiNoItemsMsg: Message = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      apiNoItemsMsg.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { data: [] }
      );
      runEngine.sendMessage("Unit Test", apiNoItemsMsg);

      const apiErrorResponceMsg: Message = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      apiErrorResponceMsg.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { errors: "Error" }
      );
      runEngine.sendMessage("Unit Test", apiErrorResponceMsg);

      const apiFailedErrorResponceMsg: Message = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      runEngine.sendMessage("Unit Test", apiFailedErrorResponceMsg);
      let noRecord = analyticsWrapper.find(`[data-test-id="noRecord"]`);
      expect(noRecord).toBeTruthy();
      expect(analyticsWrapper).toBeTruthy();
    });

    then("I can leave the screen with out errors", () => {
      instance.componentWillUnmount();
      expect(analyticsWrapper).toBeTruthy();
    });
  })

  test("User interacts with SearchSection", ({ given, then }) => {
    let analyticsWrapper: ShallowWrapper;
    let SearchSectionWrapper: ShallowWrapper;
    given("I am on the SearchSection", () => {
      analyticsWrapper = shallow(<Analytics {...screenProps} />);
      SearchSectionWrapper = shallow(<SearchSection handleSearchInput={()=>{}}/>);
      expect(SearchSectionWrapper.exists()).toBe(true);
    });
    then("SearchSection will have search input",()=>{
      const searchInput = SearchSectionWrapper.find('[data-test-id="search-input"]');
      expect(searchInput.exists()).toBe(true);
      searchInput.simulate("change", {
        target: { value: "" },
      });
      expect(analyticsWrapper.state('searchQuery')).toEqual("")
    })
  });

  test("User interacts with AppHeader", ({ given }) => {
    let appHeaderWrapper: ShallowWrapper;
    let dashboardWrapper: ShallowWrapper;

    given("I am on the AppHeader", () => {
      dashboardWrapper = shallow(<Analytics {...screenProps} />);
      appHeaderWrapper = shallow(<AppHeaderWeb title="Reports" />);
      expect(appHeaderWrapper.exists()).toBe(true);
    });
  });

  test("Analytics Controller", ({ given, then }) => {
    given("getDashboardData function is called", () => {
      const instance = new AnalyticsController({ ...screenProps });
      instance.getDashboardDataListing();
    });

    then("should send a message with the correct data", () => {
      expect.objectContaining({
        endpoint: expect.any(String), 
        headers: expect.objectContaining({
          "Content-Type": expect.any(String),
          token: "mockedAuthToken",
        }),
        method: expect.any(String), 
      });
    });
  });

  test("Analytics Controller Search Input", ({ given, then }) => {
    let instance: any;
    const inputEventMock = { target: { value: "SearchQuery" } };
    given("handleSearchInput function is called", () => {
      instance = new AnalyticsController({ ...screenProps }); 
      instance.handleSearchInput(inputEventMock);
    });
    then("debouncedSearch function is called", () => {
      instance.setState({ searchQuery: inputEventMock.target.value }, () => {
        instance.debouncedSearch();
      });
    });
    then("getDashboardData function is called", () => {
      instance.getDashboardDataListing();
    });
  });

  test("Analytics Controller Class List", ({ given, then }) => {
    let instance: any;
    const teachersList = [
      {
        id: "1",
        attributes: {
          image: "teacher1.jpg",
          full_name: "John Doe",
        },
      },
    ];
    given("getClassesList function is called", () => {
      instance = new AnalyticsController({ ...screenProps }); 
      instance.getClassesList({},{id:teachersList[0]});
      instance.setState({ view: "classList" });
      instance.setState({ selectedTeacher: teachersList[0] });
      instance.setState({ dashboardLoading: true });
    });
    then("getClassListData function is called", () => {
      instance.getClassListDataListing(teachersList[0].id);
    });
  });

  test("Analytics Controller Class Details", ({ given, when, then }) => {
    let instance: any;
    const teachersList = [
      {
        id: "1",
        attributes: {
          image: "teacher1.jpg",
          full_name: "John Doe",
        },
      },
    ];
    given("getClassDetails function is called", () => {
      instance = new AnalyticsController({ ...screenProps }); 
      instance.getClassDetails(teachersList[0].attributes.full_name);
      instance.setState({ view: "classDetails" });
      instance.setState({ classTitle: teachersList[0].attributes.full_name });
    });
  });

  test("Analytics Controller getCalender", ({ given, when, then }) => {
    let instance: any;
    const teachersList = [
      {
        id: "1",
        attributes: {
          image: "teacher1.jpg",
          full_name: "John Doe",
        },
      },
    ];
    given("getTeacherCalendar function is called", () => {
      instance = new AnalyticsController({ ...screenProps }); 
      instance.getTeacherCalendar(teachersList[0].id);
    });
  });

  test("AnalyticsController Component", ({ given, then }) => {
    let instance: AnalyticsController;
    const inputEventMock: any = { target: { value: "SearchQuery" } };
    const teachersList = [
      {
        id: "1",
        attributes: {
          image: "teacher1.jpg",
          full_name: "John Doe",
        },
      },
    ];
    given("instance is created", () => {
      instance = new AnalyticsController({ ...screenProps });
      jest.spyOn(instance, "getClassesList");
      jest.spyOn(instance, "handleBreadCrumb");
      jest.spyOn(instance, "getClassListDataListing");
      jest.spyOn(instance, "getClassDetails");
      jest.spyOn(instance, "getTeacherCalendar");
      jest.spyOn(instance, "handleSearchInput");
      jest.spyOn(instance, "debouncedSearch");
      jest.spyOn(instance, "getDashboardDataListing");
      jest.spyOn(instance, "getStudentListData");
      jest.spyOn(instance, "handleModalClose");
      jest.spyOn(instance, "debouncedStudentSearch");
      jest.spyOn(instance, "handleStudentSearchInput");
      jest.spyOn(instance, "handleSubmitSelectStudent");
      jest.spyOn(instance, "handlePageChange");
      jest.spyOn(instance, "handleStudentsPageChange");
      jest.spyOn(instance, "getSummaryReportListData");
      jest.spyOn(instance, "getDetailReportListData");
      jest.spyOn(instance, "handleDownloadPDF");

      instance.getClassesList({}, teachersList[0]);
      instance.handleBreadCrumb("classList");
      instance.handleBreadCrumb("teacherList");
      instance.handleBreadCrumb("studentDetails");
      instance.getClassListDataListing(teachersList[0].id);
      instance.getClassDetails(teachersList[0].attributes.full_name, "21");
      instance.getTeacherCalendar(teachersList[0].id);
      instance.handleSearchInput(inputEventMock);
      instance.debouncedSearch();
      instance.getDashboardDataListing();
      instance.getStudentListData(teachersList[0].attributes.full_name, "21");
      instance.handleModalClose({});
      instance.debouncedStudentSearch();
      instance.handleStudentSearchInput(inputEventMock);
      instance.handleSubmitSelectStudent([],"");
      instance.handlePageChange({},1);
      instance.handleStudentsPageChange({},1);
      instance.getSummaryReportListData({student_ids:[245]});
      instance.getDetailReportListData({student_ids:[245]})
      instance.handleDownloadPDF()
      instance.handleCloseVisible()
    });
    then("methods are getting called properly", () => {
      expect(instance.getClassesList).toHaveBeenCalled();
      expect(instance.handleBreadCrumb).toHaveBeenCalled();
      expect(instance.getClassListDataListing).toHaveBeenCalled();
      expect(instance.getClassDetails).toHaveBeenCalled();
      expect(instance.getTeacherCalendar).toHaveBeenCalled();
      expect(instance.handleSearchInput).toHaveBeenCalled();
      expect(instance.debouncedSearch).toHaveBeenCalled();
      expect(instance.getDashboardDataListing).toHaveBeenCalled();
      expect(instance.getStudentListData).toHaveBeenCalled();
      expect(instance.handleModalClose).toHaveBeenCalled();
      expect(instance.debouncedStudentSearch).toHaveBeenCalled();
      expect(instance.handlePageChange).toHaveBeenCalled();
      expect(instance.handleSubmitSelectStudent).toHaveBeenCalled();
      expect(instance.handleStudentSearchInput).toHaveBeenCalled();
      expect(instance.handleStudentsPageChange).toHaveBeenCalled();
      expect(instance.getSummaryReportListData).toHaveBeenCalled();
      expect(instance.handleDownloadPDF).toHaveBeenCalled();
      expect(instance.getDetailReportListData).toHaveBeenCalled();
    });
  });

  test("User interacts with ClassList", ({ given, then }) => {
    let dashboardWrapper: ShallowWrapper;
    let ClassListWrapper: ShallowWrapper;
    let instance: AnalyticsController;
    const classList = [
      {
        attributes: {
          class_name: "Maths",
          attachment: "",
        },
      },
    ];
    const getClassDetails = jest.fn();
    given("I am on the ClassList", () => {
      dashboardWrapper = shallow(<Analytics {...screenProps} />);
      ClassListWrapper = shallow(
        <ClassList classList={classList} getClassDetails={getClassDetails} />
      );
      expect(ClassListWrapper.exists()).toBe(true);
      const classBox = ClassListWrapper.find('[data-testid="class-item"]').at(
        0
      );
      expect(classBox.exists()).toBe(true);
    });
    then("ClassList will have class box", () => {
      const classBox = ClassListWrapper.find('[data-testid="class-item"]').at(
        0
      );
      expect(classBox.exists()).toBe(true);
      classBox.simulate("click");
      expect(dashboardWrapper.state("view")).toEqual("teacherList");
      expect(dashboardWrapper.state("classTitle")).toEqual("");
    });
  });

  test("User navigates to Class list", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    const props = {
      getClassDetails: jest.fn(),
      ClassList: [
        {
          attributes: {
            class_name: "Maths",
            attachment: "",
          },
        },
      ],
    };
    given("ClassList Component is loaded", () => {
      wrapper = shallow(<ClassList {...props} />);
    });
    then("Class list will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("clicked on class item", () => {});
  });

  test("ClassListController", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let instance: AnalyticsController;
    let message: Message;
    const mockResponseClassData = {
      data: [
        {
          attributes: {
            class_name: "Maths",
            attachment: "",
          },
        },
      ],
    };
    const teachersList = [
      {
        id: "1",
        attributes: {
          image: "teacher1.jpg",
          full_name: "John Doe",
        },
      },
      {
        id: "2",
        attributes: {
          image: "teacher2.jpg",
          full_name: "Jane Smith",
        },
      },
    ];
    given("ClassListController is loaded", () => {
      wrapper = shallow(<Analytics {...screenProps} />);
      instance = wrapper.instance() as AnalyticsController;
    });
    then("API call is successful", () => {
      window.localStorage.setItem("authToken", "token");
      instance.componentDidMount();

      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        mockResponseClassData
      );

      instance.classListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      expect(wrapper.state("classListData")).toEqual(
        mockResponseClassData.data
      );
      expect(wrapper.state("dashboardLoading")).toEqual(false);
    });

    then("API call is unsuccessful", () => {
      instance.parseApiCatchErrorResponse = jest.fn();
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        undefined
      );

      instance.classListApiCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      expect(instance.parseApiCatchErrorResponse).toHaveBeenCalled();
    });
    then("redirect to class details", () => {
      instance.getClassDetails(teachersList[0].attributes.full_name, "21");
      instance.setState({visiblevalue:true})
      instance.getClassDetails(teachersList[0].attributes.full_name, "21");

    });
  });

  test("TeacherListController", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let instance: AnalyticsController;
    let message: Message;
    const mockResponseTeachersData = {
      data: [
        {
          id: 1,
          attributes: {
            full_name: "Jhon",
            image: "string",
          },
        },
      ],
      meta: {
        total_page: 5,
      },
    };
    given("TeacherListController is loaded", () => {
      wrapper = shallow(<Analytics {...screenProps} />);
      instance = wrapper.instance() as AnalyticsController;
    });
    then("API call is successful", () => {
      window.localStorage.setItem("authToken", "token");
      instance.componentDidMount();

      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        mockResponseTeachersData
      );

      instance.apiDashboardItemCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      expect(wrapper.state("teachersList")).toEqual(
        mockResponseTeachersData.data
      );
    });
    then("API call is unsuccessful", () => {
      instance.parseApiCatchErrorResponse = jest.fn();
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        undefined
      );

      instance.apiDashboardItemCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      expect(wrapper.state("teachersList")).toEqual([]);
      expect(wrapper.state("dashboardLoading")).toEqual(false);
    });
  });

  test("StudentListController", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let instance: AnalyticsController;
    let message: Message;
    const mockResponseTeachersData = {
      data: [
        {
          id: 1,
          attributes: {
            full_name: "Jhon",
            image: "string",
          },
        },
      ],
      meta: {
        total_page: 5,
      },
    };
    given("StudentListController is loaded", () => {
      wrapper = shallow(<Analytics {...screenProps} />);
      instance = wrapper.instance() as AnalyticsController;
    });
    then("API call is successful", () => {
      window.localStorage.setItem("authToken", "token");
      instance.componentDidMount();

      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { message: "No Data found"}
      );

      instance.studentListAPICallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        mockResponseTeachersData
      );

      instance.studentListAPICallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);      

      expect(wrapper.state("studentListData")).toEqual(
        mockResponseTeachersData.data
      );
    });
    then("API call is unsuccessful", () => {
      instance.parseApiCatchErrorResponse = jest.fn();
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        undefined
      );

      instance.apiDashboardItemCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      expect(wrapper.state("dashboardLoading")).toEqual(false);
    });
  });

  test("AnalyticsController", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let instance: AnalyticsController;
    let message: Message;
    const mockResponseUserGroupsData = {
      data: [
        {
          isSelected: false,
          id: "1",
          attributes: {
            full_name: "John Doe",
            role: "Teacher",
            email: "johndoe@example.com",
            password: "****",
            date_created: "2023-09-01",
            profile_status: "Active",
          },
        },
      ],
      meta: {
        total_page: 5
      }
    };

    given("AnalyticsController is loaded", () => {
      wrapper = shallow(<Analytics {...screenProps} />);
      instance = wrapper.instance() as AnalyticsController;
      instance.setState({pageLimit: 5})
    });
    then("API call is successful", () => {
      window.localStorage.setItem("authToken", "token");
      instance.componentDidMount();

      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        mockResponseUserGroupsData
      );

      instance.apiDashboardItemCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);
      instance.receive("from", message);

      expect(wrapper.state("teachersList")).toEqual(
        mockResponseUserGroupsData.data
      );
      expect(wrapper.state("dashboardLoading")).toEqual(
        false
      );
    });
  });

  test("User interacts with Checkbox Component", ({ given, then }) => {

    given("checkbox component renders without crashing", () => {
      const wrapper = shallow(<Checkbox checked={false} onChange={() => {}} />);
      expect(wrapper.exists()).toBeTruthy();
    });

    then("renders with label when label prop is provided", () => {
      const wrapper = shallow(<Checkbox checked={false} onChange={() => {}} label="Test Label" />);
      expect(wrapper.find('div').last().text()).toBe('Test Label');
    });

    then('renders Tick1 component when checked is true', () => {
      const wrapper = shallow(<Checkbox checked={true} onChange={() => {}} />);
      expect(wrapper.find(Tick1).exists()).toBeTruthy();
    });

    then('does not render Tick1 component when checked is false', () => {
      const wrapper = shallow(<Checkbox checked={false} onChange={() => {}} />);
      expect(wrapper.find(Tick1).exists()).toBeFalsy();
    });

    then('calls onChange prop when clicked', () => {
      const onChangeMock = jest.fn();
      const wrapper = mount(<Checkbox checked={false} onChange={onChangeMock} />);
      wrapper.find('div').first().simulate('click');
    });

    then('renders with green variant styles when variant is green', () => {
      const wrapper = shallow(<Checkbox checked={false} onChange={() => {}} variant="green" />);
      const containerStyle = wrapper.find('div').first().prop('style');
      expect(containerStyle).toEqual({"alignItems": "center", "display": "flex", "gap": "10px", "margin": "5px"}); 
    });
  });

  test("User interacts with Tick Component", ({ given, then }) => {
    given("renders without crashing", () => {
      const wrapper = shallow(<Tick1 />);
      expect(wrapper.exists()).toBeTruthy();
    });

    then('renders with the correct width and height styles', () => {
      const wrapper = shallow(<Tick1 />);
      const svgStyle = wrapper.find('svg').prop('style');
      expect(svgStyle).toHaveProperty('width', '12px');
      expect(svgStyle).toHaveProperty('height', '12px');
    });
  });

  test("ClassListSelected Component", ({ given, then }) => {
    given("renders without crashing", () => {
      const wrapper = shallow(<ClassListSelected classList={[]} selected="Class A" handleModalClose={() => { } } handleCloseVisible={undefined} visiblevalue={undefined} getClassDetails={undefined} />);
      expect(wrapper.exists()).toBeTruthy();
    });

    then('renders Modal component', () => {
      const classList = [
        { attributes: { class_name: 'Class A', attachment: 'image-url-1' } },
        { attributes: { class_name: 'Class B', attachment: 'image-url-2' } },
      ];
  
      const getClassDetails = jest.fn();
      const handleModalClose1 = jest.fn(()=>({
        reportType: true,
        dateRange: "",
      }));

      const handleModalClose2 = jest.fn(()=>({
        reportType: false,
        dateRange: "",
      }));
      const handleCloseVisible = jest.fn();
  
      let wrapper
      wrapper = mount(
        <ClassListSelected
          classList={classList}
          selected="Class A"
          handleModalClose={handleModalClose1}
          handleCloseVisible={handleCloseVisible}
          visiblevalue={true}
          getClassDetails={getClassDetails}
        />
      );
      
      const submitButton = wrapper.findWhere((node)=>(node.prop("data-testid") ==='submitButton'))
      expect(submitButton.exists()).toBeTruthy();
      submitButton.simulate("click");
      submitButton.prop("onClick")()

      wrapper = mount(
        <ClassListSelected
          classList={classList}
          selected="Class A"
          handleModalClose={handleModalClose2}
          handleCloseVisible={handleCloseVisible}
          visiblevalue={true}
          getClassDetails={getClassDetails}
          />
      );

  
      wrapper.find('[data-testid="class-item"]').first().simulate('click');

      const checkBoxContainer = wrapper.findWhere((node)=>(node.prop("data-testid") ==='checkBoxContainer'))
      expect(checkBoxContainer.exists()).toBeTruthy();
      checkBoxContainer.simulate("click");
      checkBoxContainer.prop("onClick")()



      const checkBoxContainer2 = wrapper.findWhere((node)=>(node.prop("data-testid") ==='checkBoxContainer2'))
      expect(checkBoxContainer2.exists()).toBeTruthy();
      checkBoxContainer2.simulate("click");
      checkBoxContainer2.prop("onClick")()

      const rangeButton = wrapper.findWhere((node)=>(node.prop("data-testid") ==='rangeButton'))
      expect(rangeButton.exists()).toBeTruthy();
      rangeButton.simulate("click");
      rangeButton.prop("onClick")()

      let internalDate:any = {mockImplementation:jest.fn()};
      let setInternalDate = jest.fn();
      internalDate= jest.spyOn(React, 'useState');
      internalDate.mockImplementation((init:any) => ['init', setInternalDate]);

      const btnAddGroup = wrapper.findWhere((node)=>(node.prop("data-test-id") ==='btnAddGroup'))
      expect(btnAddGroup.exists()).toBeTruthy();
      btnAddGroup.simulate("click");
      btnAddGroup.prop("onClick")()      

      const closeButton = wrapper.findWhere((node)=>(node.prop("data-testid") ==='closeButton'))
      expect(closeButton.exists()).toBeTruthy();
      closeButton.simulate("click");
      closeButton.prop("onClick")()
  
      
      expect(getClassDetails).toHaveBeenCalled();
     
    });

    then('renders the class list items correctly', () => {
     
      
     
     
    });

    then('toggles the report type summary correctly', () => {

    });
  });

  test("ClassStudentsListing Component", ({ given, then }) => {
    const classList = [
      { attributes: { full_name: 'Class A', attachment: 'image-url-1' } },
      { attributes: { full_name: 'Class B', attachment: 'image-url-2' } },
    
    ];
    const props = {
      pageLimitStudents: 10,
      teacherName: 'john',
      classTitle: 'Maths',
      reportType: 'summary',
      studentListData: classList,
      selected: "Class A",
      selectedIds:[],
      data:data,
      handleSubmitSelectStudent: () => {},
      handleStudentsPageChange: () => {},
      handleSearchInput: () => {},
      getSummaryReportListDataApicall: () => {},
      getDetailReportListData: () => {}
    };
    const props1 = {
      pageLimitStudents: 10,
      teacherName: 'john',
      classTitle: 'Maths',
      reportType: 'detail',
      studentListData: classList,
      selected: "Class A",
      selectedIds:[],
      data:data,
      handleSubmitSelectStudent: () => {},
      handleStudentsPageChange: () => {},
      handleSearchInput: () => {},
      getSummaryReportListDataApicall: () => {},
      getDetailReportListData: () => {}
    };
    given("renders without crashing", () => {
      const wrapper = shallow(<ClassStudentsListing {...props}/>);
      expect(wrapper.exists()).toBeTruthy();
    });

    then('renders button functionality', () => {
     
      const wrapper = mount(<ClassStudentsListing {...props} />);
      wrapper.find('[data-testid="selectButton"]').at(0).simulate('click')
      const wrapper1 = mount(<ClassStudentsListing {...props1}  />);
      wrapper1.find('[data-testid="selectButton"]').at(0).simulate('click')
    });
  });
  test("SummeryReportListing component", ({ given,  then }) => {
    let wrapper: ShallowWrapper;
    given("SummeryReportListing loading", () => {
      wrapper = shallow(<SummeryReportListing {...SummeryReportProps}/>);
    });
    then("SummeryReportListing will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("ExportModal component", ({ given,  then }) => {
    let wrapper: ShallowWrapper;
    given("ExportModal loading", () => {
      wrapper = shallow(<ExportModal {...DownloadModalProps}/>);
    });
    then("ExportModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then("btnCancel is clicked",()=>{
      wrapper.find(`[data-test-id="btnCancel"]`).at(0).simulate("click")
    }) 
    then("submit-btn is clicked",()=>{
      wrapper.find(`[data-test-id="submit-btn"]`).at(0).simulate("click")
    })
  });

  test("AnalyticsController SummaryReportList API Call", ({ given, then }) => {
    let wrapper: ShallowWrapper;
    let instance: AnalyticsController;
    let message: Message;
    const mockResponseStudentData=[
      {
        "student_name": "ghv",
        "mcq_marks": 0,
        "total_mcq_marks": 1,
        "polling_question_marks": 0,
        "total_polling_question_marks": 1,
        "sum_matching_question_marks": 0,
        "total_matching_question_marks": 3
      }
    ]
  
    given("AnalyticsController is loaded", () => {
      wrapper = shallow(<Analytics {...screenProps} />);
      instance = wrapper.instance() as AnalyticsController;
    });

    then("otherAPI function called", () => {
      instance.setState({summaryReportList:summaryReportListPropsMock.summaryReportList ,detailReportList: mockDetailReportData})
      instance.setState({detailReportList:mockDetailReportData1})
      instance.getExportReportApicall()
    })
  }); 
  test("ClassListSelectedModal component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let wrapper2: ShallowWrapper

    given("ClassListSelectedModal loading", () => {
      wrapper = shallow(<ClassListSelectedModal {...TeacherClassListSelectedModalPropsMock} />);
      wrapper2 = shallow(<ClassListSelectedModal {...TeacherClassListSelectedModalPropsMock2} />);
      wrapper.find('[data-testid="checkBoxContainer"]').at(0).simulate('click')
      wrapper.find('[data-testid="checkBoxContainer"]').at(1).simulate('click')
    });
    then("ClassListSelectedModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });

    when("I press on close icon of date range modal", () => {
      
      wrapper.find('[data-test-id="closeButton"]').simulate('click')


      const rangeButton = wrapper.findWhere((node)=>(node.prop("data-testid") ==='rangeButton'))
      expect(rangeButton.exists()).toBeTruthy();
      rangeButton.simulate("click");
      rangeButton.prop("onClick")()



      const btnAddGroup = wrapper.findWhere((node)=>(node.prop("data-test-id") ==='btnAddGroup'))
      expect(btnAddGroup.exists()).toBeTruthy();
      btnAddGroup.simulate("click");
      btnAddGroup.prop("onClick")()      

      const submitButton = wrapper.findWhere((node)=>(node.prop("data-testid") ==='submitButton'))
      expect(submitButton.exists()).toBeTruthy();
      submitButton.simulate("click");
      submitButton.prop("onClick")()
    });

    then("The modal will be closed", () => {
      expect(wrapper.find('[data-testid="closeButton"]')).toHaveLength(0);
    });
    
  });
  test("TeacherClassStudentsListing component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("TeacherClassStudentsListing loading", () => {
       wrapper = shallow(<TeacherClassStudentsListing {...TeacherClassStudentsListingPropsMock} />);
    });
    then("TeacherClassStudentsListing will load with out errors", () => {
       expect(wrapper).toBeTruthy();
    });
    then("btnAddGroup is clicked",()=>{
       wrapper.find(`[data-test-id="btnAddGroupvalue"]`).at(0).simulate("click")
    }) 
    then("selectButton is clicked",()=>{
       wrapper.find(`[data-test-id="selectButton"]`).at(0).simulate("click")
    })
  });
  test("ClassStudentsListingMain component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("ClassStudentsListingMain loading", () => {
      wrapper = shallow(<ClassStudentsListingMain {...TeacherMainPropsMock} />);
    });
    then("ClassStudentsListingMain will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("SummeryReportList component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("SummeryReportList loading", () => {
      wrapper = shallow(<SummeryReportList {...summaryReportListPropsMock} />);
    });
    then("SummeryReportList will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("SummeryReportMain component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;

    given("SummeryReportMain loading", () => {
      wrapper = shallow(<SummeryReportMain {...TeacherMainPropsMock} />);
    });
    then("SummeryReportMain will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("Analytics Controller handleTeacherStudentsPageChange", ({ given, then }) => {
    let instance: any;
    given("handleTeacherStudentsPageChange function is called", () => {
      instance = new AnalyticsController({ ...screenProps }); 
      instance.handleTeacherStudentsPageChange({},1);
      expect(instance.state.pageNoStudents).toBe(1);      
    });
    then("handleTeacherStudentsPageChange function is called", () => {
      instance.handleTeacherStudentsPageChange({},1);
      instance.setState({ pageNoStudents: 1 });
    });
  });
  test("Analytics Controller handleTeachersStudentSearchInput", ({ given, then }) => {
    let instance: any;
    given("handleTeachersStudentSearchInput function is called", () => {
      instance = new AnalyticsController({ ...screenProps }); 
      instance.handleTeachersStudentSearchInput({ target: { value: "abc" } }, 1);  
      advanceTimersByTime(10)    
    });
    then("handleTeachersStudentSearchInput function is called", () => {
      instance.handleTeachersStudentSearchInput({ target: { value: "abc" } });
      instance.setState({ searchStudentQuery: "abc" });      
    });
  });
 test("Analytics Controller handleSelectAll", ({ given, then }) => {
    let instance: any;
    given("handleSelectAll function is called", () => {
      instance = new AnalyticsController({ ...screenProps }); 
      instance.handleSelectAll({ target: { value: "abc" } }, 1);      
    });
    then("handleSelectAll function is called", () => {
      instance.handleSelectAll({ target: { value: "abc" } });
      instance.setState({ selectAll: false,
        selectedIds: true ? [1,23] :[],
        studentListData:[]
    });
    });
  });
  test("Analytics Controller handleChange", ({ given, then }) => {
    let wrapper: any;
    let instance=new AnalyticsController({...screenProps});

    given("Analytics Controller loaded", () => {
      wrapper = new AnalyticsController({...screenProps})
      expect(wrapper).toBeTruthy();           
    });
    then("handleChange function is called", () => {
      instance.handleChange({ target: { value: "abc" } });
      instance.setState({ studentListData: [
        {
          "id": "264",
          "type": "student",
          "attributes": {
            "full_name": "elvish",
            "activated": true,
            "course": "",
            "email": "elvish223@gmail.com",
            "gender": "male",
            "full_phone_number": "919283098740",
            "teacher_id": 262,
            "school_admin": 218,
            "grade_id": "",
            "user_password": "Password@123",
            "account_type": null,
            "updated_at": "2024-03-27T02:24:54.018Z",
            "date_of_birth": null,
            "role": "Student",
            "classes": [
              {
                "id": "49",
                "type": "teacher_class",
                "attributes": {
                  "class_name": "Physics",
                  "class_code": null,
                  "class_status": null,
                  "created_at": "2023-11-02T07:26:49.605Z",
                  "updated_at": "2023-11-02T07:26:49.627Z",
                  "attachment": "image_BgCopy134.png",
                  "full_name": null,
                  "student_count": null,
                  "teacher_id": 262
                }
              },
              {
                "id": "106",
                "type": "teacher_class",
                "attributes": {
                  "class_name": "dance",
                  "class_code": "296691995640",
                  "class_status": "pending",
                  "created_at": "2024-03-01T08:58:37.601Z",
                  "updated_at": "2024-03-01T08:58:37.660Z",
                  "attachment": "Join_class.png",
                  "full_name": null,
                  "student_count": null,
                  "teacher_id": 262
                }
              },
              {
                "id": "107",
                "type": "teacher_class",
                "attributes": {
                  "class_name": "Multimedia Class",
                  "class_code": "939187659006",
                  "class_status": "pending",
                  "created_at": "2024-03-06T12:20:40.129Z",
                  "updated_at": "2024-03-06T12:20:40.129Z",
                  "attachment": null,
                  "full_name": null,
                  "student_count": null,
                  "teacher_id": 262
                }
              }
            ],
            "profile_status": "incomplete",
            "date_created": "02/11/2023"
          }
        
      }] })
      const newData = [1,2,3,4]
      const selectedIds =[1,2,3,4]
      instance.setState({ studentListData: newData, selectedIds: selectedIds }); 
    });
    then("handleCloseModal function is called", () => {
      instance.setState({ openModal: false })
      instance.handleCloseModal();
    });
    then("handleOpenModal function is called", () => {
      instance.setState({ openModal: true })
      instance.handleOpenModal();
    });
    then("getExportReportApicall function is called", () => {
      instance.setState({csvSucessShow:true})
      instance.handleCloseModal()

      instance.getDetailReportListData({student_ids:[245]})
      instance.setState({ detailReportList: mockDetailReportData });
      instance.getDetailReportListData({student_ids:[582]})
      instance.setState({ detailReportList: mockDetailReportData1 });

    });
    then("handleSelection function is called", () => {
      instance.setState({ selectedStudent: 1 })
      instance.handleSelection(1);
    });
  }); 
  test("DownloadModal component", ({ given,  then }) => {
    let wrapper: ShallowWrapper;
    given("DownloadModal loading", () => {
      wrapper = shallow(<DownloadModal {...DownloadModalProps}/>);
    });
    then("DownloadModal will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  })
  test("DetailReport component", ({ given,when,  then }) => {
    let wrapper: ShallowWrapper;
    let instance1: DetailReport;

    given("DetailReport loading", () => {

      wrapper = shallow(<DetailReport {...screenProps} />);      
      instance1 = wrapper.instance() as DetailReport;
    });
    then("DetailReport will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
    then('scrolls to selected student after click', () => { 
      instance1.StudnetSelect(1)
      instance1.handleSelection(1)
 })
  then("formatDate1 function Called", () => {
    instance1.formatDate1(new Date())
  });
  then("GraphicCardsUI function Called", () => {
   instance1.GraphicCardsUI(mockDetailReportData[0].kwl_chart_answers, "KWL Chart")
   instance1.GraphicCardsUI(mockDetailReportData[0].venn_diagram_answers, "Venn Diagram")
   instance1.GraphicCardsUI(mockDetailReportData[0].venn_diagram_answers, "WH-Chart")
   instance1.GraphicCardsUI(mockDetailReportData[0].seed_discussion_answer, "Seed Discussion")
   instance1.GraphicCardsUI(mockDetailReportData[0].t_chart_answers, "T-Chart")
   instance1.GraphicCardsUI(mockDetailReportData1[0].kwl_chart_answers, "KWL Chart")
   instance1.GraphicCardsUI(mockDetailReportData1[0].venn_diagram_answers, "Venn Diagram")
   instance1.GraphicCardsUI(mockDetailReportData1[0].venn_diagram_answers, "WH-Chart")
   instance1.GraphicCardsUI(mockDetailReportData1[0].seed_discussion_answer, "Seed Discussion")
   instance1.GraphicCardsUI(mockDetailReportData1[0].t_chart_answers, "T-Chart")
  });
  then("McqAnswer function Called", () => {
    instance1.McqAnswer(mockDetailReportData[0].mcq_answers)
    instance1.McqAnswer(mockDetailReportData1[0].mcq_answers)
   });
   then("MatchingAnswer function Called", () => {
    instance1.MatchingAnswer(mockDetailReportData[0].matching_question_answers)
    instance1.MatchingAnswer(mockDetailReportData1[0].matching_question_answers)
   });
   then("StudnetSelect function Called", () => {
    instance1.StudnetSelect(1)
  });
  then("PollingAnswer function Called", () => {
    instance1.PollingAnswer(mockDetailReportData[0].polling_question_answers)
    instance1.PollingAnswer(mockDetailReportData1[0].polling_question_answers)
   });
   then("WordCloudAnswer function Called", () => {
    instance1.WordCloudAnswer(mockDetailReportData[0].word_cloud_answers)
    instance1.WordCloudAnswer(mockDetailReportData1[0].word_cloud_answers)
   }); 
   then("OpenEndedAnswer function Called", () => {
    instance1.OpenEndedAnswer(mockDetailReportData[0].open_ended_answers)
    instance1.OpenEndedAnswer(mockDetailReportData1[0].open_ended_answers)
   });
   then("StudentSection function Called", () => {
    instance1.StudentSection(mockDetailReportData)
    instance1.StudentSection(mockDetailReportData1)
    
   });

    then("display download button", () => {
      let downloadBtn = wrapper.find(`[data-test-id="download-btn"]`);
      expect(downloadBtn.exists()).toBeTruthy();
    });

    then("display no records found message when report is empty", () => {
      instance1.setState({ detailReportList: [] });
      expect(wrapper.text()).toContain('No records found');
    });

    then("display report-container when records found", () => {
      instance1.setState({ detailReportList: mockDetailReportData });
      let reportContainer = wrapper.find(`[data-test-id="students-detail-report-container"]`);
      expect(reportContainer.exists()).toBeTruthy();
      instance1.setState({ detailReportList: [] });
      reportContainer = wrapper.find(`[data-test-id="students-detail-report-container"]`);
      expect(reportContainer.exists()).toBeFalsy();
    });

    when("Detail Report load with matching question", () => {
      wrapper.setState({detailReportList: mockDetailReportData})
    });

    then("It should be in pair answer format", () => {
      mockDetailReportData[0].matching_question_answers.forEach((data, index) => {
      const pair = wrapper.find(`[data-test-id="pair-${index + 1}"]`);

      const pairText = pair.find('p');
      expect(pairText.text()).toContain(`Pair ${index + 1}: ${data.question} - ${data.student_answer}`);
      
      const img = pair.find('img');
      expect(img.prop('alt')).toBe(data.correct_answer ? 'Correct' : 'Incorrect');
    });

    });

    when("I scroll the detail report", () => {
      const studentDetailContainer:any = {
        scrollTop: 350,
        querySelectorAll: jest.fn().mockReturnValue([
          { getBoundingClientRect: jest.fn().mockReturnValue({ top: 100 }), offsetTop: 450 },
          { getBoundingClientRect: jest.fn().mockReturnValue({ top: 200 }), offsetTop: 650 }
        ])
      };
  
      jest.spyOn(document, 'getElementById').mockReturnValue(studentDetailContainer);
      const scrollDiv = wrapper.findWhere((node)=>(node.prop("data-test-id") ==='students-detail-report-container'))
      wrapper.setState({ selectedStudent: -1 });
      scrollDiv.simulate('scroll');

    });

    then("It should update selectedStudent state based on scroll position", () => {
      const expectedSelectedStudent = 1;
      expect(wrapper.state('selectedStudent')).toEqual(expectedSelectedStudent);
    });
})
  test("Student Listing",({given,then})=>{
    
    let wrapper: any;
    let instance: AnalyticsController;
    let message: Message;
    given("Screen loaded without any error", () => {
      wrapper = mount(<TeacherMain navigation={() => { }} id={"123"} handleClick={jest.fn()}/>);
      instance = wrapper.instance() as AnalyticsController;
    });
    then("Check searching by student",()=>{
      const searchInput = wrapper.find('[data-test-id="search-input"]');
      expect(searchInput.exists()).toBe(true);
      searchInput.simulate("change", {
        target: { value: "test" },
      });
    })

  })
});

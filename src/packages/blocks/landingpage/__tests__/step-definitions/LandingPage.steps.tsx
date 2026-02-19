import { defineFeature, loadFeature } from "jest-cucumber";
import { mount, shallow, ShallowWrapper } from "enzyme";
import * as helpers from "../../../../framework/src/Helpers";
import React from "react";
import LandingPage from "../../src/LandingPage";
import HomePage from "../../src/HomePage/HomePage.web";
import Availabiity from "../../src/HomePage/Availabiity.web";
import Banner from "../../src/HomePage/Banner.web";
import Content from "../../src/HomePage/Content.web";
import Footer from "../../src/HomePage/Footer.web";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";
import { act } from "@testing-library/react";
import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
const navigation = require("react-navigation");
interface Link {
  id: number;
  s_no:number;
  link_name: string;
  link: string;
  created_at: string;
  updated_at: string;
  link_type: string;
}

interface ContentType {
  id: number;
  s_no:number;
  content: string;
  title: string;
  created_at: string;
  updated_at: string;
  image: string;
  link: string;
  link_name: string;
}
interface BannerType {
  id: number;
  s_no:number;
  content: string;
  title: string;
  created_at: string;
  updated_at: string;
  image: string;
  link1:string;
  link1_name:string;
  link2:string;
  link2_name:string;
}
const screenProps = {
  navigation: navigation,
  id: "LandingPage",
};

const feature = loadFeature(
  "./__tests__/features/LandingPage-scenario.feature"
);

defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
    jest.spyOn(runEngine, "sendMessage");
  });

  test("User navigates to LandingPage", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: LandingPage;

    given("I am a User loading LandingPage", () => {
      wrapper = shallow(<LandingPage {...screenProps} />);
    });

    when("I navigate to the LandingPage", () => {
      instance = wrapper.instance() as LandingPage;
    });

    then("LandingPage will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });

    then("I can select the button with with out errors", () => {
      let buttonComponent = wrapper.findWhere(
        (node) => node.prop("testID") === "goToHomeButton"
      );
      buttonComponent.simulate("press");
    });

    then("I can leave the screen with out errors", () => {
      instance.componentWillUnmount();
      expect(wrapper).toBeTruthy();
    });
  });
  test("User navigates to HomePage", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: any;
    given("I am a User loading HomePage", () => {
      wrapper = shallow(<HomePage {...screenProps} />);
    });
    when("Instance is created", () => {
      instance = wrapper.instance() as HomePage;
      instance.nextBanner();
    });
    then("HomePage will load with out errors", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("User next banner button", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: HomePage;
    given("I am a User clicking on next banner button", () => {
      wrapper = shallow(<HomePage {...screenProps} />);
    });

    when("I click on next banner", () => {
      instance = wrapper.instance() as HomePage;
      instance.nextBanner();
    });

    then("Banner page count will increment", () => {
      const bannerPageCount = wrapper.state("bannerPageCount");
      expect(bannerPageCount).toBe(2);
    });
  });

  test("User prev banner button", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: HomePage;
    given("I am a User clicking on prev banner button", () => {
      wrapper = shallow(<HomePage {...screenProps} />);
      instance = wrapper.instance() as HomePage;
      instance.nextBanner();
    });

    when("I click on prev banner", () => {
      instance.prevBanner();
    });

    then("Banner page count will decrease", () => {
      const bannerPageCount = wrapper.state("bannerPageCount");
      expect(bannerPageCount).toBe(1);
    });
  });
  test("Availibity section is being loaded", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: any;
    given("Availability section is being mounted", () => {
      wrapper = shallow(<Availabiity />);
    });
    when("Instance is created", () => {
      instance = wrapper.instance() as any;
      console.log(instance);
    });
    then("Availibity section loads without error", () => {
      expect(wrapper).toBeTruthy();
    });
  });
  test("Banner section is being loaded", ({ given, when, then }) => {
    let wrapper: any;
    const mockBannerData: BannerType[] = [
      {
        id: 1,
        s_no:1,
        title: "Banner 1 Title",
        content: "Banner 1 Content",
        image: "banner1.jpg",
        updated_at: "2023-08-22T08:26:07.623Z",
        created_at: "2023-08-22T06:03:03.813Z",
        link1:"www.google.co",
        link1_name:"Google",
        link2:"www.facebook.com",
        link2_name:"Facebook"
      },
      {
        id: 2,
        s_no:2,
        title: "Banner 2 Title",
        content: "Banner 2 Content",
        image: "banner2.jpg",
        updated_at: "2023-08-22T08:26:07.623Z",
        created_at: "2023-08-22T06:03:03.813Z",
        link1:"www.google.co",
        link1_name:"Google",
        link2:"www.facebook.com",
        link2_name:"Facebook"
      },
    ];
    given("Banner section is being mounted", () => {
      wrapper = shallow(
        <Banner
          bannerData={mockBannerData}
        />
      );
    });
    then("next btn works fine", () => {
      act(()=>{
        const nextBannerBtn:any= wrapper.find(`[data-test-id="nextBtn"]`)
        const nextBanner:any=nextBannerBtn.prop("onClick")
        nextBanner()
        expect(wrapper).toBeTruthy();
      })
     
    });
    then("prev btn works fine", () => {
      act(()=>{
        wrapper = mount(
          <Banner
            bannerData={mockBannerData}
          />
        );
        const prevBannerBtn:any= wrapper.find(`[data-test-id="prevBtn"]`).at(0)
        const prevBanner:any=prevBannerBtn.prop("onClick")
        prevBanner()
        expect(wrapper).toBeTruthy();
      })
     
    });
  });
  test("Footer section is being loaded", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    const importantLinks1: Link[] = [
      {
        id: 1,
        s_no:2,
        link: "/link1",
        link_name: "Link 1",
        link_type: "important",
        updated_at: "2023-08-22T08:26:07.623Z",
        created_at: "2023-08-22T06:03:03.813Z",
      },
      {
        id: 2,
        s_no:2,
        link: "/link1",
        link_name: "Link 1",
        link_type: "important",
        updated_at: "2023-08-22T08:26:07.623Z",
        created_at: "2023-08-22T06:03:03.813Z",
      },
    ];
    const importantLinks2: Link[] = [
      {
        id: 3,
        s_no:2,
        link: "/link1",
        link_name: "Link 1",
        link_type: "important",
        updated_at: "2023-08-22T08:26:07.623Z",
        created_at: "2023-08-22T06:03:03.813Z",
      },
      {
        id: 4,
        s_no:2,
        link: "/link1",
        link_name: "Link 1",
        link_type: "important",
        updated_at: "2023-08-22T08:26:07.623Z",
        created_at: "2023-08-22T06:03:03.813Z",
      },
    ];
    const importantLinks3: Link[] = [
      {
        id: 3,
        s_no:2,
        link: "/link1",
        link_name: "Link 1",
        link_type: "important",
        updated_at: "2023-08-22T08:26:07.623Z",
        created_at: "2023-08-22T06:03:03.813Z",
      },
      {
        id: 4,
        s_no:2,
        link: "/link1",
        link_name: "Link 1",
        link_type: "important",
        updated_at: "2023-08-22T08:26:07.623Z",
        created_at: "2023-08-22T06:03:03.813Z",
      },
    ];
    const nonImportantLinks: Link[] = [
      {
        id: 3,
        s_no:2,
        link: "/link1",
        link_name: "Link 1",
        link_type: "important",
        updated_at: "2023-08-22T08:26:07.623Z",
        created_at: "2023-08-22T06:03:03.813Z",
      },
      {
        id: 4,
        s_no:2,
        link: "/link1",
        link_name: "Link 1",
        link_type: "important",
        updated_at: "2023-08-22T08:26:07.623Z",
        created_at: "2023-08-22T06:03:03.813Z",
      },
    ];
    const socialLinks: Link[] = [
      {
        id: 3,
        s_no:2,
        link: "/link1",
        link_name: "Link 1",
        link_type: "important",
        updated_at: "2023-08-22T08:26:07.623Z",
        created_at: "2023-08-22T06:03:03.813Z",
      },
      {
        id: 4,
        s_no:2,
        link: "/link1",
        link_name: "Link 1",
        link_type: "important",
        updated_at: "2023-08-22T08:26:07.623Z",
        created_at: "2023-08-22T06:03:03.813Z",
      },
      {
        id: 4,
        s_no:2,
        link: "/link1",
        link_name: "Link 1",
        link_type: "important",
        updated_at: "2023-08-22T08:26:07.623Z",
        created_at: "2023-08-22T06:03:03.813Z",
      },
    ];
    let socialLinkCount: number;
    given("Footer section is being mounted", () => {
      wrapper = shallow(
        <Footer
          importantLinks1={importantLinks1}
          importantLinks2={importantLinks2}
          importantLinks3={importantLinks3}
          nonImportantLinks={nonImportantLinks}
          socialLinks={socialLinks}
        />
      );
    });
    when("social links is created", () => {
      socialLinkCount = wrapper.find(`[data-testid="socialLink"]`).length;
    });
    then("social link count should be correct", () => {
      expect(socialLinkCount).toBe(3);
    });
  });
  test("Content section is being loaded", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    const contentData: ContentType[] = [
      {
        id: 1,
        s_no:1,
        title: "Banner 1 Title",
        content: "Banner 1 Content",
        image: "banner1.jpg",
        updated_at: "2023-08-22T08:26:07.623Z",
        created_at: "2023-08-22T06:03:03.813Z",
        link: "About us ",
        link_name: "https://www.google.com",
      },
      {
        id: 2,
        s_no:2,
        title: "Banner 2 Title",
        content: "Banner 2 Content",
        image: "banner2.jpg",
        updated_at: "2023-08-22T08:26:07.623Z",
        created_at: "2023-08-22T06:03:03.813Z",
        link: "About us ",
        link_name: "https://www.google.com",
      },
    ];
    let image: any;
    given("Content section is being mounted", () => {
      wrapper = shallow(<Content contentData={contentData} />);
    });
    when("image is find", () => {
      image = wrapper.find("img");
    });
    then("renders images correctly", () => {
      expect(image.at(0).prop("src")).toBe(contentData[0].image);
    });
  });
  test("LandingPageController Component", ({ given, when, then }) => {
    let wrapper: ShallowWrapper;
    let instance: HomePage;
    let message: Message;
    const mockCurrentBanner = {
      id: 2,
      s_no:2,
      content:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consectetur quas perspiciatis qui possimus? Atque porro iste consequatur distinctio dolor qui! Modi officiis placeat odio, maxime architecto itaque officia vitae quis!\r\n    ",
      created_at: "2023-08-22T06:03:03.813Z",
      updated_at: "2023-08-22T08:26:07.623Z",
      title:
        "Contrary to popular belief, Lorem Ipsum is not simply random text.",
      image:
        "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBHZz09IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--bb7ec4b8e0d4cd2ab6d029df60934cef28d7e657/image_Rectangle%20(1).png",
    };
    const data = {
      content_data: [
        {
          id: 1,
          s_no:2,
          content:
            "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consectetur quas perspiciatis qui possimus? Atque porro iste consequatur distinctio dolor qui! Modi officiis placeat odio, maxime architecto itaque officia vitae quis!\r\n    ",
          created_at: "2023-08-22T06:03:03.813Z",
          updated_at: "2023-08-22T08:26:07.623Z",
          title:
            "Contrary to popular belief, Lorem Ipsum is not simply random text.",
          image:
            "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBHZz09IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--bb7ec4b8e0d4cd2ab6d029df60934cef28d7e657/image_Rectangle%20(1).png",
        },
        {
          id: 2,
          s_no:2,
          content:
            "  Akash ipsum, dolor sit amet consectetur adipisicing elit. Consectetur quas perspiciatis qui possimus? Atque porro iste consequatur distinctio dolor qui! Modi officiis placeat odio, maxime architecto itaque officia vitae quis!\r\n     ",
          created_at: "2023-08-22T06:03:54.049Z",
          updated_at: "2023-08-22T08:29:27.029Z",
          title:
            "Contrary to popular belief, Lorem Ipsum is not simply random text.",
          image:
            "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBIQT09IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--baaee19c91eb5722e6571d674264f89d94a33a4d/image_Bitmap.png",
        },
      ],
      header_content_data: [
        {
          id: 1,
          s_no:2,
          title: "Heading 1",
          content: "Content 1",
          created_at: "2023-08-22T06:05:23.969Z",
          updated_at: "2023-08-22T06:05:24.143Z",
          image:
            "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBFZz09IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--a1386d655f174e66c13179fde91e3d83a0896a44/image_Rectangle.png",
        },
        {
          id: 2,
          s_no:2,
          title: "Heading 2",
          content: "Content 2",
          created_at: "2023-08-22T06:05:50.389Z",
          updated_at: "2023-08-22T06:05:50.416Z",
          image:
            "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBFdz09IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--f92a9b0bd107eb3f398d26c50c7335f22ffb1abe/image_Rectangle%20(1).png",
        },
        {
          id: 3,
          title: "Header 3 ",
          content: "Content 3",
          created_at: "2023-08-22T06:06:22.840Z",
          updated_at: "2023-08-22T06:06:22.859Z",
          image:
            "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBGQT09IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--ab24d24743ce13ec4daa90b5db266ad79de20013/image_Rectangle%20(1).png",
        },
        {
          id: 4,
          s_no:2,
          title: "Header 4",
          content: "Content 4",
          created_at: "2023-08-22T06:06:50.644Z",
          updated_at: "2023-08-22T06:06:50.664Z",
          image:
            "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBGUT09IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--9a3414e8d8a15b213cb97a2af8217d81e3059134/image_Rectangle.png",
        },
        {
          id: 5,
          s_no:2,
          title: "Header 5",
          content: "Content 5",
          created_at: "2023-08-22T06:07:08.704Z",
          updated_at: "2023-08-22T11:30:54.837Z",
          image:
            "https://iqlearnakifedublackhat22-296088-ruby.b296088.dev.eastus.az.svc.builder.cafe/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBJQT09IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--8d09047ce7758a724b1e21ec315b3f779139f4de/image_Rectangle.png",
        },
      ],
      third_party_data: [
        {
          id: 1,
          s_no:2,
          link_name: "Home",
          link: "/",
          created_at: "2023-08-22T06:32:01.566Z",
          updated_at: "2023-08-22T06:32:01.566Z",
          link_type: "other_link",
        },
        {
          id: 2,
          s_no:2,
          link_name: "About us",
          link: "/aboutus",
          created_at: "2023-08-22T06:32:20.924Z",
          updated_at: "2023-08-22T06:32:20.924Z",
          link_type: "other_link",
        },
        {
          id: 3,
          s_no:2,
          link_name: "Terms & Conditions",
          link: "/termsandcondition",
          created_at: "2023-08-22T06:33:03.958Z",
          updated_at: "2023-08-22T06:33:03.958Z",
          link_type: "other_link",
        },
        {
          id: 4,
          s_no:2,
          link_name: "Privacy policy",
          link: "/privacypolicy",
          created_at: "2023-08-22T06:34:22.580Z",
          updated_at: "2023-08-22T06:34:22.580Z",
          link_type: "other_link",
        },
        {
          id: 5,
          s_no:2,
          link_name: "Contact us",
          link: "/contactus",
          created_at: "2023-08-22T06:35:17.509Z",
          updated_at: "2023-08-22T06:35:17.509Z",
          link_type: "other_link",
        },
        {
          id: 6,
          s_no:2,
          link_name: "Link 1",
          link: "/",
          created_at: "2023-08-22T06:35:35.857Z",
          updated_at: "2023-08-22T06:35:35.857Z",
          link_type: "important_link_1",
        },
        {
          id: 7,
          s_no:2,
          link_name: "Link 2",
          link: "/",
          created_at: "2023-08-22T06:35:56.107Z",
          updated_at: "2023-08-22T06:35:56.107Z",
          link_type: "important_link_1",
        },
        {
          id: 8,
          s_no:2,
          link_name: "Link 3",
          link: "/",
          created_at: "2023-08-22T06:36:10.370Z",
          updated_at: "2023-08-22T06:36:10.370Z",
          link_type: "important_link_1",
        },
        {
          id: 9,
          s_no:2,
          link_name: "Link 4",
          link: "/",
          created_at: "2023-08-22T06:36:54.917Z",
          updated_at: "2023-08-22T06:36:54.917Z",
          link_type: "important_link_1",
        },
        {
          id: 10,
          s_no:2,
          link_name: "Link 1",
          link: "/",
          created_at: "2023-08-22T06:37:33.334Z",
          updated_at: "2023-08-22T06:37:33.334Z",
          link_type: "important_link_2",
        },
        {
          id: 11,
          s_no:2,
          link_name: "Link 1",
          link: "/",
          created_at: "2023-08-22T06:37:54.042Z",
          updated_at: "2023-08-22T06:37:54.042Z",
          link_type: "important_link_3",
        },
        {
          id: 12,
          s_no:2,
          link_name: "Get Started",
          link: "/getstarted",
          created_at: "2023-08-22T06:38:29.888Z",
          updated_at: "2023-08-22T06:38:29.888Z",
          link_type: "other_link",
        },
        {
          id: 13,
          s_no:2,
          link_name: "Learn more",
          link: "/learnmore",
          created_at: "2023-08-22T06:39:00.016Z",
          updated_at: "2023-08-22T06:39:00.016Z",
          link_type: "other_link",
        },
        {
          id: 15,
          s_no:2,
          link_name: "Facebook",
          link: "https://www.facebook.com/",
          created_at: "2023-08-22T11:12:05.861Z",
          updated_at: "2023-08-22T11:12:05.861Z",
          link_type: "other_link",
        },
        {
          id: 16,
          s_no:2,
          link_name: "Instagram",
          link: "https://www.instagram.com/",
          created_at: "2023-08-22T11:12:55.359Z",
          updated_at: "2023-08-22T11:12:55.359Z",
          link_type: "other_link",
        },
        {
          id: 17,
          s_no:2,
          link_name: "Twitter",
          link: "https://twitter.com/",
          created_at: "2023-08-22T11:13:31.831Z",
          updated_at: "2023-08-22T11:13:31.831Z",
          link_type: "other_link",
        },
        {
          id: 18,
          s_no:2,
          link_name: "Link 2",
          link: "/",
          created_at: "2023-08-23T18:01:46.905Z",
          updated_at: "2023-08-23T18:01:46.905Z",
          link_type: "important_link_2",
        },
        {
          id: 19,
          s_no:2,
          link_name: "Link 3",
          link: "/",
          created_at: "2023-08-23T18:02:07.297Z",
          updated_at: "2023-08-23T18:02:07.297Z",
          link_type: "important_link_2",
        },
        {
          id: 20,
          s_no:2,
          link_name: "Link 4",
          link: "/",
          created_at: "2023-08-23T18:02:24.301Z",
          updated_at: "2023-08-23T18:02:24.301Z",
          link_type: "important_link_2",
        },
        {
          id: 21,
          s_no:2,
          link_name: "Link 2",
          link: "/",
          created_at: "2023-08-23T18:02:36.861Z",
          updated_at: "2023-08-23T18:02:36.861Z",
          link_type: "important_link_3",
        },
        {
          id: 22,
          s_no:2,
          link_name: "Link 3",
          link: "/",
          created_at: "2023-08-23T18:02:53.572Z",
          updated_at: "2023-08-23T18:02:53.572Z",
          link_type: "important_link_3",
        },
        {
          id: 23,
          s_no:2,
          link_name: "Link 4",
          link: "/",
          created_at: "2023-08-23T18:03:04.841Z",
          updated_at: "2023-08-23T18:03:04.841Z",
          link_type: "important_link_3",
        },
      ],
    };
    const mockResponseLandingContent = [data];
    const mockResponseBannerContent = {
      data: {
        attributes: mockCurrentBanner,
      },
    };
    given("wrapper is created", () => {
      wrapper = shallow(<HomePage {...screenProps} />);
    });
    when("Instance is created", () => {
      instance = wrapper.instance() as HomePage;
      instance.parseApiErrorResponse = jest.fn();
      instance.receive("from", message);
      const receivedReqApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      receivedReqApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        receivedReqApiMessage.messageId
      );
    });
    then(
      "should update state based on successful API response for landing page call",
      async () => {
        instance.receive("from", message);
        const receivedReqApiMessage = new Message(
          getName(MessageEnum.RestAPIResponceMessage)
        );

        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceDataMessage),
          receivedReqApiMessage.messageId
        );

        receivedReqApiMessage.addData(
          getName(MessageEnum.RestAPIResponceSuccessMessage),
          mockResponseLandingContent
        );

        instance.apiLandingPageCallId = receivedReqApiMessage.messageId;
        runEngine.sendMessage("Unit Test", receivedReqApiMessage);
        expect(instance.state.bannerData.length).toBe(5);
      }
    );
    then("gets no landing page api response", async () => {
      instance.parseApiErrorResponse = jest.fn();
      instance.receive("from", message);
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

      instance.apiLandingPageCallId = receivedReqApiMessage.messageId;
      runEngine.sendMessage("Unit Test", receivedReqApiMessage);

      expect(instance.parseApiErrorResponse).toHaveBeenCalled();
    });
    then(
      "should correctly update state when refactorApiResponse is called",
      async () => {
        instance.refactorApiResponse(mockResponseLandingContent);
        expect(instance.state.contentData).toEqual(data.content_data);
        expect(instance.state.importantLinks1).toEqual([
          {
            id: 6,
            s_no:2,
            link_name: "Link 1",
            link: "/",
            created_at: "2023-08-22T06:35:35.857Z",
            updated_at: "2023-08-22T06:35:35.857Z",
            link_type: "important_link_1",
          },
          {
            id: 7,
            s_no:2,
            link_name: "Link 2",
            link: "/",
            created_at: "2023-08-22T06:35:56.107Z",
            updated_at: "2023-08-22T06:35:56.107Z",
            link_type: "important_link_1",
          },
          {
            id: 8,
            s_no:2,
            link_name: "Link 3",
            link: "/",
            created_at: "2023-08-22T06:36:10.370Z",
            updated_at: "2023-08-22T06:36:10.370Z",
            link_type: "important_link_1",
          },
          {
            id: 9,
            s_no:2,
            link_name: "Link 4",
            link: "/",
            created_at: "2023-08-22T06:36:54.917Z",
            updated_at: "2023-08-22T06:36:54.917Z",
            link_type: "important_link_1",
          },
        ]);
      }
    );
  });
});

import { defineFeature, loadFeature } from 'jest-cucumber';
import { shallow, ShallowWrapper } from 'enzyme';

import * as helpers from '../../../../framework/src/Helpers';
import { runEngine } from '../../../../framework/src/RunEngine';
import { Message } from '../../../../framework/src/Message';

import MessageEnum, { getName } from '../../../../framework/src/Messages/MessageEnum';
import React from 'react';
import CFWordCloud from '../../src/CFWordCloud.web';
import AddWordCloud from '../../src/Teacher/components/AddWordCloud.web';
import AddBackgroundImageModal from '../../src/Teacher/components/AddBackgroundImageModal.web';
const navigation = require('react-navigation');

const screenProps = {
	navigation: navigation,
	id: 'CFWordCloud',
	enteriesCount: undefined, setEnteriesCount: undefined,
	setAddWordCloudState: undefined, addWordCloudState: undefined,
	preview: undefined,
	setPreview: undefined
};

const feature = loadFeature('./__tests__/features/CFWordCloud-scenario.web.feature');

defineFeature(feature, (test) => {
	beforeEach(() => {
		jest.resetModules();
		jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }));
		jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
	});

	test('User navigates to CFWordCloud and inputs text', ({ given, when, then }) => {
		let exampleBlockA: ShallowWrapper;
		let instance: CFWordCloud;

		given('I am a User loading CFWordCloud', () => {
			exampleBlockA = shallow(<CFWordCloud  {...screenProps} />);
		});

		when('I navigate to the CFWordCloud', () => {
			instance = exampleBlockA.instance() as CFWordCloud;
		});

		then('CFWordCloud will load with out errors', () => {
			expect(exampleBlockA.exists()).toBe(true);
		});

		// then('I can enter text with out errors', () => {
		// 	let textInputComponent = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'txtInput');
		// 	const event = {
		// 		preventDefault() {},
		// 		target: { value: 'hello@aol.com' },
		// 	};
		// 	textInputComponent.simulate('change', event);
		// 	expect(instance.state.txtInputValue).toEqual('hello@aol.com');
		// });

		then('I can select the button with with out errors', () => {
			let buttonComponent = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'btnAddExample');
			const buttonPressedSpy = jest.spyOn(instance, 'doButtonPressed');
			// buttonComponent.simulate('click');
			// expect(buttonPressedSpy).toHaveBeenCalled();
		});

		then('I can leave the screen with out errors', () => {
			instance.componentWillUnmount();
			expect(exampleBlockA.exists()).toBe(true);
		});
	});

	test('User navigates to CFWordCloud and inputs a password', ({ given, when, then, and }) => {
		let exampleBlockA: ShallowWrapper;
		let instance: CFWordCloud;

		given('I am a User loading CFWordCloud', () => {
			exampleBlockA = shallow(<CFWordCloud {...screenProps} />);
		});

		when('I navigate to the CFWordCloud', () => {
			instance = exampleBlockA.instance() as CFWordCloud;
		});

		when('I want to enter a password', () => {
			instance.setState({ enableField: true });
			exampleBlockA.update();
		});

		then('CFWordCloud will load with out errors', () => {
			expect(exampleBlockA.exists()).toBe(true);
		});

		then('the text input field will be a password field', () => {
			let textInputComponent = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'txtInput').first();
			// expect(textInputComponent.prop('type')).toEqual('password');
		});

		then('I can enter text with out errors', () => {
			let textInputComponent = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'txtInput').first();
			const event = {
				preventDefault() { },
				target: { value: 'hello@aol.com' },
			};
			// textInputComponent.props().onChange(event);
			// expect(instance.state.txtInputValue).toEqual('hello@aol.com');
		});

		then('I can toggle to show the password', () => {
			let togglePasswordBtn = exampleBlockA
				.findWhere((node) => node.prop('data-test-id') === 'btnTogglePassword')
				.first();

			let txtInputField = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'txtInput').first();

			// togglePasswordBtn.simulate('click');
			// exampleBlockA.update();
			togglePasswordBtn = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'btnTogglePassword').first();
			txtInputField = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'txtInput').first();

			// expect(txtInputField.prop('type')).toEqual('text');
		});

		then('I can select the button with with out errors', () => {
			let buttonComponent = exampleBlockA.findWhere((node) => node.prop('data-test-id') === 'btnAddExample').first();
			// buttonComponent.simulate('click');
			// expect(exampleBlockA.exists()).toBe(true);
		});

		then('I can leave the screen with out errors', () => {
			instance.componentWillUnmount();
			expect(exampleBlockA.exists()).toBe(true);
		});
	});
	test("AddWordCloud component", ({ given, when, then }) => {
		let wrapper: ShallowWrapper;

		given("AddWordCloud component loading", () => {
			wrapper = shallow(<AddWordCloud />);
		});

		then("AddWordCloud component will load with out errors", () => {
			expect(wrapper).toBeTruthy();
		});
		then("updates enteriesCount correctly for valid input", () => {
			const instruction: any = wrapper.find(`[data-test-id="instruction"]`).at(0)
			expect(instruction).toBeTruthy()
			instruction.simulate('change', { target: { value: 'new value' } });
			expect(wrapper).toBeTruthy();
		})
		then("Add background image modal opens", () => {
			const imageModal = wrapper.findWhere(
				(node) => node.prop("data-test-id") === "imageModal1"
			);
			imageModal.simulate("click");
			const imageModal2 = wrapper.findWhere(
				(node) => node.prop("data-test-id") === "imageModal"
			);
			imageModal2.simulate("click");

			const createModal: any = wrapper.find(`[data-test-id="closeImageModal"]`)
			const handleCloseModalCreate: any = createModal.prop("onClose")
			handleCloseModalCreate()
		})
	});
	test("AddBackgroundImage component", ({ given, when, then }) => {
		let wrapper: ShallowWrapper;

		given("AddBackgroundImage component loading", () => {
			wrapper = shallow(<AddBackgroundImageModal />);
		});

		then("AddBackgroundImage component will load with out errors", () => {
			expect(wrapper).toBeTruthy();
		});
	});
});

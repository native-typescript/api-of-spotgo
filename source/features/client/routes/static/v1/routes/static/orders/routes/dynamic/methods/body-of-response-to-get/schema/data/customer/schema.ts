import {contactPerson_} from "./contact-person/module.ts";
import {type} from "arktype";
export const schema = type({
	city: type(`string`).narrow(function checkIfNotEmpty(value) {
		return value.length > 0;
	}),
	contactPerson: contactPerson_.schema,
	country: type(`string`).narrow(function checkIfNotEmpty(value) {
		return value.length > 0;
	}),
	name: type(`string`).narrow(function checkIfNotEmpty(value) {
		return value.length > 0;
	}),
	postalCode: type(`string`).narrow(function checkIfNotEmpty(value) {
		return value.length > 0;
	}),
	street: type(`string`).narrow(function checkIfNotEmpty(value) {
		return value.length > 0;
	}),
	vatCode: type(`string`).narrow(function checkIfNotEmpty(value) {
		return value.length > 0;
	}),
}).onUndeclaredKey(`reject`);

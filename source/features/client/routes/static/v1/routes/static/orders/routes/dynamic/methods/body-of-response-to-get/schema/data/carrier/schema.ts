import {contactPerson_} from "./contact-person/module.ts";
import {type} from "arktype";
export const schema = type({
	city: type(`string`)
		.narrow(function checkIfNotEmpty(value) {
			return value.length > 0;
		})
		.optional(),
	contactPerson: type([
		type({}).onUndeclaredKey(`reject`),
		`|`,
		contactPerson_.schema,
	]),
	country: type(`string`)
		.narrow(function checkIfNotEmpty(value) {
			return value.length > 0;
		})
		.optional(),
	drivers: type([
		type({
			name: type(`string`).narrow(function checkIfNotEmpty(value) {
				return value.length > 0;
			}),
		}).onUndeclaredKey(`reject`),
	]).optional(),
	name: type(`string`)
		.narrow(function checkIfNotEmpty(value) {
			return value.length > 0;
		})
		.optional(),
	postalCode: type(`string`)
		.narrow(function checkIfNotEmpty(value) {
			return value.length > 0;
		})
		.optional(),
	street: type(`string`)
		.narrow(function checkIfNotEmpty(value) {
			return value.length > 0;
		})
		.optional(),
	vatCode: type(`string`)
		.narrow(function checkIfNotEmpty(value) {
			return value.length > 0;
		})
		.optional(),
})
	.onUndeclaredKey(`reject`)
	.pipe(function normalize(carrier) {
		return {
			city: carrier.city ?? null,
			contactPerson: carrier.contactPerson,
			country: carrier.country ?? null,
			drivers: carrier.drivers ?? null,
			name: carrier.name ?? null,
			postalCode: carrier.postalCode ?? null,
			street: carrier.street ?? null,
			vatCode: carrier.vatCode ?? null,
		};
	});

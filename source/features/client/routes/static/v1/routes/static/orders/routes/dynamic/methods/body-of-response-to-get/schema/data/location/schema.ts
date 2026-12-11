import {coordinates_} from "../coordinates/module.ts";
import {date_} from "../date/module.ts";
import {itemOfCargo_} from "./item-of-cargo/module.ts";
import {type} from "arktype";
export const schema = type({
	cargo: type([itemOfCargo_.schema, `...`, [itemOfCargo_.schema, `[]`]]),
	city: type(`string`).narrow(function checkIfNotEmpty(value) {
		return value.length > 0;
	}),
	coordinates: type([
		coordinates_.schema,
		`|`,
		type({})
			.onUndeclaredKey(`reject`)
			.pipe(function makeNull(): null {
				return null;
			}),
	]),
	countryCode: type(`string`).narrow(function checkIfNotEmpty(value) {
		return value.length > 0;
	}),
	endDate: date_.schema.optional(),
	fixTime: type(`true`).optional(),
	group: type(`1`).optional(),
	name: type(`string`).narrow(function checkIfNotEmpty(value) {
		return value.length > 0;
	}),
	normalizedCity: type(`string`).narrow(function checkIfNotEmpty(value) {
		return value.length > 0;
	}),
	normalizedName: type(`string`).narrow(function checkIfNotEmpty(value) {
		return value.length > 0;
	}),
	normalizedStreet: type(`string`).narrow(function checkIfNotEmpty(value) {
		return value.length > 0;
	}),
	postalCode: type(`string`).narrow(function checkIfNotEmpty(value) {
		return value.length > 0;
	}),
	refrenceNumbers: type([
		type(`string`).narrow(function checkIfNotEmpty(value) {
			return value.length > 0;
		}),
	]).optional(),
	sequence: type(`number.integer > 0`),
	startDate: date_.schema,
	street: type(`string`).narrow(function checkIfNotEmpty(value) {
		return value.length > 0;
	}),
	totalQuantity: type(`number.integer > 0`).optional(),
	totalWeight: type(`number > 0`).optional(),
	type: type([`'Loading'`, `|`, `'Unloading'`]),
})
	.onUndeclaredKey(`reject`)
	.pipe(function normalize(location) {
		return {
			cargo: location.cargo,
			city: location.city,
			coordinates: location.coordinates,
			countryCode: location.countryCode,
			endDate: location.endDate ?? null,
			fixTime: location.fixTime ?? null,
			group: location.group ?? null,
			name: location.name,
			normalizedCity: location.normalizedCity,
			normalizedName: location.normalizedName,
			normalizedStreet: location.normalizedStreet,
			postalCode: location.postalCode,
			refrenceNumbers: location.refrenceNumbers ?? null,
			sequence: location.sequence,
			startDate: location.startDate,
			street: location.street,
			totalQuantity: location.totalQuantity ?? null,
			totalWeight: location.totalWeight ?? null,
			type: location.type,
		};
	});

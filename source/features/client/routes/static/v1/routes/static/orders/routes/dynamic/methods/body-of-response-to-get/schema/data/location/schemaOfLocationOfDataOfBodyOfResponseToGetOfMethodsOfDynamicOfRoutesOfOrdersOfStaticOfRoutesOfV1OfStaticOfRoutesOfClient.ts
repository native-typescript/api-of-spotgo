import {schemaOfCoordinatesOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient} from "../coordinates/index.ts";
import {schemaOfDateOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient} from "../date/index.ts";
import {schemaOfItemOfCargoOfLocationOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient} from "./item-of-cargo/index.ts";
import {type} from "arktype";
export const schemaOfLocationOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient =
	type({
		cargo: type([
			schemaOfItemOfCargoOfLocationOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient,
			`...`,
			[
				schemaOfItemOfCargoOfLocationOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient,
				`[]`,
			],
		]),
		city: type(`string`).narrow((value) => {return value.length > 0;}),
		coordinates: type([
			schemaOfCoordinatesOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient,
			`|`,
			type({})
				.onUndeclaredKey(`reject`)
				.pipe(function makeNull(): null {
					return null;
				}),
		]),
		countryCode: type(`string`).narrow((value) => {return value.length > 0;}),
		endDate:
			schemaOfDateOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient.optional(),
		fixTime: type(`true`).optional(),
		group: type(`1`).optional(),
		name: type(`string`).narrow((value) => {return value.length > 0;}),
		normalizedCity: type(`string`).narrow((value) => {return value.length > 0;}),
		normalizedName: type(`string`).narrow((value) => {return value.length > 0;}),
		normalizedStreet: type(`string`).narrow((value) => {return value.length > 0;}),
		postalCode: type(`string`).narrow((value) => {return value.length > 0;}),
		refrenceNumbers: type([
			type(`string`).narrow((value) => {return value.length > 0;}),
		]).optional(),
		sequence: type(`number.integer > 0`),
		startDate:
			schemaOfDateOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient,
		street: type(`string`).narrow((value) => {return value.length > 0;}),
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

import {type} from "arktype";
export const schemaOfContactPersonOfCustomerOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient =
	type({
		email: `string.email`,
		name: type(`string`)
			.narrow((value) => {return value.length > 0;})
			.optional(),
		phone: type(`string`)
			.narrow((value) => {return value.length > 0;})
			.optional(),
	})
		.onUndeclaredKey(`reject`)
		.pipe(function normalize(contactPerson) {
			return {
				email: contactPerson.email,
				name: contactPerson.name ?? null,
				phone: contactPerson.phone ?? null,
			};
		});

import {schemaOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient} from "./data/index.ts";
import {type} from "arktype";
export const schemaOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient =
	type({
		data: schemaOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient,
		message: type(
			`'Order validation failed. Reason: Loading and Unloading locations match based on country code and postal code.'|'Order validation failed. Reason: Order date must be in the current year.'`,
		),
		orderSubType: `'Regular'`,
		sequenceId: `0`,
		status: `'Partial'`,
	})
		.onUndeclaredKey(`reject`)
		.or(
			type({
				data: schemaOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient,
				orderSubType: `'Regular'`,
				sequenceId: `0`,
				status: `'Succeeded'`,
			}).onUndeclaredKey(`reject`),
		)
		.or(
			type({
				errorCode: `'input_not_freight'`,
				message: type(`string`).narrow((value) => {return value.length > 0;}),
				sequenceId: `number >= 0`,
				status: `'Failed'`,
			}).onUndeclaredKey(`reject`),
		);

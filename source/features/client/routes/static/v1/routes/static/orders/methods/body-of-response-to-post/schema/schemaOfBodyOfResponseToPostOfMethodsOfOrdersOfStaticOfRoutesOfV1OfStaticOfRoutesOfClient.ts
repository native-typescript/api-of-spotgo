import {type} from "arktype";
export const schemaOfBodyOfResponseToPostOfMethodsOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient =
	type({
		orderId: type(`string`).narrow((value) => {return value.length > 0;}),
	}).onUndeclaredKey(`reject`);

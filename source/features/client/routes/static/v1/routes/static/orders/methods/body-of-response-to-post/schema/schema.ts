import {type} from "arktype";
export const schema = type({
	orderId: type(`string`).narrow(function checkIfNotEmpty(value) {
		return value.length > 0;
	}),
}).onUndeclaredKey(`reject`);

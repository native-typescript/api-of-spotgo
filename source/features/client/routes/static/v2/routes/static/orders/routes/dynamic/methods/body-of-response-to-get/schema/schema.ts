import {type} from "arktype";
export const schema = type([
	type({
		data: type({}).onUndeclaredKey(`reject`),
		errorCode: type(`string`).or(`null`),
		message: type(`string`),
		status: type(`string`),
	}).onUndeclaredKey(`reject`),
	`[]`,
]);

import {type} from "arktype";
export const schema = type({
	items: type([
		type({
			createdAt: type(`string`),
			documentId: type(`string`).or(`null`),
			event: type(`string`).or(`null`),
			status: type(`'Ready'|'Completed'`),
			transactionId: type(`string`),
		}).onUndeclaredKey(`reject`),
		`[]`,
	]).or(`null`),
	nextToken: type(`string`).or(`null`),
}).onUndeclaredKey(`reject`);

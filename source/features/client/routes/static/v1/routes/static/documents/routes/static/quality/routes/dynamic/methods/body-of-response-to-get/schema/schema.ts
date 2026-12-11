import {type} from "arktype";
export const schema = type({
	data: type({
		documentSummary: type({
			blurScore: type(`number`),
			cropScore: type(`number`),
			passed: type(`boolean`),
			totalScore: type(`number`),
		}).onUndeclaredKey(`reject`),
		pages: type([
			type({
				blurScore: type(`number`),
				cropScore: type(`number`),
				error: type(`string`).or(`null`),
				pageNumber: type(`number.integer`),
				passed: type(`boolean`),
				totalScore: type(`number`),
			}).onUndeclaredKey(`reject`),
			`[]`,
		]).or(`null`),
		totalPages: type(`number.integer`),
	}).onUndeclaredKey(`reject`),
	errorCode: type(`string`).or(`null`),
	message: type(`string`).or(`null`),
	metadata: type({}).onUndeclaredKey(`reject`).or(`null`),
}).onUndeclaredKey(`reject`);

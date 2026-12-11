import {type} from "arktype";
export const schema = type({
	continuationToken: type(`string`).or(`null`),
	freights: type([
		type({
			archivedAt: type(`string`).or(`null`),
			createdAt: type(`string`).or(`null`),
			createdBy: type({
				email: type(`string`).or(`null`),
				name: type(`string`).or(`null`),
				userId: type(`string`).or(`null`),
			}).onUndeclaredKey(`reject`),
			externalNumber: type(`string`).or(`null`),
			freightId: type(`string`),
		}).onUndeclaredKey(`reject`),
		`[]`,
	]).or(`null`),
}).onUndeclaredKey(`reject`);

import {type} from "arktype";
export const schema = type({
	comment: type(`string`).or(`null`),
	documentId: type(`string`),
	documentType: type(`string`).or(`null`),
	name: type(`string`).or(`null`),
	status: type(`'Processing'|'Failed'|'InReview'|'Accepted'|'Rejected'`),
}).onUndeclaredKey(`reject`);

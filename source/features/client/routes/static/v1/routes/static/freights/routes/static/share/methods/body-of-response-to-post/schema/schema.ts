import {type} from "arktype";
export const schema = type({
	url: type(`string`).or(`null`),
	validUntil: type(`string`),
}).onUndeclaredKey(`reject`);

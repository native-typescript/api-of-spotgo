import {type} from "arktype";
export const schema = type({
	documentId: type(`string`).or(`null`),
}).onUndeclaredKey(`reject`);

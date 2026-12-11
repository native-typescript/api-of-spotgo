import {type} from "arktype";
export const schema = type({
	collectionId: type(`string`).or(`null`),
}).onUndeclaredKey(`reject`);

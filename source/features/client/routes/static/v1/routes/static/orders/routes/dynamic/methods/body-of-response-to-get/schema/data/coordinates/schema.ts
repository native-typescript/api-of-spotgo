import {type} from "arktype";
export const schema = type({
	latitude: `number`,
	longitude: `number`,
}).onUndeclaredKey(`reject`);

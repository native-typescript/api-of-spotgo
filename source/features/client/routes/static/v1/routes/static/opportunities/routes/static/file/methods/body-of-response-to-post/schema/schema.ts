import {type} from "arktype";
export const schema = type({id: type(`string`).or(`null`)}).onUndeclaredKey(
	`reject`,
);

import {type} from "arktype";
export const schema = type({subscriptionId: type(`string`)}).onUndeclaredKey(
	`reject`,
);

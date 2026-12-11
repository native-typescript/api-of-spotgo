import {type} from "arktype";
export const schema = type(`string`).narrow(function checkIfNotEmpty(value) {
	return value.length > 0;
});

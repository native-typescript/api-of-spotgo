import {type} from "arktype";
const schema = type(`string`)
	.narrow(function checkIfNotEmpty(value) {
		return value.length > 0;
	})
	.pipe(function parseDate(date) {
		const parsedDate: Date = new Date(date);
		return parsedDate;
	}, type(`Date`));
export {schema};

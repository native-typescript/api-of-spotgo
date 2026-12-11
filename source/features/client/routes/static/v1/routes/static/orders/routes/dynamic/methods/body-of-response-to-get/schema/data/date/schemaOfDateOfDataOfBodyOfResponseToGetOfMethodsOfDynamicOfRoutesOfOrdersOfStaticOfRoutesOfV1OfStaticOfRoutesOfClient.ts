import {type} from "arktype";
const schemaOfDateOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient =
	type(`string`)
		.narrow((value) => {return value.length > 0;})
		.pipe(function parseDate(date) {
			const parsedDate: Date = new Date(date);
			return parsedDate;
		}, type(`Date`));
export {schemaOfDateOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient};

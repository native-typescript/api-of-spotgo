import {type} from "arktype";
export const schemaOfCapabilityOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient =
	type([
		type(`'PalletsExchange'`).pipe(function makeObject() {
			return `palletsExchange` as const;
		}),
		`|`,
		type(`'SecureParking'`).pipe(function makeObject() {
			return `secureParking` as const;
		}),
	]);

import {type} from "arktype";
export const schema = type([
	type(`'PalletsExchange'`).pipe(function makeObject() {
		return `palletsExchange` as const;
	}),
	`|`,
	type(`'SecureParking'`).pipe(function makeObject() {
		return `secureParking` as const;
	}),
]);

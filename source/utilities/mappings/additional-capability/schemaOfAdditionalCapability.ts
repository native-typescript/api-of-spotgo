import {type} from "arktype";
export const schemaOfAdditionalCapability = type(`'adr'`)
	.pipe(function map() {
		return `ADR`;
	})
	.or(
		type(`'doubleDeck'`).pipe(function map() {
			return `Double Floor Trailer`;
		}),
	)
	.or(
		type(`'codeXL'`).pipe(function map() {
			return `XL Certificate`;
		}),
	)
	.or(
		type(`'twoDrivers'`).pipe(function map() {
			return `Two Drivers required`;
		}),
	)
	.or(
		type(`'lift'`).pipe(function map() {
			return `Tail Lift`;
		}),
	)
	.or(
		type(`'forklift'`).pipe(function map() {
			return `Forklift`;
		}),
	)
	.or(
		type(`'gps'`).pipe(function map() {
			return `GPS tracking required`;
		}),
	)
	.or(
		type(`'multiTemp'`).pipe(function map() {
			return `Multi temperature freight`;
		}),
	);

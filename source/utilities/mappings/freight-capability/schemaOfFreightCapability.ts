import {type} from "arktype";
export const schemaOfFreightCapability = type(`1`)
	.pipe(function map() {
		return `ADR`;
	})
	.or(
		type(`2`).pipe(function map() {
			return `Double Deck`;
		}),
	)
	.or(
		type(`3`).pipe(function map() {
			return `CodeXL`;
		}),
	)
	.or(
		type(`4`).pipe(function map() {
			return `Lift (TailLift)`;
		}),
	)
	.or(
		type(`5`).pipe(function map() {
			return `ForkLift`;
		}),
	)
	.or(
		type(`6`).pipe(function map() {
			return `Two Drivers`;
		}),
	)
	.or(
		type(`7`).pipe(function map() {
			return `GPS`;
		}),
	)
	.or(
		type(`8`).pipe(function map() {
			return `Multi temperature refrigerator`;
		}),
	)
	.or(
		type(`10`).pipe(function map() {
			return `Crane mounted on the truck HDS`;
		}),
	)
	.or(
		type(`11`).pipe(function map() {
			return `Round Trip`;
		}),
	)
	.or(
		type(`12`).pipe(function map() {
			return `Pallet Lifter (Pallet Jack)`;
		}),
	)
	.or(
		type(`13`).pipe(function map() {
			return `Waste Certificate (A plate)`;
		}),
	)
	.or(
		type(`14`).pipe(function map() {
			return `Ramp Height`;
		}),
	);

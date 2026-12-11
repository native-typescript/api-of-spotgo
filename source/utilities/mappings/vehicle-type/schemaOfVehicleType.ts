import {type} from "arktype";
export const schemaOfVehicleType = type(`1`)
	.pipe(function map() {
		return `SemiTrailer`;
	})
	.or(
		type(`2`).pipe(function map() {
			return `12t Solo`;
		}),
	)
	.or(
		type(`3`).pipe(function map() {
			return `7.5 Solo`;
		}),
	)
	.or(
		type(`4`).pipe(function map() {
			return `Van/Bus`;
		}),
	)
	.or(
		type(`5`).pipe(function map() {
			return `Double Trailer`;
		}),
	);

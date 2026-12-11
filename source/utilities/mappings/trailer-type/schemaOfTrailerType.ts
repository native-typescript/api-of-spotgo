import {type} from "arktype";
export const schemaOfTrailerType = type(`'1'`)
	.pipe(function map() {
		return `Tent`;
	})
	.or(
		type(`'2'`).pipe(function map() {
			return `Refrigerator`;
		}),
	)
	.or(
		type(`'3'`).pipe(function map() {
			return `Tautliner (Curtainsider)`;
		}),
	)
	.or(
		type(`'4'`).pipe(function map() {
			return `Box`;
		}),
	)
	.or(
		type(`'5'`).pipe(function map() {
			return `Isotherm`;
		}),
	)
	.or(
		type(`'6'`).pipe(function map() {
			return `Mega`;
		}),
	)
	.or(
		type(`'7'`).pipe(function map() {
			return `Jumbo`;
		}),
	)
	.or(
		type(`'8'`).pipe(function map() {
			return `Van`;
		}),
	)
	.or(
		type(`'10'`).pipe(function map() {
			return `Any`;
		}),
	)
	.or(
		type(`'11'`).pipe(function map() {
			return `Platform`;
		}),
	)
	.or(
		type(`'12'`).pipe(function map() {
			return `Road Train 120 m3`;
		}),
	)
	.or(
		type(`'13'`).pipe(function map() {
			return `Tanker`;
		}),
	)
	.or(
		type(`'14'`).pipe(function map() {
			return `Walking Floor`;
		}),
	)
	.or(
		type(`'15'`).pipe(function map() {
			return `CoilMulde`;
		}),
	)
	.or(
		type(`'16'`).pipe(function map() {
			return `Dump Truck (Tipper)`;
		}),
	)
	.or(
		type(`'17'`).pipe(function map() {
			return `Car Transporter`;
		}),
	)
	.or(
		type(`'18'`).pipe(function map() {
			return `Joloda`;
		}),
	)
	.or(
		type(`'19'`).pipe(function map() {
			return `Low Loader`;
		}),
	)
	.or(
		type(`'50'`).pipe(function map() {
			return `Standard`;
		}),
	)
	.or(
		type(`'51'`).pipe(function map() {
			return `Paperliner`;
		}),
	)
	.or(
		type(`'52'`).pipe(function map() {
			return `Shotgun WithMultiLog`;
		}),
	);

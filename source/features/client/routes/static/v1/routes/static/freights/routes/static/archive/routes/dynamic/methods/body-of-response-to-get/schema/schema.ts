import {type} from "arktype";
export const schema = type({
	archivedAt: type(`string`).or(`null`),
	comments: type(`string`).or(`null`),
	createdAt: type(`string`).or(`null`),
	createdBy: type({
		email: type(`string`).or(`null`),
		name: type(`string`).or(`null`),
		userId: type(`string`).or(`null`),
	}).onUndeclaredKey(`reject`),
	externalNumber: type(`string`).or(`null`),
	freightId: type(`string`),
	locations: type([
		type({
			address: type({
				city: type(`string`).or(`null`),
				coordinates: type({
					latitude: type(`number`),
					longitude: type(`number`),
				}).onUndeclaredKey(`reject`),
				countryCode: type(`string`).or(`null`),
				postalCode: type(`string`).or(`null`),
			}).onUndeclaredKey(`reject`),
			period: type({
				endDate: type(`string`).or(`null`),
				startDate: type(`string`).or(`null`),
			}).onUndeclaredKey(`reject`),
			sequence: type(`number.integer`),
			type: type(
				`'Loading'|'Unloading'|'Pickup'|'Delivery'|'Customs'|'DropOff'|'Other'`,
			),
		}).onUndeclaredKey(`reject`),
		`[]`,
	]).or(`null`),
	payment: type({
		currency: type(`string`).or(`null`),
		from: type(`number`).or(`null`),
		term: type(`number.integer`).or(`null`),
	}).onUndeclaredKey(`reject`),
	requirements: type({
		capabilities: type([type(`number.integer`), `[]`]).or(`null`),
		capacity: type(`number`),
		cargo: type({
			loadUnitCountFrom: type(`number.integer`).or(`null`),
			loadUnitCountTo: type(`number.integer`).or(`null`),
		}).onUndeclaredKey(`reject`),
		ftl: type(`boolean`),
		ldm: type(`number`).or(`null`),
		loadingSide: type(`'Back'|'Top'|'Side'|'All'`),
		pallets: type(`number.integer`).or(`null`),
		palletsExchange: type(`boolean`),
		temperature: type({
			max: type(`number`),
			min: type(`number`),
			regime: type(`'Off'|'Continuous'|'Auto'`),
		}).onUndeclaredKey(`reject`),
		trailerTypes: type([type(`number.integer`), `[]`]).or(`null`),
		vehicleTypes: type([type(`number.integer`), `[]`]).or(`null`),
	}).onUndeclaredKey(`reject`),
	sources: type([type(`number.integer`), `[]`]).or(`null`),
	totalDistance: type(`number.integer`).or(`null`),
}).onUndeclaredKey(`reject`);

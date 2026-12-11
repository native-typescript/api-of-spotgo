import {type} from "arktype";
export const schema = type([
	type({
		comments: type(`string`).or(`null`),
		createdAt: type(`string`),
		id: type(`string`),
		loading: type({
			address: type([
				type({
					city: type(`string`).or(`null`),
					countryCode: type(`string`).or(`null`),
					postalCode: type(`string`).or(`null`),
				}).onUndeclaredKey(`reject`),
				`[]`,
			]).or(`null`),
			period: type({
				endDate: type(`string`).or(`null`),
				startDate: type(`string`),
			}).onUndeclaredKey(`reject`),
		}).onUndeclaredKey(`reject`),
		owner: type(`string`).or(`null`),
		range: type(`number.integer`).or(`null`),
		requirements: type({
			capabilities: type([type(`number.integer`), `[]`]).or(`null`),
			capacity: type(`number`),
			interestedInLtl: type(`boolean`),
			ldm: type(`number`),
			pallets: type(`number.integer`).or(`null`),
			trailerType: type(`number.integer`),
			vehicleType: type(`number.integer`),
		}).onUndeclaredKey(`reject`),
		sources: type([type(`number.integer`), `[]`]).or(`null`),
		unloading: type({
			address: type([
				type({
					city: type(`string`).or(`null`),
					countryCode: type(`string`).or(`null`),
					postalCode: type(`string`).or(`null`),
				}).onUndeclaredKey(`reject`),
				`[]`,
			]).or(`null`),
		}).onUndeclaredKey(`reject`),
	}).onUndeclaredKey(`reject`),
	`[]`,
]);

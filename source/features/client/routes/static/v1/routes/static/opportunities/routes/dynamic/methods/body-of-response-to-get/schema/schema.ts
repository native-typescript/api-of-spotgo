import {type} from "arktype";
export const schema = type({
	data: type([
		type({
			cargoType: type(`string`).or(`null`),
			comments: type(`string`).or(`null`),
			customerName: type(`string`).or(`null`),
			externalNumber: type(`string`).or(`null`),
			internalNotes: type(`string`).or(`null`),
			kilometers: type(`number`).or(`null`),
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
						endTime: type(`string`).or(`null`),
						startDate: type(`string`).or(`null`),
						startTime: type(`string`).or(`null`),
					}).onUndeclaredKey(`reject`),
					sequence: type(`number.integer`),
					type: type(`string`).or(`null`),
				}).onUndeclaredKey(`reject`),
				`[]`,
			]).or(`null`),
			payment: type({
				currency: type(`string`).or(`null`),
				from: type(`number`).or(`null`),
			}).onUndeclaredKey(`reject`),
			requirements: type({
				additionalCapabilities: type([type(`string`), `[]`]).or(`null`),
				capacity: type(`number`).or(`null`),
				cargos: type([
					type({
						height: type(`number`).or(`null`),
						ldm: type(`number`).or(`null`),
						length: type(`number`).or(`null`),
						package: type(`string`).or(`null`),
						palletExchange: type(`boolean`).or(`null`),
						pallets: type(`number`).or(`null`),
						units: type(`string`).or(`null`),
						weight: type(`number`).or(`null`),
						width: type(`number`).or(`null`),
					}).onUndeclaredKey(`reject`),
					`[]`,
				]).or(`null`),
				ftl: type(`boolean`).or(`null`),
				kilometers: type(`string`).or(`null`),
				ldm: type(`number`).or(`null`),
				loadingSide: type(`string`).or(`null`),
				pallets: type(`number`).or(`null`),
				palletsExchange: type(`boolean`).or(`null`),
				temperature: type({
					max: type(`number`).or(`null`),
					min: type(`number`).or(`null`),
				}).onUndeclaredKey(`reject`),
				trailerTypes: type([type(`number.integer`), `[]`]).or(`null`),
				vehicleTypes: type([type(`number.integer`), `[]`]).or(`null`),
			}).onUndeclaredKey(`reject`),
			transitInfo: type({
				distanceInKm: type(`number.integer`).or(`null`),
				timeInMinutes: type(`number`).or(`null`),
			}).onUndeclaredKey(`reject`),
		}).onUndeclaredKey(`reject`),
		`[]`,
	]).or(`null`),
	errorCode: type(`string`).or(`null`),
	message: type(`string`).or(`null`),
	status: type(`'Succeeded'|'Failed'`),
}).onUndeclaredKey(`reject`);

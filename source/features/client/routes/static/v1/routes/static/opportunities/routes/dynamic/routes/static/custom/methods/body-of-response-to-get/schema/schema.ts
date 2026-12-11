import {type} from "arktype";
export const schema = type({
	data: type([
		type({
			freightDescription: type({
				additionalInformationIds: type([type(`number.integer`), `[]`]).or(
					`null`,
				),
				freightLengthInMeters: type(`number`).or(`null`),
				freightWeightInTons: type(`number`).or(`null`),
				loadingEquipmentExchange: type(`boolean`).or(`null`),
				typeOfGoods: type(`string`).or(`null`),
			}).onUndeclaredKey(`reject`),
			internalRemark: type(`string`).or(`null`),
			loadingPlaces: type([
				type({
					address: type({
						city: type(`string`).or(`null`),
						coordinate: type({
							latitude: type(`number`),
							longitude: type(`number`),
						}).onUndeclaredKey(`reject`),
						countryId: type(`number.integer`).or(`null`),
						zipCode: type(`string`).or(`null`),
					}).onUndeclaredKey(`reject`),
					earliestLoadingDate: type(`string`).or(`null`),
					earliestLoadingTime: type(`string`).or(`null`),
					latestLoadingDate: type(`string`).or(`null`),
					latestLoadingTime: type(`string`).or(`null`),
					loadingType: type(`string`).or(`null`),
				}).onUndeclaredKey(`reject`),
				`[]`,
			]).or(`null`),
			publicRemark: type(`string`).or(`null`),
			vehicleRequirements: type({
				certificateIds: type([type(`number.integer`), `[]`]).or(`null`),
				trackable: type(`boolean`).or(`null`),
				vehicleBodyIds: type([type(`number.integer`), `[]`]).or(`null`),
				vehicleCharacteristicsIds: type([type(`number.integer`), `[]`]).or(
					`null`,
				),
				vehicleTypeIds: type([type(`number.integer`), `[]`]).or(`null`),
			}).onUndeclaredKey(`reject`),
		}).onUndeclaredKey(`reject`),
		`[]`,
	]).or(`null`),
	message: type(`string`).or(`null`),
	status: type(`'Succeeded'|'Failed'`),
}).onUndeclaredKey(`reject`);

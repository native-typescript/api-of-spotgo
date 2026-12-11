import {type} from "arktype";
export const schema = type({
	data: type([
		type({
			amountBreakdowns: type([
				type({
					amount: type(`number`),
					description: type(`string`).or(`null`),
				}).onUndeclaredKey(`reject`),
				`[]`,
			]).or(`null`),
			brandModel: type(`string`).or(`null`),
			currency: type(`string`).or(`null`),
			documentNumber: type(`string`).or(`null`),
			insuranceCompany: type({
				companyCode: type(`string`).or(`null`),
				name: type(`string`).or(`null`),
				vatNumber: type(`string`).or(`null`),
			}).onUndeclaredKey(`reject`),
			insuranceNumber: type(`string`).or(`null`),
			insuranceType: type(`string`).or(`null`),
			policyholderName: type(`string`).or(`null`),
			requestType: type(`string`).or(`null`),
			totalAmount: type(`number`).or(`null`),
			trailerLicensePlate: type(`string`).or(`null`),
			truckLicensePlate: type(`string`).or(`null`),
			unusedAmount: type(`number`).or(`null`),
			validFrom: type(`string`).or(`null`),
			validTo: type(`string`).or(`null`),
			vin: type(`string`).or(`null`),
		}).onUndeclaredKey(`reject`),
		`[]`,
	]).or(`null`),
	errorCode: type(`string`).or(`null`),
	message: type(`string`).or(`null`),
	status: type(`'Succeeded'|'Failed'`),
}).onUndeclaredKey(`reject`);

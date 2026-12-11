import {type} from "arktype";
export const schema = type({
	data: type([
		type({
			cardNumber: type(`string`).or(`null`),
			currency: type(`string`).or(`null`),
			items: type([
				type({
					name: type(`string`).or(`null`),
					quantity: type(`number`).or(`null`),
					totalPrice: type(`number`).or(`null`),
					unitPrice: type(`number`).or(`null`),
					vatRate: type(`number`).or(`null`),
				}).onUndeclaredKey(`reject`),
				`[]`,
			]).or(`null`),
			licensePlates: type([type(`string`), `[]`]).or(`null`),
			merchant: type({
				city: type(`string`).or(`null`),
				country: type(`string`).or(`null`),
				email: type(`string`).or(`null`),
				name: type(`string`).or(`null`),
				postalCode: type(`string`).or(`null`),
				street: type(`string`).or(`null`),
				vatCode: type(`string`).or(`null`),
			}).onUndeclaredKey(`reject`),
			netAmount: type(`number`).or(`null`),
			paymentMethod: type(`string`).or(`null`),
			receiptNumber: type(`string`).or(`null`),
			serialNumber: type(`string`).or(`null`),
			totalAmount: type(`number`).or(`null`),
			transactionNumber: type(`string`).or(`null`),
			transactionTime: type(`string`).or(`null`),
			typeOfCosts: type(`string`).or(`null`),
			vatAmount: type(`number`).or(`null`),
			vatPercentage: type(`number`).or(`null`),
		}).onUndeclaredKey(`reject`),
		`[]`,
	]).or(`null`),
	errorCode: type(`string`).or(`null`),
	message: type(`string`).or(`null`),
	metadata: type({}).onUndeclaredKey(`reject`).or(`null`),
	status: type(`'Succeeded'|'Failed'`),
}).onUndeclaredKey(`reject`);

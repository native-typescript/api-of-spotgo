import {type} from "arktype";
export const schemaOfPaymentsOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient =
	type({
		additionalCharges: `number >= 0`,
		basePrice: `number > 0`,
		currency: type(`string`).narrow((value) => {return value.length > 0;}),
		isVatInPln: type(`true`).optional(),
		paymentDays: type(`number.integer > 0`).optional(),
		price: `number > 0`,
		priceBreakdown: type([
			type({amount: `number > 0`, type: `'BaseCharge'`}).onUndeclaredKey(
				`reject`,
			),
		]),
		totalNetAmount: `number > 0`,
	})
		.onUndeclaredKey(`reject`)
		.pipe(function normalize(payments) {
			return {
				additionalCharges: payments.additionalCharges,
				basePrice: payments.basePrice,
				currency: payments.currency,
				isVatInPln: payments.isVatInPln ?? null,
				paymentDays: payments.paymentDays ?? null,
				price: payments.price,
				priceBreakdown: payments.priceBreakdown,
				totalNetAmount: payments.totalNetAmount,
			};
		});

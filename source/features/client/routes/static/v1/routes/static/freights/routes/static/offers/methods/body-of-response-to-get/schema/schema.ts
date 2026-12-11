import {type} from "arktype";
export const schema = type({
	continuationToken: type(`string`).or(`null`),
	offers: type([
		type({
			carrierPrice: type(`number`),
			comments: type(`string`).or(`null`),
			companyName: type(`string`).or(`null`),
			contact: type(`string`).or(`null`),
			createdAt: type(`string`).or(`null`),
			currency: type(`string`).or(`null`),
			customerPrice: type(`number`).or(`null`),
			freightId: type(`string`),
			offerId: type(`string`),
			offerOwner: type({
				email: type(`string`).or(`null`),
				name: type(`string`).or(`null`),
				userId: type(`string`).or(`null`),
			}).onUndeclaredKey(`reject`),
			status: type(
				`'Active'|'Cancelled'|'Accepted'|'ApprovalPending'|'Declined'`,
			),
		}).onUndeclaredKey(`reject`),
		`[]`,
	]).or(`null`),
}).onUndeclaredKey(`reject`);

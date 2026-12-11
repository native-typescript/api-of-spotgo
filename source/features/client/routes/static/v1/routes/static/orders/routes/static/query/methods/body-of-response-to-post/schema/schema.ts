import {type} from "arktype";
export const schema = type({
	continuationToken: type(`string`).or(`null`),
	orders: type([
		type({
			carrier: type({
				email: type(`string`).or(`null`),
				name: type(`string`).or(`null`),
				vatCode: type(`string`).or(`null`),
			}).onUndeclaredKey(`reject`),
			documents: type([
				type({
					comment: type(`string`).or(`null`),
					documentId: type(`string`),
					documentType: type(`string`).or(`null`),
					name: type(`string`).or(`null`),
					status: type(
						`'Processing'|'Failed'|'InReview'|'Accepted'|'Rejected'`,
					),
				}).onUndeclaredKey(`reject`),
				`[]`,
			]).or(`null`),
			orderId: type(`string`),
			orderNumber: type(`string`).or(`null`),
			orderStatus: type(
				`'Created'|'InProgress'|'Confirmed'|'Declined'|'WaitingForDocuments'|'Completed'|'InReview'|'Accepted'|'Rejected'`,
			),
		}).onUndeclaredKey(`reject`),
		`[]`,
	]).or(`null`),
}).onUndeclaredKey(`reject`);

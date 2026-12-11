import {type} from "arktype";
export const schema = type({
	subscriptions: type([
		type({
			authType: type(`'None'|'Basic'|'ApiKey'|'OAuth2'|'Lambda'|'Sqs'`),
			callbackUrl: type(`string`).or(`null`),
			eventType: type(
				`'All'|'Order'|'Opportunity'|'Invoice'|'Receipt'|'Cmr'|'Fine'|'Insurance'|'DriversLicenseCertificate'|'FreightOffers'|'ApiAutomations'|'DocumentCollections'|'CarrierDocuments'|'Freight'`,
			),
			notificationsEmails: type([type(`string`), `[]`]).or(`null`),
			subscriptionId: type(`string`),
		}).onUndeclaredKey(`reject`),
		`[]`,
	]).or(`null`),
}).onUndeclaredKey(`reject`);

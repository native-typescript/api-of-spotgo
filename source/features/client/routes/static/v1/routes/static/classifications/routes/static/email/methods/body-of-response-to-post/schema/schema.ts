import {type} from "arktype";
export const schema = type({
	category: type(
		`'Freight'|'NotFreight'|'FreightProposal'|'FreightOffer'|'TruckAvailability'|'Other'|'FreightBooking'|'OperationUpdate'|'FinancesAndDocuments'|'Notifications'`,
	),
}).onUndeclaredKey(`reject`);

export type Body = {
	readonly carrier: null | string;
	readonly continuationToken: null | string;
	readonly loading: {readonly from: string; readonly to: null | string};
	readonly orderNumber: null | string;
	readonly status:
		| `Accepted`
		| `Completed`
		| `Confirmed`
		| `Created`
		| `Declined`
		| `InProgress`
		| `InReview`
		| `Rejected`
		| `WaitingForDocuments`;
	readonly unloading: {readonly from: string; readonly to: null | string};
};

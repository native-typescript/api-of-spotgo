export type Body = {
	readonly feedback:
		| null
		| readonly {
				readonly comment: null | string;
				readonly feedbackType: `Negative` | `Positive`;
				readonly sequenceId: null | number;
		  }[];
	readonly transactionId: null | string;
	readonly transactionType:
		`Cmr` | `Fine` | `Freight` | `Invoice` | `Order` | `Receipt`;
};

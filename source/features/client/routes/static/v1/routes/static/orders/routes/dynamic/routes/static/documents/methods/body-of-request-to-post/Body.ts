export type Body = {
	readonly documents: readonly {
		readonly documentType:
			`cmr` | `deliveryNote` | `packingList` | `proofOfDelivery`;
		readonly file: Uint8Array<ArrayBuffer>;
		readonly fileName: string;
	}[];
};

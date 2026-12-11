export type Body = {
	readonly carrier: {
		readonly email: null | string;
		readonly name: null | string;
		readonly vatCode: null | string;
	};
	readonly details: null | {
		readonly licensePlates: null | readonly string[];
		readonly weight: null | number;
	};
	readonly internalComments: null | string;
	readonly locations: readonly {
		readonly city: null | string;
		readonly countryCode: string;
		readonly endDate: string;
		readonly name: null | string;
		readonly position: {readonly latitude: number; readonly longitude: number};
		readonly postalCode: string;
		readonly sequence: number;
		readonly startDate: string;
		readonly street: string;
		readonly type: `Loading` | `Unloading`;
	}[];
	readonly orderNumber: string;
	readonly requiredDocumentTypes: readonly (
		| `cmr`
		| `deliveryNote`
		| `downtimeSheet`
		| `exportDeclaration`
		| `importDeclaration`
		| `invoice`
		| `lieferschein`
		| `order`
		| `other`
		| `packingList`
		| `palletExchangeAct`
		| `proofOfDelivery`
		| `thermograma`
		| `transitDeclaration`
		| `unknown`
	)[];
};

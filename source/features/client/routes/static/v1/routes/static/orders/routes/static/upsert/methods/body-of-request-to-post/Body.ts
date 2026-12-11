export type Body = {
	readonly carrier: {
		readonly email: string;
		readonly name: string;
		readonly vatCode: string;
	};
	readonly details: {
		readonly licensePlates: readonly string[];
		readonly weight: null | number;
	};
	readonly internalComments: string;
	readonly locations: readonly {
		readonly city: string;
		readonly countryCode: string;
		readonly endDate: string;
		readonly name: string;
		readonly position: {readonly latitude: number; readonly longitude: number};
		readonly postalCode: string;
		readonly sequence: number;
		readonly startDate: string;
		readonly street: string;
		readonly type: string;
	}[];
	readonly manager: {readonly email: string; readonly name: string};
	readonly orderNumber: string;
	readonly pricing: {readonly currency: string; readonly totalAmount: number};
};

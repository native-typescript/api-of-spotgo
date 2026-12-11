export type Body = {
	readonly comments: null | string;
	readonly loading: null | {
		readonly address:
			| null
			| readonly {
					readonly city: null | string;
					readonly countryCode: null | string;
					readonly postalCode: null | string;
			  }[];
		readonly period: {
			readonly endDate: null | string;
			readonly startDate: string;
		};
	};
	readonly owner: null | string;
	readonly range: null | number;
	readonly requirements: null | {
		readonly capabilities: null | readonly number[];
		readonly capacity: number;
		readonly interestedInLtl: boolean;
		readonly ldm: number;
		readonly pallets: null | number;
		readonly trailerType: number;
		readonly vehicleType: number;
	};
	readonly sources: null | readonly number[];
	readonly unloading: null | {
		readonly address:
			| null
			| readonly {
					readonly city: null | string;
					readonly countryCode: null | string;
					readonly postalCode: null | string;
			  }[];
	};
};

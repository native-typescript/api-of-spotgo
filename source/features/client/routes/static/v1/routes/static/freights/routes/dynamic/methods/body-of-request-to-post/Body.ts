export type Body = {
	readonly comments: null | string;
	readonly customer: null | {
		readonly currency: null | string;
		readonly name: null | string;
		readonly price: null | number;
	};
	readonly externalNumber: null | string;
	readonly freightType: `Purchased` | `Spot` | `Test`;
	readonly internalComments: null | string;
	readonly locations:
		| null
		| readonly {
				readonly address: {
					readonly city: null | string;
					readonly coordinates: {
						readonly latitude: number;
						readonly longitude: number;
					};
					readonly countryCode: null | string;
					readonly postalCode: null | string;
				};
				readonly period: {readonly endDate: string; readonly startDate: string};
				readonly sequence: number;
				readonly type:
					| `Customs`
					| `Delivery`
					| `DropOff`
					| `Loading`
					| `Other`
					| `Pickup`
					| `Unloading`;
		  }[];
	readonly payment: null | {
		readonly currency: null | string;
		readonly from: null | number;
		readonly term: null | number;
	};
	readonly requirements: null | {
		readonly capabilities: null | readonly number[];
		readonly capacity: number;
		readonly cargo: null | {
			readonly loadUnitCountFrom: null | number;
			readonly loadUnitCountTo: null | number;
		};
		readonly ftl: boolean;
		readonly ldm: null | number;
		readonly loadingSide: `All` | `Back` | `Side` | `Top`;
		readonly pallets: null | number;
		readonly palletsExchange: boolean;
		readonly temperature: null | {
			readonly max: null | number;
			readonly min: null | number;
			readonly regime: `Auto` | `Continuous` | `Off`;
		};
		readonly trailerTypes: null | readonly number[];
		readonly vehicleTypes: null | readonly number[];
	};
	readonly sources: null | readonly number[];
	readonly totalDistance: null | number;
	readonly useAlternativeLocations: boolean;
};

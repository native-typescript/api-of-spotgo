export type Body = {
	readonly callbackAuth: null | {
		readonly apiKey: null | {
			readonly headerName: null | string;
			readonly headerValue: null | string;
		};
		readonly basic: null | {
			readonly password: null | string;
			readonly username: null | string;
		};
		readonly lambda: null | {
			readonly access_key: null | string;
			readonly access_secret: null | string;
			readonly region: null | string;
		};
		readonly oauth2: null | {
			readonly properties: null | {readonly [key: string]: null | string};
			readonly tokenUrl: null | string;
		};
		readonly sqs: null | {
			readonly access_key: null | string;
			readonly access_secret: null | string;
			readonly region: null | string;
		};
		readonly type: `ApiKey` | `Basic` | `Lambda` | `None` | `OAuth2` | `Sqs`;
	};
	readonly callbackUrl: null | string;
	readonly eventType:
		| `All`
		| `ApiAutomations`
		| `CarrierDocuments`
		| `Cmr`
		| `DocumentCollections`
		| `DriversLicenseCertificate`
		| `Fine`
		| `Freight`
		| `FreightOffers`
		| `Insurance`
		| `Invoice`
		| `Opportunity`
		| `Order`
		| `Receipt`;
	readonly notificationsEmails: null | readonly string[];
};

import {handlingUnexpectedStatusCode_} from "../../../../../../../../../../../../../../handling-unexpected-status-code/module.ts";
import type {response_} from "../../../../../../../../../../../../../../response/module.ts";
import {bodyOfResponseToGet_} from "./body-of-response-to-get/module.ts";
export class Methods {
	public constructor(
		baseUrl: string,
		parameters: readonly [freightId: string, offerId: string],
	) {
		this.baseUrl = baseUrl;
		this.parameters = parameters;
	}
	private readonly baseUrl: string;
	public async get(
		apiKey: string,
	): Promise<response_.ResponseOfClient<bodyOfResponseToGet_.Body, 200>> {
		const response: Response = await fetch(
			`${this.baseUrl}/v1/freights/${this.parameters[0]}/offers/${this.parameters[1]}`,
			{headers: {"X-Api-Key": apiKey}, method: `GET`},
		);
		switch (response.status) {
			case 200: {
				const bodyOfResponse: unknown = await response.json();
				const bodyOfResponseOfClient: bodyOfResponseToGet_.Body =
					bodyOfResponseToGet_.schema.assert(bodyOfResponse);
				const responseOfClient: response_.ResponseOfClient<
					bodyOfResponseToGet_.Body,
					200
				> = {body: bodyOfResponseOfClient, status: response.status};
				return responseOfClient;
			}
			default: {
				handlingUnexpectedStatusCode_.handleUnexpectedStatusCode(response);
			}
		}
	}
	private readonly parameters: readonly [freightId: string, offerId: string];
}

import {handlingUnexpectedStatusCode_} from "../../../../../../../../../../../../handling-unexpected-status-code/module.ts";
import type {response_} from "../../../../../../../../../../../../response/module.ts";
import type {bodyOfRequestToPost_} from "./body-of-request-to-post/module.ts";
import {bodyOfResponseToGet_} from "./body-of-response-to-get/module.ts";
export class Methods {
	public constructor(
		baseUrl: string,
		parameters: readonly [subscriptionId: string],
	) {
		this.baseUrl = baseUrl;
		this.parameters = parameters;
	}
	private readonly baseUrl: string;
	private readonly parameters: readonly [subscriptionId: string];
	public async put(
		apiKey: string,
		body: bodyOfRequestToPost_.Body,
	): Promise<response_.ResponseOfClient<bodyOfResponseToGet_.Body, 200>> {
		const bodyOfRequest = body;
		const serializedBodyOfRequest = JSON.stringify(bodyOfRequest, null, `	`);
		const response: Response = await fetch(
			`${this.baseUrl}/v1/webhooks/${this.parameters[0]}/notify`,
			{
				body: serializedBodyOfRequest,
				headers: {"Content-Type": `application/json`, "X-Api-Key": apiKey},
				method: `PUT`,
			},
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
}

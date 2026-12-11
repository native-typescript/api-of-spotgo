import {handlingUnexpectedStatusCode_} from "../../../../../../../../../../../../../../../../../handling-unexpected-status-code/module.ts";
import type {response_} from "../../../../../../../../../../../../../../../../../response/module.ts";
import type {bodyOfRequestToPost_} from "./body-of-request-to-post/module.ts";
import {bodyOfResponseToPost_} from "./body-of-response-to-post/module.ts";
export class Methods {
	public constructor(
		baseUrl: string,
		parameters: readonly [orderId: string, documentId: string],
	) {
		this.baseUrl = baseUrl;
		this.parameters = parameters;
	}
	private readonly baseUrl: string;
	private readonly parameters: readonly [orderId: string, documentId: string];
	public async post(
		apiKey: string,
		body: bodyOfRequestToPost_.Body,
	): Promise<response_.ResponseOfClient<bodyOfResponseToPost_.Body, 200>> {
		const bodyOfRequest = body;
		const serializedBodyOfRequest = JSON.stringify(bodyOfRequest, null, `	`);
		const response: Response = await fetch(
			`${this.baseUrl}/v1/orders/${this.parameters[0]}/documents/${this.parameters[1]}/status`,
			{
				body: serializedBodyOfRequest,
				headers: {"Content-Type": `application/json`, "X-Api-Key": apiKey},
				method: `POST`,
			},
		);
		switch (response.status) {
			case 200: {
				const bodyOfResponse: unknown = await response.json();
				const bodyOfResponseOfClient: bodyOfResponseToPost_.Body =
					bodyOfResponseToPost_.schema.assert(bodyOfResponse);
				const responseOfClient: response_.ResponseOfClient<
					bodyOfResponseToPost_.Body,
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

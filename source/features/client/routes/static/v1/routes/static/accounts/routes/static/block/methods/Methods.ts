import {handlingUnexpectedStatusCode_} from "../../../../../../../../../../handling-unexpected-status-code/module.ts";
import type {response_} from "../../../../../../../../../../response/module.ts";
import type {bodyOfRequestToPost_} from "./body-of-request-to-post/module.ts";
export class Methods {
	public constructor(baseUrl: string, parameters: readonly []) {
		this.baseUrl = baseUrl;
	}
	private readonly baseUrl: string;
	public async put(
		apiKey: string,
		body: bodyOfRequestToPost_.Body,
	): Promise<response_.ResponseOfClient<null, 204>> {
		const bodyOfRequest = body;
		const serializedBodyOfRequest = JSON.stringify(bodyOfRequest, null, `	`);
		const response: Response = await fetch(
			`${this.baseUrl}/v1/accounts/block`,
			{
				body: serializedBodyOfRequest,
				headers: {"Content-Type": `application/json`, "X-Api-Key": apiKey},
				method: `PUT`,
			},
		);
		switch (response.status) {
			case 204: {
				const responseOfClient: response_.ResponseOfClient<null, 204> = {
					body: null,
					status: response.status,
				};
				return responseOfClient;
			}
			default: {
				handlingUnexpectedStatusCode_.handleUnexpectedStatusCode(response);
			}
		}
	}
}

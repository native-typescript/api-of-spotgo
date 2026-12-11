import {handlingUnexpectedStatusCode_} from "../../../../../../../handling-unexpected-status-code/module.ts";
import type {response_} from "../../../../../../../response/module.ts";
import type {bodyOfRequestToPost_} from "./body-of-request-to-post/module.ts";
export class Methods {
	public constructor(baseUrl: string, parameters: readonly []) {
		this.baseUrl = baseUrl;
	}
	private readonly baseUrl: string;
	public async post(
		apiKey: string,
		body: bodyOfRequestToPost_.Body,
	): Promise<response_.ResponseOfClient<{[key: string]: never}, 200>> {
		const bodyOfRequest = body;
		const serializedBodyOfRequest = JSON.stringify(bodyOfRequest, null, `	`);
		const response: Response = await fetch(`${this.baseUrl}/v1/documents`, {
			body: serializedBodyOfRequest,
			headers: {"Content-Type": `application/json`, "X-Api-Key": apiKey},
			method: `POST`,
		});
		switch (response.status) {
			case 200: {
				const responseOfClient: response_.ResponseOfClient<
					{[key: string]: never},
					200
				> = {body: {}, status: response.status};
				return responseOfClient;
			}
			default: {
				handlingUnexpectedStatusCode_.handleUnexpectedStatusCode(response);
			}
		}
	}
}

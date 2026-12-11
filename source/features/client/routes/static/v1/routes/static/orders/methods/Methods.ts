import {handlingUnexpectedStatusCode_} from "../../../../../../../handling-unexpected-status-code/module.ts";
import type {response_} from "../../../../../../../response/module.ts";
import type {bodyOfRequestToPost_} from "./body-of-request-to-post/module.ts";
import {bodyOfResponseToPost_} from "./body-of-response-to-post/module.ts";
export class Methods {
	public constructor(baseUrl: string, parameters: readonly []) {
		this.baseUrl = baseUrl;
	}
	private readonly baseUrl: string;
	/**
	 * Start order processing
	 */
	public async post(
		apiKey: string,
		body: bodyOfRequestToPost_.Body,
	): Promise<
		| response_.ResponseOfClient<bodyOfResponseToPost_.Body, 200>
		| response_.ResponseOfClient<string, 401>
	> {
		const response: Response = await fetch(`${this.baseUrl}/v1/orders`, {
			body: JSON.stringify(
				{
					file: body.file.toBase64({alphabet: `base64`, omitPadding: false}),
					fileName: body.fileName,
					type: body.type,
				},
				null,
				`	`,
			),
			headers: {"Content-Type": `application/json`, "X-Api-Key": apiKey},
			method: `POST`,
		});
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
			case 401: {
				const bodyOfResponse: string = await response.text();
				const bodyOfResponseOfClient: string = bodyOfResponse;
				const responseOfClient: response_.ResponseOfClient<string, 401> = {
					body: bodyOfResponseOfClient,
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

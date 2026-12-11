import {handlingUnexpectedStatusCode_} from "../../../../../../../../../../handling-unexpected-status-code/module.ts";
import type {response_} from "../../../../../../../../../../response/module.ts";
import type {bodyOfRequestToPost_} from "./body-of-request-to-post/module.ts";
import {bodyOfResponseToPost_} from "./body-of-response-to-post/module.ts";
export class Methods {
	public constructor(baseUrl: string, parameters: readonly []) {
		this.baseUrl = baseUrl;
	}
	private readonly baseUrl: string;
	public async post(
		apiKey: string,
		body: bodyOfRequestToPost_.Body,
	): Promise<response_.ResponseOfClient<bodyOfResponseToPost_.Body, 200>> {
		const bodyOfRequest = new FormData();
		bodyOfRequest.set(`File`, new Blob([body.file]));
		bodyOfRequest.set(`FileName`, body.fileName);
		if (body.metadata !== null) {
			bodyOfRequest.set(`Metadata`, JSON.stringify(body.metadata));
		}
		if (body.additionalInfo !== null) {
			bodyOfRequest.set(`AdditionalInfo`, body.additionalInfo);
		}
		const response: Response = await fetch(
			`${this.baseUrl}/v1/document-collections/files`,
			{body: bodyOfRequest, headers: {"X-Api-Key": apiKey}, method: `POST`},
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

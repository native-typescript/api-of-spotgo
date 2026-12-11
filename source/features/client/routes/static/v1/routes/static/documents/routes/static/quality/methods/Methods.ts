import {handlingUnexpectedStatusCode_} from "../../../../../../../../../../handling-unexpected-status-code/module.ts";
import type {response_} from "../../../../../../../../../../response/module.ts";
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
		const bodyOfRequest = new FormData();
		bodyOfRequest.set(`File`, new Blob([body.file]));
		bodyOfRequest.set(`FileName`, body.fileName);
		if (body.metadata !== null) {
			bodyOfRequest.set(`Metadata`, JSON.stringify(body.metadata));
		}
		const response: Response = await fetch(
			`${this.baseUrl}/v1/documents/quality`,
			{body: bodyOfRequest, headers: {"X-Api-Key": apiKey}, method: `POST`},
		);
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

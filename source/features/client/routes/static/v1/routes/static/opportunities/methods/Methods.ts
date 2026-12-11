import {handlingUnexpectedStatusCode_} from "../../../../../../../handling-unexpected-status-code/module.ts";
import type {response_} from "../../../../../../../response/module.ts";
import type {bodyOfRequestToPost_} from "./body-of-request-to-post/module.ts";
export class Methods {
	public constructor(baseUrl: string, parameters: readonly []) {
		this.baseUrl = baseUrl;
	}
	private readonly baseUrl: string;
	/**
	Endpoint to provide text base input for freight conversion. */
	public async post(
		body: bodyOfRequestToPost_.Body,
	): Promise<response_.ResponseOfClient<string, 503>> {
		const bodyOfRequest = {
			file:
				body.file === null ?
					null
				:	body.file.toBase64({alphabet: `base64`, omitPadding: false}),
			fileName: body.fileName,
			fileType: body.fileType,
			metadata: body.metadata,
			type: body.type,
		} as const;
		const serializedBodyOfRequest = JSON.stringify(bodyOfRequest, null, `	`);
		const response: Response = await fetch(`${this.baseUrl}/v1/opportunities`, {
			body: serializedBodyOfRequest,
			headers: {"Content-Type": `application/json`},
			method: `POST`,
		});
		switch (response.status) {
			case 503: {
				const bodyOfResponse: string = await response.text();
				const bodyOfResponseOfClient: string = bodyOfResponse;
				const responseOfClient: response_.ResponseOfClient<string, 503> = {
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

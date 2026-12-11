import {handlingUnexpectedStatusCode_} from "../../../../../../../../../../../../../../../../../../../../../../handling-unexpected-status-code/module.ts";
import type {response_} from "../../../../../../../../../../../../../../../../../../../../../../response/module.ts";
export class Methods {
	public constructor(
		baseUrl: string,
		parameters: readonly [
			collectionId: string,
			documentId: string,
			itemId: string,
		],
	) {
		this.baseUrl = baseUrl;
		this.parameters = parameters;
	}
	private readonly baseUrl: string;
	public async get(
		apiKey: string,
	): Promise<response_.ResponseOfClient<Uint8Array<ArrayBuffer>, 200>> {
		const response: Response = await fetch(
			`${this.baseUrl}/v1/document-collections/${this.parameters[0]}/documents/${this.parameters[1]}/items/${this.parameters[2]}/file`,
			{headers: {"X-Api-Key": apiKey}, method: `GET`},
		);
		switch (response.status) {
			case 200: {
				const bodyOfResponse: ArrayBuffer = await response.arrayBuffer();
				const bodyOfResponseOfClient: Uint8Array<ArrayBuffer> = new Uint8Array(
					bodyOfResponse,
				);
				const responseOfClient: response_.ResponseOfClient<
					Uint8Array<ArrayBuffer>,
					200
				> = {body: bodyOfResponseOfClient, status: response.status};
				return responseOfClient;
			}
			default: {
				handlingUnexpectedStatusCode_.handleUnexpectedStatusCode(response);
			}
		}
	}
	private readonly parameters: readonly [
		collectionId: string,
		documentId: string,
		itemId: string,
	];
}

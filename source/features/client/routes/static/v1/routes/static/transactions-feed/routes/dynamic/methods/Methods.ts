import {handlingUnexpectedStatusCode_} from "../../../../../../../../../handling-unexpected-status-code/module.ts";
import type {response_} from "../../../../../../../../../response/module.ts";
export class Methods {
	public constructor(
		baseUrl: string,
		parameters: readonly [transactionId: string],
	) {
		this.baseUrl = baseUrl;
		this.parameters = parameters;
	}
	private readonly baseUrl: string;
	private readonly parameters: readonly [transactionId: string];
	public async put(
		apiKey: string,
	): Promise<response_.ResponseOfClient<null, 204>> {
		const response: Response = await fetch(
			`${this.baseUrl}/v1/transactions-feed/${this.parameters[0]}`,
			{headers: {"X-Api-Key": apiKey}, method: `PUT`},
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

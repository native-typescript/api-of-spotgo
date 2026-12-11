import {handlingUnexpectedStatusCode_} from "../../../../../../../../../handling-unexpected-status-code/module.ts";
import type {response_} from "../../../../../../../../../response/module.ts";
export class Methods {
	public constructor(
		baseUrl: string,
		parameters: readonly [subscriptionId: string],
	) {
		this.baseUrl = baseUrl;
		this.parameters = parameters;
	}
	private readonly baseUrl: string;
	public async delete(
		apiKey: string,
	): Promise<response_.ResponseOfClient<{[key: string]: never}, 200>> {
		const response: Response = await fetch(
			`${this.baseUrl}/v1/webhooks/${this.parameters[0]}`,
			{headers: {"X-Api-Key": apiKey}, method: `DELETE`},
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
	private readonly parameters: readonly [subscriptionId: string];
}

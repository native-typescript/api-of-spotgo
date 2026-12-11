import {handlingUnexpectedStatusCode_} from "../../../../../../../../../handling-unexpected-status-code/module.ts";
import type {response_} from "../../../../../../../../../response/module.ts";
export class Methods {
	public constructor(
		baseUrl: string,
		parameters: readonly [vehicleId: string],
	) {
		this.baseUrl = baseUrl;
		this.parameters = parameters;
	}
	private readonly baseUrl: string;
	public async delete(
		apiKey: string,
	): Promise<response_.ResponseOfClient<null, 204>> {
		const response: Response = await fetch(
			`${this.baseUrl}/v1/vehicles/${this.parameters[0]}`,
			{headers: {"X-Api-Key": apiKey}, method: `DELETE`},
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
	private readonly parameters: readonly [vehicleId: string];
}

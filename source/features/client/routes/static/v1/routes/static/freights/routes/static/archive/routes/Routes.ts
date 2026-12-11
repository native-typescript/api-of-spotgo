import {dynamic_} from "./dynamic/module.ts";
export class Routes {
	public constructor(baseUrl: string, parameters: readonly []) {
		this.baseUrl = baseUrl;
		this.parameters = parameters;
	}
	private readonly baseUrl: string;
	public dynamic(freightId: string): dynamic_.Dynamic {
		const dynamic: dynamic_.Dynamic = new dynamic_.Dynamic(this.baseUrl, [
			...this.parameters,
			freightId,
		]);
		return dynamic;
	}
	private readonly parameters: readonly [];
}

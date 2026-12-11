import {dynamic_} from "./dynamic/module.ts";
import {static_} from "./static/module.ts";
export class Routes {
	public constructor(baseUrl: string, parameters: readonly [orderId: string]) {
		this.baseUrl = baseUrl;
		this.parameters = parameters;
		this.static = new static_.Static(baseUrl, parameters);
	}
	private readonly baseUrl: string;
	public dynamic(documentId: string): dynamic_.Dynamic {
		const dynamic: dynamic_.Dynamic = new dynamic_.Dynamic(this.baseUrl, [
			...this.parameters,
			documentId,
		]);
		return dynamic;
	}
	private readonly parameters: readonly [orderId: string];
	public readonly static: static_.Static;
}

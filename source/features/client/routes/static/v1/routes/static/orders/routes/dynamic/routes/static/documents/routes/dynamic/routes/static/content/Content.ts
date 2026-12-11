import {methods_} from "./methods/module.ts";
import {routes_} from "./routes/module.ts";
export class Content {
	public constructor(
		baseUrl: string,
		parameters: readonly [orderId: string, documentId: string],
	) {
		this.methods = new methods_.Methods(baseUrl, parameters);
		this.routes = new routes_.Routes(baseUrl, parameters);
	}
	public readonly methods: methods_.Methods;
	public readonly routes: routes_.Routes;
}

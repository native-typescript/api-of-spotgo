import {methods_} from "./methods/module.ts";
import {routes_} from "./routes/module.ts";
export class Client {
	public constructor(baseUrl: string) {
		this.methods = new methods_.Methods(baseUrl, []);
		this.routes = new routes_.Routes(baseUrl, []);
	}
	public readonly methods: methods_.Methods;
	public readonly routes: routes_.Routes;
}

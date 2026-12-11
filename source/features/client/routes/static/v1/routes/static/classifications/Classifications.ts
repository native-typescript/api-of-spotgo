import {routes_} from "./routes/module.ts";
export class Classifications {
	public constructor(baseUrl: string, parameters: readonly []) {
		this.routes = new routes_.Routes(baseUrl, parameters);
	}
	public readonly routes: routes_.Routes;
}

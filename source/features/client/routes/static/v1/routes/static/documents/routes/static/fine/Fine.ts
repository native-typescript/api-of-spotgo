import {routes_} from "./routes/module.ts";
export class Fine {
	public constructor(baseUrl: string, parameters: readonly []) {
		this.routes = new routes_.Routes(baseUrl, parameters);
	}
	public readonly routes: routes_.Routes;
}

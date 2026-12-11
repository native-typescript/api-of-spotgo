import {routes_} from "./routes/module.ts";
export class Offers {
	public constructor(
		baseUrl: string,
		parameters: readonly [freightId: string],
	) {
		this.routes = new routes_.Routes(baseUrl, parameters);
	}
	public readonly routes: routes_.Routes;
}

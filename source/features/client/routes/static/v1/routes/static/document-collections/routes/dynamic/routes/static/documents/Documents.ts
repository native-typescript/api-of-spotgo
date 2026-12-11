import {routes_} from "./routes/module.ts";
export class Documents {
	public constructor(
		baseUrl: string,
		parameters: readonly [collectionId: string],
	) {
		this.routes = new routes_.Routes(baseUrl, parameters);
	}
	public readonly routes: routes_.Routes;
}

import {routes_} from "./routes/module.ts";
export class Items {
	public constructor(
		baseUrl: string,
		parameters: readonly [collectionId: string, documentId: string],
	) {
		this.routes = new routes_.Routes(baseUrl, parameters);
	}
	public readonly routes: routes_.Routes;
}

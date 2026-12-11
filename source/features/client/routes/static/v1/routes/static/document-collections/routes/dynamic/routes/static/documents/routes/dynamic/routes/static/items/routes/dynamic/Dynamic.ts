import {routes_} from "./routes/module.ts";
export class Dynamic {
	public constructor(
		baseUrl: string,
		parameters: readonly [
			collectionId: string,
			documentId: string,
			itemId: string,
		],
	) {
		this.routes = new routes_.Routes(baseUrl, parameters);
	}
	public readonly routes: routes_.Routes;
}

import {static_} from "./static/module.ts";
export class Routes {
	public constructor(
		baseUrl: string,
		parameters: readonly [
			collectionId: string,
			documentId: string,
			itemId: string,
		],
	) {
		this.static = new static_.Static(baseUrl, parameters);
	}
	public readonly static: static_.Static;
}

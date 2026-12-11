import {methods_} from "./methods/module.ts";
export class File {
	public constructor(
		baseUrl: string,
		parameters: readonly [
			collectionId: string,
			documentId: string,
			itemId: string,
		],
	) {
		this.methods = new methods_.Methods(baseUrl, parameters);
	}
	public readonly methods: methods_.Methods;
}

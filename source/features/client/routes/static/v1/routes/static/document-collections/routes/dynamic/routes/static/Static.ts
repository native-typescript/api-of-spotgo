import {documents_} from "./documents/module.ts";
export class Static {
	public constructor(
		baseUrl: string,
		parameters: readonly [collectionId: string],
	) {
		this.documents = new documents_.Documents(baseUrl, parameters);
	}
	public readonly documents: documents_.Documents;
}

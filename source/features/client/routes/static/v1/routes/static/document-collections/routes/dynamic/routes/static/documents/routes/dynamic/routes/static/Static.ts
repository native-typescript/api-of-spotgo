import {file_} from "./file/module.ts";
import {items_} from "./items/module.ts";
export class Static {
	public constructor(
		baseUrl: string,
		parameters: readonly [collectionId: string, documentId: string],
	) {
		this.file = new file_.File(baseUrl, parameters);
		this.items = new items_.Items(baseUrl, parameters);
	}
	public readonly file: file_.File;
	public readonly items: items_.Items;
}

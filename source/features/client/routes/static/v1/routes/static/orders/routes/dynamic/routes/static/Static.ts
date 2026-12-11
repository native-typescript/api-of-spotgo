import {documents_} from "./documents/module.ts";
import {file_} from "./file/module.ts";
export class Static {
	public constructor(baseUrl: string, parameters: readonly [orderId: string]) {
		this.file = new file_.File(baseUrl, parameters);
		this.documents = new documents_.Documents(baseUrl, parameters);
	}
	public readonly documents: documents_.Documents;
	public readonly file: file_.File;
}

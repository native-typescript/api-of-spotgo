import {file_} from "./file/module.ts";
export class Static {
	public constructor(
		baseUrl: string,
		parameters: readonly [documentId: string],
	) {
		this.file = new file_.File(baseUrl, parameters);
	}
	public readonly file: file_.File;
}

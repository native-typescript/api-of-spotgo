import {files_} from "./files/module.ts";
export class Static {
	public constructor(baseUrl: string, parameters: readonly []) {
		this.files = new files_.Files(baseUrl, parameters);
	}
	public readonly files: files_.Files;
}

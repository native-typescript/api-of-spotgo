import {file_} from "./file/module.ts";
import {image_} from "./image/module.ts";
export class Static {
	public constructor(baseUrl: string, parameters: readonly []) {
		this.file = new file_.File(baseUrl, parameters);
		this.image = new image_.Image(baseUrl, parameters);
	}
	public readonly file: file_.File;
	public readonly image: image_.Image;
}

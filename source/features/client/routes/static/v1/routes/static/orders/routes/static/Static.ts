import {file_} from "./file/module.ts";
import {query_} from "./query/module.ts";
import {upsert_} from "./upsert/module.ts";
export class Static {
	public constructor(baseUrl: string, parameters: readonly []) {
		this.file = new file_.File(baseUrl, parameters);
		this.upsert = new upsert_.Upsert(baseUrl, parameters);
		this.query = new query_.Query(baseUrl, parameters);
	}
	public readonly file: file_.File;
	public readonly query: query_.Query;
	public readonly upsert: upsert_.Upsert;
}

import {v1_} from "./v1/module.ts";
import {v2_} from "./v2/module.ts";
export class Static {
	public constructor(baseUrl: string, parameters: readonly []) {
		this.v1 = new v1_.V1(baseUrl, parameters);
		this.v2 = new v2_.V2(baseUrl, parameters);
	}
	public readonly v1: v1_.V1;
	public readonly v2: v2_.V2;
}

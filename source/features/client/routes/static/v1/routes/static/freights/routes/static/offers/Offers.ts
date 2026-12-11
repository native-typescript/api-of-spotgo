import {methods_} from "./methods/module.ts";
export class Offers {
	public constructor(baseUrl: string, parameters: readonly []) {
		this.methods = new methods_.Methods(baseUrl, parameters);
	}
	public readonly methods: methods_.Methods;
}

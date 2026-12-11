import {methods_} from "./methods/module.ts";
export class Dynamic {
	public constructor(
		baseUrl: string,
		parameters: readonly [freightId: string, offerId: string],
	) {
		this.methods = new methods_.Methods(baseUrl, parameters);
	}
	public readonly methods: methods_.Methods;
}

import {custom_} from "./custom/module.ts";
import {default_} from "./default/module.ts";
export class Static {
	public constructor(
		baseUrl: string,
		parameters: readonly [opportunityId: string],
	) {
		this.custom = new custom_.Custom(baseUrl, parameters);
		this.default = new default_.Default(baseUrl, parameters);
	}
	public readonly custom: custom_.Custom;
	public readonly default: default_.Default;
}

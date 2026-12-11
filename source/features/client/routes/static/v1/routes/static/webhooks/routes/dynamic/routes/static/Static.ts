import {notify_} from "./notify/module.ts";
import {reset_} from "./reset/module.ts";
export class Static {
	public constructor(
		baseUrl: string,
		parameters: readonly [subscriptionId: string],
	) {
		this.reset = new reset_.Reset(baseUrl, parameters);
		this.notify = new notify_.Notify(baseUrl, parameters);
	}
	public readonly notify: notify_.Notify;
	public readonly reset: reset_.Reset;
}

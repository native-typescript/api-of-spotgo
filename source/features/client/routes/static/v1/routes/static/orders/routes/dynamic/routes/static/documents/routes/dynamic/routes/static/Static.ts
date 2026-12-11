import {content_} from "./content/module.ts";
import {status_} from "./status/module.ts";
export class Static {
	public constructor(
		baseUrl: string,
		parameters: readonly [orderId: string, documentId: string],
	) {
		this.content = new content_.Content(baseUrl, parameters);
		this.status = new status_.Status(baseUrl, parameters);
	}
	public readonly content: content_.Content;
	public readonly status: status_.Status;
}

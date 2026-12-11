import {dynamic_} from "./dynamic/module.ts";
export class Routes {
	public constructor(
		baseUrl: string,
		parameters: readonly [collectionId: string, documentId: string],
	) {
		this.baseUrl = baseUrl;
		this.parameters = parameters;
	}
	private readonly baseUrl: string;
	public dynamic(itemId: string): dynamic_.Dynamic {
		const dynamic: dynamic_.Dynamic = new dynamic_.Dynamic(this.baseUrl, [
			...this.parameters,
			itemId,
		]);
		return dynamic;
	}
	private readonly parameters: readonly [
		collectionId: string,
		documentId: string,
	];
}

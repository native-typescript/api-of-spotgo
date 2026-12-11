import {offers_} from "./offers/module.ts";
export class Static {
	public constructor(
		baseUrl: string,
		parameters: readonly [freightId: string],
	) {
		this.offers = new offers_.Offers(baseUrl, parameters);
	}
	public readonly offers: offers_.Offers;
}

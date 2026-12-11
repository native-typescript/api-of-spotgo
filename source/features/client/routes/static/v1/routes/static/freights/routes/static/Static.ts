import {archive_} from "./archive/module.ts";
import {offers_} from "./offers/module.ts";
import {share_} from "./share/module.ts";
export class Static {
	public constructor(baseUrl: string, parameters: readonly []) {
		this.archive = new archive_.Archive(baseUrl, parameters);
		this.offers = new offers_.Offers(baseUrl, parameters);
		this.share = new share_.Share(baseUrl, parameters);
	}
	public readonly archive: archive_.Archive;
	public readonly offers: offers_.Offers;
	public readonly share: share_.Share;
}

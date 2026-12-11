import {cmr_} from "./cmr/module.ts";
import {fine_} from "./fine/module.ts";
import {insurance_} from "./insurance/module.ts";
import {invoice_} from "./invoice/module.ts";
import {quality_} from "./quality/module.ts";
import {receipt_} from "./receipt/module.ts";
export class Static {
	public constructor(baseUrl: string, parameters: readonly []) {
		this.invoice = new invoice_.Invoice(baseUrl, parameters);
		this.receipt = new receipt_.Receipt(baseUrl, parameters);
		this.cmr = new cmr_.Cmr(baseUrl, parameters);
		this.fine = new fine_.Fine(baseUrl, parameters);
		this.insurance = new insurance_.Insurance(baseUrl, parameters);
		this.quality = new quality_.Quality(baseUrl, parameters);
	}
	public readonly cmr: cmr_.Cmr;
	public readonly fine: fine_.Fine;
	public readonly insurance: insurance_.Insurance;
	public readonly invoice: invoice_.Invoice;
	public readonly quality: quality_.Quality;
	public readonly receipt: receipt_.Receipt;
}

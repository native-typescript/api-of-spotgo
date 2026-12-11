import {accounts_} from "./accounts/module.ts";
import {classifications_} from "./classifications/module.ts";
import {documentCollections_} from "./document-collections/module.ts";
import {documents_} from "./documents/module.ts";
import {driversDocuments_} from "./drivers-documents/module.ts";
import {feedback_} from "./feedback/module.ts";
import {freights_} from "./freights/module.ts";
import {opportunities_} from "./opportunities/module.ts";
import {orders_} from "./orders/module.ts";
import {transactionsFeed_} from "./transactions-feed/module.ts";
import {vehicles_} from "./vehicles/module.ts";
import {webhooks_} from "./webhooks/module.ts";
export class Static {
	public constructor(baseUrl: string, parameters: readonly []) {
		this.orders = new orders_.Orders(baseUrl, parameters);
		this.opportunities = new opportunities_.Opportunities(baseUrl, parameters);
		this.freights = new freights_.Freights(baseUrl, parameters);
		this.vehicles = new vehicles_.Vehicles(baseUrl, parameters);
		this.feedback = new feedback_.Feedback(baseUrl, parameters);
		this.webhooks = new webhooks_.Webhooks(baseUrl, parameters);
		this.classifications = new classifications_.Classifications(
			baseUrl,
			parameters,
		);
		this.documentCollections = new documentCollections_.DocumentCollections(
			baseUrl,
			parameters,
		);
		this.documents = new documents_.Documents(baseUrl, parameters);
		this.transactionsFeed = new transactionsFeed_.TransactionsFeed(
			baseUrl,
			parameters,
		);
		this.accounts = new accounts_.Accounts(baseUrl, parameters);
		this.driversDocuments = new driversDocuments_.DriversDocuments(
			baseUrl,
			parameters,
		);
	}
	public readonly accounts: accounts_.Accounts;
	public readonly classifications: classifications_.Classifications;
	public readonly documentCollections: documentCollections_.DocumentCollections;
	public readonly documents: documents_.Documents;
	public readonly driversDocuments: driversDocuments_.DriversDocuments;
	public readonly feedback: feedback_.Feedback;
	public readonly freights: freights_.Freights;
	public readonly opportunities: opportunities_.Opportunities;
	public readonly orders: orders_.Orders;
	public readonly transactionsFeed: transactionsFeed_.TransactionsFeed;
	public readonly vehicles: vehicles_.Vehicles;
	public readonly webhooks: webhooks_.Webhooks;
}

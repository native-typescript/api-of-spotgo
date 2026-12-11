import {orders_} from "./orders/module.ts";
export class Static {
	public constructor(baseUrl: string, parameters: readonly []) {
		this.orders = new orders_.Orders(baseUrl, parameters);
	}
	public readonly orders: orders_.Orders;
}

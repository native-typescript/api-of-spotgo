import {email_} from "./email/module.ts";
export class Static {
	public constructor(baseUrl: string, parameters: readonly []) {
		this.email = new email_.Email(baseUrl, parameters);
	}
	public readonly email: email_.Email;
}

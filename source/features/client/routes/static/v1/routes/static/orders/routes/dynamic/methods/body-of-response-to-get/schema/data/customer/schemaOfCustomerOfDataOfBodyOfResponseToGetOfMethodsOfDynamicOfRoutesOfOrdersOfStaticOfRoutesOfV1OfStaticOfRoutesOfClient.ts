import {schemaOfContactPersonOfCustomerOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient} from "./contact-person/index.ts";
import {type} from "arktype";
export const schemaOfCustomerOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient =
	type({
		city: type(`string`).narrow((value) => {return value.length > 0;}),
		contactPerson:
			schemaOfContactPersonOfCustomerOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient,
		country: type(`string`).narrow((value) => {return value.length > 0;}),
		name: type(`string`).narrow((value) => {return value.length > 0;}),
		postalCode: type(`string`).narrow((value) => {return value.length > 0;}),
		street: type(`string`).narrow((value) => {return value.length > 0;}),
		vatCode: type(`string`).narrow((value) => {return value.length > 0;}),
	}).onUndeclaredKey(`reject`);

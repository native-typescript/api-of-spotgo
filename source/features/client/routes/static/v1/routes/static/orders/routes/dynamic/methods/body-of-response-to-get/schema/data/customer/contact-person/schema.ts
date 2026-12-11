import {type} from "arktype";
export const schema = type({
	email: `string.email`,
	name: type(`string`)
		.narrow(function checkIfNotEmpty(value) {
			return value.length > 0;
		})
		.optional(),
	phone: type(`string`)
		.narrow(function checkIfNotEmpty(value) {
			return value.length > 0;
		})
		.optional(),
})
	.onUndeclaredKey(`reject`)
	.pipe(function normalize(contactPerson) {
		return {
			email: contactPerson.email,
			name: contactPerson.name ?? null,
			phone: contactPerson.phone ?? null,
		};
	});

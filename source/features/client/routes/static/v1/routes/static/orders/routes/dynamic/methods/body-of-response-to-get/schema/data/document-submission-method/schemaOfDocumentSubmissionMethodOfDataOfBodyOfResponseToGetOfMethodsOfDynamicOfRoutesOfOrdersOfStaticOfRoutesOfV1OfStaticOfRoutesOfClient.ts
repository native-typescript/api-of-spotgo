import {type} from "arktype";
export const schemaOfDocumentSubmissionMethodOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient =
	type(`'Email'`)
		.pipe(function makeObject() {
			return `email` as const;
		})
		.or(
			type(`'OriginalByPost'`).pipe(function makeObject() {
				return `originalByPost` as const;
			}),
		)
		.or(
			type(`'PortalUpload'`).pipe(function makeObject() {
				return `portalUpload` as const;
			}),
		);

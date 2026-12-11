import {schemaOfTrailerType} from "../../../../../../../../../../../../../../utilities/mappings/index.ts";
import {schemaOfCapabilityOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient} from "./capability/index.ts";
import {schemaOfCarrierOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient} from "./carrier/index.ts";
import {schemaOfCustomerOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient} from "./customer/index.ts";
import {schemaOfDateOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient} from "./date/index.ts";
import {schemaOfDocumentSubmissionMethodOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient} from "./document-submission-method/index.ts";
import {schemaOfLicensePlateOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient} from "./license-plate/index.ts";
import {schemaOfLinkOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient} from "./link/index.ts";
import {schemaOfLocationOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient} from "./location/index.ts";
import {schemaOfPaymentsOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient} from "./payments/index.ts";
import {schemaOfTrailerLicensePlateOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient} from "./trailer-license-plate/index.ts";
import {schemaOfVehicleLicensePlateOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient} from "./vehicle-license-plate/index.ts";
import {type} from "arktype";
export const schemaOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient =
	type({
		capabilities: type([
			schemaOfCapabilityOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient,
			`[]`,
		])
			.pipe(function parseCapabilities(capabilities) {
				const parsedCapabilities = capabilities.reduce<{
					palletsExchange: boolean;
					secureParking: boolean;
				}>(
					function accumulateCapability(
						accumulatedParsedCapabilities,
						capability,
					) {
						accumulatedParsedCapabilities[capability] = true;
						return accumulatedParsedCapabilities;
					},
					{palletsExchange: false, secureParking: false},
				);
				return parsedCapabilities;
			})
			.optional(),
		cargoValue: type({}).onUndeclaredKey(`reject`),
		carrier:
			schemaOfCarrierOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient,
		comments: type(`string`)
			.narrow((value) => {return value.length > 0;})
			.optional(),
		customer:
			schemaOfCustomerOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient,
		customerBranch: type({}).onUndeclaredKey(`reject`).optional(),
		distance: type(`string`)
			.narrow((value) => {return value.length > 0;})
			.optional(),
		documentSubmissionMethods: type([
			schemaOfDocumentSubmissionMethodOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient,
			`[]`,
		])
			.pipe(function parseMethods(methods) {
				const parsedMethods = methods.reduce<{
					email: boolean;
					originalByPost: boolean;
					portalUpload: boolean;
				}>(
					function accumulateMethod(accumulatedParsedMethods, method) {
						accumulatedParsedMethods[method] = true;
						return accumulatedParsedMethods;
					},
					{email: false, originalByPost: false, portalUpload: false},
				);
				return parsedMethods;
			})
			.optional(),
		invoiceEmail: type(`string.email`).optional(),
		licensePlates: type([
			schemaOfLicensePlateOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient,
			`...`,
			[
				schemaOfLicensePlateOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient,
				`[]`,
			],
		]).optional(),
		links: type([
			schemaOfLinkOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient,
			`...`,
			[
				schemaOfLinkOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient,
				`[]`,
			],
		]).optional(),
		locations: type([
			schemaOfLocationOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient,
			`...`,
			[
				schemaOfLocationOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient,
				`[]`,
			],
		]),
		orderDate:
			schemaOfDateOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient,
		orderNumber: type(`string`).narrow((value) => {return value.length > 0;}),
		payer: type({}).onUndeclaredKey(`reject`),
		payments:
			schemaOfPaymentsOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient,
		penalties: type(`string`)
			.narrow((value) => {return value.length > 0;})
			.optional(),
		trailersLicensePlates: type([
			schemaOfTrailerLicensePlateOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient,
			`[]`,
		]),
		trailerTypes: type([schemaOfTrailerType, `[]`]).optional(),
		vehiclesLicensePlates: type([
			schemaOfVehicleLicensePlateOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient,
			`[]`,
		]),
	})
		.onUndeclaredKey(`reject`)
		.pipe(function normalize(data) {
			return {
				capabilities: data.capabilities ?? null,
				cargoValue: data.cargoValue,
				carrier: data.carrier,
				comments: data.comments ?? null,
				customer: data.customer,
				customerBranch: data.customerBranch ?? null,
				distance: data.distance ?? null,
				documentSubmissionMethods: data.documentSubmissionMethods ?? null,
				invoiceEmail: data.invoiceEmail ?? null,
				licensePlates: data.licensePlates ?? null,
				links: data.links ?? null,
				locations: data.locations,
				orderDate: data.orderDate,
				orderNumber: data.orderNumber,
				payer: data.payer,
				payments: data.payments,
				penalties: data.penalties ?? null,
				trailersLicensePlates: data.trailersLicensePlates,
				trailerTypes: data.trailerTypes ?? null,
				vehiclesLicensePlates: data.vehiclesLicensePlates,
			};
		});

import {mappings_} from "../../../../../../../../../../../../../mappings/module.ts";
import {capability_} from "./capability/module.ts";
import {carrier_} from "./carrier/module.ts";
import {customer_} from "./customer/module.ts";
import {date_} from "./date/module.ts";
import {documentSubmissionMethod_} from "./document-submission-method/module.ts";
import {licensePlate_} from "./license-plate/module.ts";
import {link_} from "./link/module.ts";
import {location_} from "./location/module.ts";
import {payments_} from "./payments/module.ts";
import {trailerLicensePlate_} from "./trailer-license-plate/module.ts";
import {vehicleLicensePlate_} from "./vehicle-license-plate/module.ts";
import {type} from "arktype";
export const schema = type({
	capabilities: type([capability_.schema, `[]`])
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
	carrier: carrier_.schema,
	comments: type(`string`)
		.narrow(function checkIfNotEmpty(value) {
			return value.length > 0;
		})
		.optional(),
	customer: customer_.schema,
	customerBranch: type({}).onUndeclaredKey(`reject`).optional(),
	distance: type(`string`)
		.narrow(function checkIfNotEmpty(value) {
			return value.length > 0;
		})
		.optional(),
	documentSubmissionMethods: type([documentSubmissionMethod_.schema, `[]`])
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
		licensePlate_.schema,
		`...`,
		[licensePlate_.schema, `[]`],
	]).optional(),
	links: type([link_.schema, `...`, [link_.schema, `[]`]]).optional(),
	locations: type([location_.schema, `...`, [location_.schema, `[]`]]),
	orderDate: date_.schema,
	orderNumber: type(`string`).narrow(function checkIfNotEmpty(value) {
		return value.length > 0;
	}),
	payer: type({}).onUndeclaredKey(`reject`),
	payments: payments_.schema,
	penalties: type(`string`)
		.narrow(function checkIfNotEmpty(value) {
			return value.length > 0;
		})
		.optional(),
	trailersLicensePlates: type([trailerLicensePlate_.schema, `[]`]),
	trailerTypes: type([mappings_.trailerType_.schema, `[]`]).optional(),
	vehiclesLicensePlates: type([vehicleLicensePlate_.schema, `[]`]),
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

import {type} from "arktype";
export const schemaOfItemOfCargoOfLocationOfDataOfBodyOfResponseToGetOfMethodsOfDynamicOfRoutesOfOrdersOfStaticOfRoutesOfV1OfStaticOfRoutesOfClient =
	type({
		cargoType: type(`string`)
			.narrow((value) => {return value.length > 0;})
			.optional(),
		ftl: type(`true`).optional(),
		ldm: type(`number > 0`).optional(),
		pallets: type(`number.integer > 0`).optional(),
		palletsExchange: type([`false`, `|`, `true`]).optional(),
		quantity: type(`number.integer > 0`).optional(),
		stackable: type(`false`).optional(),
		volume: type(`number > 0`).optional(),
		weight: type(`number > 0`).optional(),
	})
		.onUndeclaredKey(`reject`)
		.pipe(function normalize(itemOfCargo) {
			return {
				cargoType: itemOfCargo.cargoType ?? null,
				ftl: itemOfCargo.ftl ?? null,
				ldm: itemOfCargo.ldm ?? null,
				pallets: itemOfCargo.pallets ?? null,
				palletsExchange: itemOfCargo.palletsExchange ?? null,
				quantity: itemOfCargo.quantity ?? null,
				stackable: itemOfCargo.stackable ?? null,
				volume: itemOfCargo.volume ?? null,
				weight: itemOfCargo.weight ?? null,
			};
		});

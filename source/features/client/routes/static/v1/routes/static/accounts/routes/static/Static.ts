import {block_} from "./block/module.ts";
export class Static {
	public constructor(baseUrl: string, parameters: readonly []) {
		this.block = new block_.Block(baseUrl, parameters);
	}
	public readonly block: block_.Block;
}

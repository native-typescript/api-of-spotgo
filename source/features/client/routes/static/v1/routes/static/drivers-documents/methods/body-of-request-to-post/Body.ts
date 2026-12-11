export type Body = {
	readonly file: Uint8Array<ArrayBuffer>;
	readonly fileName: string;
	readonly metadata: null | {readonly [key: string]: null | string};
};

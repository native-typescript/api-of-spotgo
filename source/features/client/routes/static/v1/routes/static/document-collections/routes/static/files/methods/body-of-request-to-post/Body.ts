export type Body = {
	readonly additionalInfo: null | string;
	readonly file: Uint8Array<ArrayBuffer>;
	readonly fileName: string;
	readonly metadata: null | {readonly [key: string]: null | string};
};

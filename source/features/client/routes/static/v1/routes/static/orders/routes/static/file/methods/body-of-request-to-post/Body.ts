export type Body = {
	readonly additionalInfo: null | string;
	readonly file: Uint8Array<ArrayBuffer>;
	readonly fileName: string;
	readonly type:
		`Image` | `MsWord` | `Pdf` | `Rtf` | `Text` | `Word` | `Xls` | `Xlsx`;
};

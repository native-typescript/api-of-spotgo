export type Body = {
	readonly reasoning: null | string;
	readonly rejectionReason:
		`BadQuality` | `DocumentDataIncorrect` | `IncorrectDocument` | `Other`;
	readonly status:
		`Accepted` | `Failed` | `InReview` | `Processing` | `Rejected`;
};

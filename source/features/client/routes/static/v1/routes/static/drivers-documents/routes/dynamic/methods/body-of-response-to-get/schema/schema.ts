import {type} from "arktype";
export const schema = type({
	data: type([
		type({
			companyName: type(`string`).or(`null`),
			country: type(`string`).or(`null`),
			dateOfIssue: type(`string`).or(`null`),
			documentNumber: type(`string`).or(`null`),
			driverLicenseNumber: type(`string`).or(`null`),
			issuingCountry: type(`string`).or(`null`),
			passportNumber: type(`string`).or(`null`),
			personalIdentificationNumber: type(`string`).or(`null`),
			socialInsuranceNumber: type(`string`).or(`null`),
			validFrom: type(`string`).or(`null`),
			validTo: type(`string`).or(`null`),
		}).onUndeclaredKey(`reject`),
		`[]`,
	]).or(`null`),
	documentType: type(
		`'DriverLicenseCertificate'|'ResidencePermit'|'EuropeHealthInsuranceCard'|'Other'|'HealthCheck'|'A1Form'|'DriverTachographCard'|'CodeCard95'|'CodeLt95'|'DriverConsent'|'ADRCertificate'|'Passport'|'DrivingLicense'`,
	),
	errorCode: type(`string`).or(`null`),
	message: type(`string`).or(`null`),
	metadata: type({}).onUndeclaredKey(`reject`).or(`null`),
	status: type(`'Succeeded'|'Failed'`),
}).onUndeclaredKey(`reject`);

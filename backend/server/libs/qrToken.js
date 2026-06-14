import 'dotenv/config'
import crypto from 'node:crypto'

let _qrPrivateKey = null

function getPrivateKey() {
	if (_qrPrivateKey) return _qrPrivateKey

	const raw = process.env.QR_TOKEN_PRIVATE_KEY
	if (!raw) {
		throw new Error('Missing QR_TOKEN_PRIVATE_KEY in environment.')
	}

	const pem = raw.replace(/\\n/g, '\n')

	try {
		_qrPrivateKey = crypto.createPrivateKey({ key: pem, format: 'pem' })
	} catch (err) {
		throw new Error(
			`Failed to load QR_TOKEN_PRIVATE_KEY: ${err.message}. ` +
				'Ensure the key is a valid PEM-encoded private key (PKCS#8 or PKCS#1) ' +
				'with literal \\n between lines in the .env file.',
			{ cause: err }
		)
	}

	return _qrPrivateKey
}

export function generateSignedQrToken(device) {
	const privateKey = getPrivateKey()

	const payload = {
		version: 1,
		serialNumber: device.serialNumber,
		pcbRevision: device.pcb?.revision ?? null,
		hwVersion: device.hwVersion,
		setupSecret: crypto.randomBytes(16).toString('base64url'),
		issuedAt: new Date().toISOString(),
	}

	const payloadEncoded = Buffer.from(
		JSON.stringify(payload),
		'utf8'
	).toString('base64url')

	const signatureEncoded = crypto
		.sign(null, Buffer.from(payloadEncoded, 'utf8'), privateKey)
		.toString('base64url')

	return {
		payload,
		qrToken: `${payloadEncoded}.${signatureEncoded}`,
	}
}

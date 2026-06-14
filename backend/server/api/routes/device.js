import express from 'express'
import {
	getDevices,
	getDevice,
	createDevice,
	updateDevice,
	deleteDevice,
	generateQrClaimCode,
	regenerateQrClaimCode,
} from '../controller/device.controller.js'
import validateToken from '../../middleware/jwtValidation.js'
import { body } from 'express-validator'

const router = express.Router()

router.post('/devices', validateToken, getDevices)
router.get('/device/:deviceId', validateToken, getDevice)
router.post(
	'/device',
	validateToken,
	body('name').notEmpty(),
	body('pcbId').notEmpty(),
	createDevice
)
router.put(
	'/device/:deviceId',
	validateToken,
	body('name').optional().notEmpty(),
	body('pcbId').optional().notEmpty(),
	updateDevice
)
router.delete('/device/:deviceId', validateToken, deleteDevice)

router.get('/device-claim/:deviceId', validateToken, generateQrClaimCode)
router.put('/device-claim/:deviceId', validateToken, regenerateQrClaimCode)

export default router

import sequelize from '../../util/database.js'
import {
	internalServerError,
	success,
	unauthorized,
	wrongValidation,
} from '../../util/responseHelper.js'
import { decodeSequelizeQuery } from '../../util/sequelizeTools.js'
import crypto from 'crypto'
import { validationResult } from 'express-validator'
import Users from '../model/user/user.model.js'
import { permissionCheck } from './admin.controller.js'
import Device from '../model/device/device.model.js'
import PCB from '../model/pcb/pcb.model.js'
import ProductionOrders from '../model/production/productionOrders.model.js'
import { generateSignedQrToken } from '../../libs/qrToken.js'

export async function getDevices(req, res) {
	try {
		const hasPermission = await permissionCheck(req, 'devices', 'READ')
		if (!hasPermission)
			return unauthorized(
				res,
				'You do not have permission to perform this action.'
			)

		const queryObject = decodeSequelizeQuery(req.body)
		const data = await Device.findAll({
			where: queryObject,
			include: [
				'pcb',
				{
					model: Users,
					as: 'createdBy',
					attributes: ['id', 'username'],
				},
				{
					model: Users,
					as: 'updatedBy',
					attributes: ['id', 'username'],
				},
			],
		})

		return success(res, 'Devices fetched successfully.', data)
	} catch (err) {
		return internalServerError(res, 'Error has occured.', err)
	}
}

export async function getDevice(req, res) {
	try {
		const hasPermission = await permissionCheck(req, 'devices', 'READ')
		if (!hasPermission)
			return unauthorized(
				res,
				'You do not have permission to perform this action.'
			)

		const { deviceId } = req.params
		const data = await Device.findByPk(deviceId, {
			include: [
				'pcb',
				{
					model: Users,
					as: 'createdBy',
					attributes: ['id', 'username'],
				},
				{
					model: Users,
					as: 'updatedBy',
					attributes: ['id', 'username'],
				},
			],
		})

		if (!data) {
			return wrongValidation(res, 'Device not found.')
		}

		return success(res, 'Device fetched successfully.', data)
	} catch (err) {
		return internalServerError(res, 'Error has occured.', err)
	}
}

export async function createDevice(req, res) {
	try {
		const hasPermission = await permissionCheck(req, 'devices', 'WRITE')
		if (!hasPermission)
			return unauthorized(
				res,
				'You do not have permission to perform this action.'
			)

		const errors = validationResult(req)
		if (!errors.isEmpty()) {
			return wrongValidation(res, 'Validation failed.', errors.array())
		}

		const {
			name,
			description,
			pcbId,
			productionOrderId,
			hardwareUid,
			hwVersion,
			factorySwVersion,
			status,
			manufacturedAt,
		} = req.body

		const user = req.user

		const pcb = await PCB.findByPk(pcbId)

		if (!pcb) {
			return wrongValidation(res, 'PCB not found.')
		}

		if (productionOrderId) {
			const productionOrder =
				await ProductionOrders.findByPk(productionOrderId)

			if (!productionOrder) {
				return wrongValidation(res, 'Production order not found.')
			}

			if (productionOrder.pcbId !== Number(pcbId)) {
				return wrongValidation(
					res,
					'Production order does not match selected PCB.'
				)
			}
		}

		const data = await sequelize.transaction(async (transaction) => {
			const device = await Device.create(
				{
					name,
					serialNumber: `TMP-${crypto.randomUUID()}`,
					description,
					hardwareUid,
					hwVersion,
					factorySwVersion,
					status,
					pcbId,
					productionOrderId,
					manufacturedAt,
					createdById: user.id,
					updatedById: user.id,
				},
				{ transaction }
			)

			const creationDate = new Date()
				.toISOString()
				.split('T')[0]
				.replace(/-/g, '')

			const nameHash = crypto
				.createHash('sha256')
				.update(pcb.name)
				.digest('hex')
				.substring(0, 6)
				.toUpperCase()

			const revHex = Buffer.from(String(pcb.revision))
				.toString('hex')
				.substring(0, 4)
				.toUpperCase()

			const seqNum = device.id.toString(16).padStart(6, '0').toUpperCase()

			device.serialNumber = `${nameHash}-${revHex}-${creationDate}-${seqNum}`

			await device.save({ transaction })

			return device
		})

		return success(res, 'Device created successfully.', data)
	} catch (err) {
		return internalServerError(res, 'Error has occured.', err)
	}
}

export async function updateDevice(req, res) {
	try {
		const hasPermission = await permissionCheck(req, 'devices', 'WRITE')
		if (!hasPermission)
			return unauthorized(
				res,
				'You do not have permission to perform this action.'
			)

		const errors = validationResult(req)
		if (!errors.isEmpty()) {
			return wrongValidation(res, 'Validation failed.', errors.array())
		}

		const { deviceId } = req.params
		const {
			name,
			description,
			pcbId,
			productionOrderId,
			hardwareUid,
			hwVersion,
			factorySwVersion,
			status,
			manufacturedAt,
		} = req.body

		const user = req.user

		const device = await Device.findByPk(deviceId)
		if (!device) {
			return wrongValidation(res, 'Device not found.')
		}

		await sequelize.transaction(async (transaction) => {
			await device.update(
				{
					name,
					description,
					pcbId,
					productionOrderId,
					hardwareUid,
					hwVersion,
					factorySwVersion,
					status,
					manufacturedAt,
					updatedById: user.id,
				},
				{ transaction }
			)
		})

		return success(res, 'Device updated successfully.', device)
	} catch (err) {
		return internalServerError(res, 'Error has occured.', err)
	}
}

export async function deleteDevice(req, res) {
	let t = await sequelize.transaction()
	try {
		const hasPermission = await permissionCheck(req, 'devices', 'DELETE')
		if (!hasPermission)
			return unauthorized(
				res,
				'You do not have permission to perform this action.'
			)

		const { deviceId } = req.params
		const device = await Device.findByPk(deviceId)

		if (!device) {
			return wrongValidation(res, 'Device not found.')
		}

		await device.destroy({ transaction: t })

		await t.commit()
		return success(res, 'Device deleted successfully.', device)
	} catch (err) {
		if (t) await t.rollback()
		return internalServerError(res, 'Error has occured.', err)
	}
}

export async function generateQrClaimCode(req, res) {
	try {
		const hasPermission = await permissionCheck(req, 'devices', 'WRITE')

		if (!hasPermission) {
			return unauthorized(
				res,
				'You do not have permission to perform this action.'
			)
		}

		const errors = validationResult(req)

		if (!errors.isEmpty()) {
			return wrongValidation(res, 'Validation failed.', errors.array())
		}

		const { deviceId } = req.params

		const data = await sequelize.transaction(async (transaction) => {
			const device = await Device.findByPk(deviceId, {
				include: [
					{
						model: PCB,
						as: 'pcb',
						attributes: ['revision'],
					},
				],
				transaction,
				lock: transaction.LOCK.UPDATE,
			})

			if (!device) {
				throw new Error('DEVICE_NOT_FOUND')
			}

			if (device.qrToken) {
				throw new Error('QR_TOKEN_ALREADY_EXISTS')
			}

			const generated = generateSignedQrToken(device)

			await device.update(
				{
					qrToken: generated.qrToken,
					setupSecretHash: crypto
						.createHash('sha256')
						.update(generated.payload.setupSecret)
						.digest('hex'),
					qrGeneratedAt: new Date(),
				},
				{ transaction }
			)

			return generated
		})

		return success(res, 'QR claim token generated successfully.', data)
	} catch (err) {
		if (err.message === 'DEVICE_NOT_FOUND') {
			return wrongValidation(res, 'Device not found.')
		}

		if (err.message === 'QR_TOKEN_ALREADY_EXISTS') {
			return wrongValidation(
				res,
				'QR claim token already exists. Use regenerate endpoint.'
			)
		}

		return internalServerError(res, 'Error has occurred.', err)
	}
}

export async function regenerateQrClaimCode(req, res) {
	try {
		const hasPermission = await permissionCheck(req, 'devices', 'WRITE')

		if (!hasPermission) {
			return unauthorized(
				res,
				'You do not have permission to perform this action.'
			)
		}

		const { deviceId } = req.params

		const data = await sequelize.transaction(async (transaction) => {
			const device = await Device.findByPk(deviceId, {
				include: [
					{
						model: PCB,
						as: 'pcb',
						attributes: ['revision'],
					},
				],
				transaction,
				lock: transaction.LOCK.UPDATE,
			})

			if (!device) {
				throw new Error('DEVICE_NOT_FOUND')
			}

			if (!device.qrToken) {
				throw new Error('QR_TOKEN_NOT_FOUND')
			}

			const generated = generateSignedQrToken(device)

			await device.update(
				{
					qrToken: generated.qrToken,
					setupSecretHash: crypto
						.createHash('sha256')
						.update(generated.payload.setupSecret)
						.digest('hex'),
					qrGeneratedAt: new Date(),
				},
				{ transaction }
			)

			return generated
		})

		return success(res, 'QR claim token regenerated successfully.', data)
	} catch (err) {
		if (err.message === 'DEVICE_NOT_FOUND') {
			return wrongValidation(res, 'Device not found.')
		}

		if (err.message === 'QR_TOKEN_NOT_FOUND') {
			return wrongValidation(
				res,
				'No QR claim token exists for this device. Use generate endpoint first.'
			)
		}

		return internalServerError(res, 'Error has occurred.', err)
	}
}

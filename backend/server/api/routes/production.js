import express from 'express'
import {
	getProductionOrders,
	getProductionOrder,
	addProductionOrder,
	updateProductionOrder,
	deleteProductionOrder,
	getProductionOrderItems,
	getProductionOrderItem,
	addProductionOrderItem,
	updateProductionOrderItem,
	deleteProductionOrderItem,
	addProductionOrders,
	produce,
	recheck,
} from '../controller/production.controller.js'
import validateToken from '../../middleware/jwtValidation.js'
import { body } from 'express-validator'

const router = express.Router()

router.post('/production-orders', validateToken, getProductionOrders)
router.get(
	'/production-order/:productionOrderId',
	validateToken,
	getProductionOrder
)
router.post(
	'/production-order',
	validateToken,
	body('pcbId').notEmpty().withMessage('PCB ID is required.'),
	body('quantity')
		.notEmpty()
		.withMessage('Quantity is required.')
		.isInt({ min: 1 })
		.withMessage('Quantity must be a positive integer.'),
	body('status').notEmpty().withMessage('Status is required.'),
	addProductionOrder
)
router.put(
	'/production-order/:productionOrderId',
	validateToken,
	body('pcbId').notEmpty().withMessage('PCB ID is required.'),
	body('quantity')
		.notEmpty()
		.withMessage('Quantity is required.')
		.isInt({ min: 1 })
		.withMessage('Quantity must be a positive integer.'),
	body('status').notEmpty().withMessage('Status is required.'),
	updateProductionOrder
)
router.delete(
	'/production-order/:productionOrderId',
	validateToken,
	deleteProductionOrder
)

router.post('/production-order-items', validateToken, getProductionOrderItems)
router.get(
	'/production-order-item/:productionOrderItemId',
	validateToken,
	getProductionOrderItem
)
router.post(
	'/production-order-item',
	validateToken,
	body('productionOrderId')
		.notEmpty()
		.withMessage('Production order ID is required.'),
	body('inventoryId').notEmpty().withMessage('Inventory ID is required.'),
	body('qtyPerBoard')
		.notEmpty()
		.withMessage('Quantity is required.')
		.isInt({ min: 1 })
		.withMessage('Quantity must be a positive integer.'),
	body('requiredQtyTotal')
		.notEmpty()
		.withMessage('Total required quantity is required.')
		.isInt({ min: 1 })
		.withMessage('Total required quantity must be a positive integer.'),
	body('status').notEmpty().withMessage('Status is required.'),
	addProductionOrderItem
)
router.put(
	'/production-order-item/:productionOrderItemId',
	validateToken,
	body('productionOrderId')
		.notEmpty()
		.withMessage('Production order ID is required.'),
	body('inventoryId').notEmpty().withMessage('Inventory ID is required.'),
	body('qtyPerBoard')
		.notEmpty()
		.withMessage('Quantity is required.')
		.isInt({ min: 1 })
		.withMessage('Quantity must be a positive integer.'),
	body('requiredQtyTotal')
		.notEmpty()
		.withMessage('Total required quantity is required.')
		.isInt({ min: 1 })
		.withMessage('Total required quantity must be a positive integer.'),
	body('status').notEmpty().withMessage('Status is required.'),
	updateProductionOrderItem
)
router.delete(
	'/production-order-item/:productionOrderItemId',
	validateToken,
	deleteProductionOrderItem
)

router.post('/production-orders/order', validateToken, addProductionOrders)
router.post(
	'/production-orders/:productionOrderId/produce',
	validateToken,
	produce
)
router.post(
	'/production-orders/:productionOrderId/recheck',
	validateToken,
	recheck
)

export default router

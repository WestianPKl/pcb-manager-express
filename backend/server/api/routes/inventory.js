import express from 'express'
import {
	getInventoryTypes,
	getInventoryType,
	addInventoryType,
	updateInventoryType,
	deleteInventoryType,
	getInventorySurfaceMounts,
	getInventorySurfaceMount,
	addInventorySurfaceMount,
	updateInventorySurfaceMount,
	deleteInventorySurfaceMount,
	getInventoryPackages,
	getInventoryPackage,
	addInventoryPackage,
	updateInventoryPackage,
	deleteInventoryPackage,
	getInventoryShops,
	getInventoryShop,
	addInventoryShop,
	updateInventoryShop,
	deleteInventoryShop,
	getInventories,
	getInventory,
	addInventory,
	updateInventory,
	deleteInventory,
	setInventoryStock,
	adjustInventoryStock,
} from '../controller/inventory.controller.js'
import validateToken from '../../middleware/jwtValidation.js'
import { body } from 'express-validator'

const router = express.Router()

router.post('/inventory-types', validateToken, getInventoryTypes)
router.get('/inventory-type/:inventoryTypeId', validateToken, getInventoryType)
router.post(
	'/inventory-type',
	validateToken,
	body('name').notEmpty().withMessage('Name is required.'),
	addInventoryType
)
router.put(
	'/inventory-type/:inventoryTypeId',
	validateToken,
	body('name').notEmpty().withMessage('Name is required.'),
	updateInventoryType
)
router.delete(
	'/inventory-type/:inventoryTypeId',
	validateToken,
	deleteInventoryType
)

router.post(
	'/inventory-surface-mounts',
	validateToken,
	getInventorySurfaceMounts
)
router.get(
	'/inventory-surface-mount/:inventorySurfaceMountId',
	validateToken,
	getInventorySurfaceMount
)
router.post(
	'/inventory-surface-mount',
	validateToken,
	body('name').notEmpty().withMessage('Name is required.'),
	addInventorySurfaceMount
)
router.put(
	'/inventory-surface-mount/:inventorySurfaceMountId',
	validateToken,
	body('name').notEmpty().withMessage('Name is required.'),
	updateInventorySurfaceMount
)
router.delete(
	'/inventory-surface-mount/:inventorySurfaceMountId',
	validateToken,
	deleteInventorySurfaceMount
)

router.post('/inventory-packages', validateToken, getInventoryPackages)
router.get(
	'/inventory-package/:inventoryPackageId',
	validateToken,
	getInventoryPackage
)
router.post(
	'/inventory-package',
	validateToken,
	body('name').notEmpty().withMessage('Name is required.'),
	addInventoryPackage
)
router.put(
	'/inventory-package/:inventoryPackageId',
	validateToken,
	body('name').notEmpty().withMessage('Name is required.'),
	updateInventoryPackage
)
router.delete(
	'/inventory-package/:inventoryPackageId',
	validateToken,
	deleteInventoryPackage
)

router.post('/inventory-shops', validateToken, getInventoryShops)
router.get('/inventory-shop/:inventoryShopId', validateToken, getInventoryShop)
router.post(
	'/inventory-shop',
	validateToken,
	body('name').notEmpty().withMessage('Name is required.'),
	addInventoryShop
)
router.put(
	'/inventory-shop/:inventoryShopId',
	validateToken,
	body('name').notEmpty().withMessage('Name is required.'),
	updateInventoryShop
)
router.delete(
	'/inventory-shop/:inventoryShopId',
	validateToken,
	deleteInventoryShop
)

router.post('/inventories', validateToken, getInventories)
router.get('/inventory/:inventoryId', validateToken, getInventory)
router.post('/inventory', validateToken, addInventory)
router.put('/inventory/:inventoryId', validateToken, updateInventory)
router.delete('/inventory/:inventoryId', validateToken, deleteInventory)

router.put('/inventory/:inventoryId/stock', validateToken, setInventoryStock)
router.put(
	'/inventory/:inventoryId/stock/adjust',
	validateToken,
	adjustInventoryStock
)

export default router

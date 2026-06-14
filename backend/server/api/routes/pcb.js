import express from 'express'
import {
	getPCBs,
	getPCB,
	addPCB,
	updatePCB,
	deletePCB,
	getPCBBomItems,
	getPCBBomItem,
	addPCBBomItem,
	updatePCBBomItem,
	deletePCBBomItem,
} from '../controller/pcb.controller.js'
import validateToken from '../../middleware/jwtValidation.js'
import { imageUpload } from '../../middleware/file.js'

const router = express.Router()

router.post('/pcbs', validateToken, getPCBs)
router.get('/pcb/:pcbId', validateToken, getPCB)
router.post(
	'/pcb',
	validateToken,
	imageUpload.fields([
		{ name: 'topUrl', maxCount: 1 },
		{ name: 'bottomUrl', maxCount: 1 },
	]),
	addPCB
)
router.put(
	'/pcb/:pcbId',
	validateToken,
	imageUpload.fields([
		{ name: 'topUrl', maxCount: 1 },
		{ name: 'bottomUrl', maxCount: 1 },
	]),
	updatePCB
)
router.delete('/pcb/:pcbId', validateToken, deletePCB)

router.post('/pcb-bom-items', validateToken, getPCBBomItems)
router.get('/pcb-bom-item/:pcbBomItemId', validateToken, getPCBBomItem)
router.post('/pcb-bom-item', validateToken, addPCBBomItem)
router.put('/pcb-bom-item/:pcbBomItemId', validateToken, updatePCBBomItem)
router.delete('/pcb-bom-item/:pcbBomItemId', validateToken, deletePCBBomItem)

export default router

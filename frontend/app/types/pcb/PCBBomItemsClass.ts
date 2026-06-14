import { InventoryClass } from '../inventory/InventoryClass'
import { PCBClass } from './PCBClass'
import { UserClass } from '../user/UserClass'

export interface PCBBomItemsInput {
	id?: number | undefined
	pcbId?: number | undefined
	inventoryId?: number | undefined
	qtyPerBoard?: number | undefined
	designators?: string | undefined
	valueSpec?: string | undefined
	allowSubstitutes?: boolean | undefined
	comment?: string | undefined
	createdById?: number | undefined
	updatedById?: number | undefined
	pcb?: PCBClass | undefined
	inventory?: InventoryClass | undefined
	createdBy?: UserClass | undefined
	updatedBy?: UserClass | undefined
}

export class PCBBomItemsClass implements PCBBomItemsInput {
	id?: number | undefined
	pcbId?: number | undefined
	inventoryId?: number | undefined
	qtyPerBoard?: number | undefined
	designators?: string | undefined
	valueSpec?: string | undefined
	allowSubstitutes?: boolean | undefined
	comment?: string | undefined
	createdById?: number | undefined
	updatedById?: number | undefined
	pcb?: PCBClass | undefined
	inventory?: InventoryClass | undefined
	createdBy?: UserClass | undefined
	updatedBy?: UserClass | undefined

	constructor(model: PCBBomItemsInput = {}) {
		if (model) {
			Object.assign(this, model)

			if (model.pcb) {
				this.pcb = new PCBClass(model.pcb)
			}

			if (model.inventory) {
				this.inventory = new InventoryClass(model.inventory)
			}

			if (model.createdBy) {
				this.createdBy = new UserClass(model.createdBy)
			}

			if (model.updatedBy) {
				this.updatedBy = new UserClass(model.updatedBy)
			}
		}
	}
}

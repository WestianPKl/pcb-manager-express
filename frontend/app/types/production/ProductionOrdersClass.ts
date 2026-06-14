import { PCBClass } from '../pcb/PCBClass'
import { ProductionOrderItemsClass } from './ProductionOrderItemsClass'
import { UserClass } from '../user/UserClass'

export interface ProductionOrdersInput {
	id?: number | undefined
	pcbId?: number | undefined
	quantity?: number | undefined
	status?: 'planned' | 'ready' | 'reserved' | 'in_assembly' | 'produced' | 'cancelled' | undefined
	createdById?: number | undefined
	updatedById?: number | undefined
	createdAt?: string | undefined
	updatedAt?: string | undefined
	createdBy?: UserClass | undefined
	updatedBy?: UserClass | undefined
	pcb?: PCBClass | undefined
	productionOrderItems?: ProductionOrderItemsClass[] | undefined
}

export class ProductionOrdersClass implements ProductionOrdersInput {
	id?: number | undefined
	pcbId?: number | undefined
	quantity?: number | undefined
	status?: 'planned' | 'ready' | 'reserved' | 'in_assembly' | 'produced' | 'cancelled' | undefined
	createdById?: number | undefined
	updatedById?: number | undefined
	createdAt?: string | undefined
	updatedAt?: string | undefined
	createdBy?: UserClass | undefined
	updatedBy?: UserClass | undefined
	pcb?: PCBClass | undefined
	productionOrderItems?: ProductionOrderItemsClass[] | undefined

	constructor(model: ProductionOrdersInput = {}) {
		if (model) {
			Object.assign(this, model)

			if (model.pcb) {
				this.pcb = new PCBClass(model.pcb)
			}

			if (model.productionOrderItems) {
				this.productionOrderItems = model.productionOrderItems.map(item => new ProductionOrderItemsClass(item))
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

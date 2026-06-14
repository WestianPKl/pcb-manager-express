import { ProductionOrdersClass } from '../production/ProductionOrdersClass'
import { PCBBomItemsClass } from './PCBBomItemsClass'
import { UserClass } from '../user/UserClass'

export interface PCBInput {
	id?: number | undefined
	name?: string | undefined
	revision?: string | undefined
	comment?: string | undefined
	verified?: boolean | undefined
	topUrl?: string | undefined
	bottomUrl?: string | undefined
	createdById?: number | undefined
	updatedById?: number | undefined
	createdAt?: string | undefined
	updatedAt?: string | undefined
	createdBy?: UserClass | undefined
	updatedBy?: UserClass | undefined
	bomItems?: PCBBomItemsClass[] | undefined
	productionOrders?: ProductionOrdersClass[] | undefined
}

export class PCBClass implements PCBInput {
	id?: number | undefined
	name?: string | undefined
	revision?: string | undefined
	comment?: string | undefined
	verified?: boolean | undefined
	topUrl?: string | undefined
	bottomUrl?: string | undefined
	createdById?: number | undefined
	updatedById?: number | undefined
	createdAt?: string | undefined
	updatedAt?: string | undefined
	createdBy?: UserClass | undefined
	updatedBy?: UserClass | undefined
	bomItems?: PCBBomItemsClass[] | undefined
	productionOrders?: ProductionOrdersClass[] | undefined

	constructor(model: PCBInput = {}) {
		if (model) {
			Object.assign(this, model)

			if (model.bomItems) {
				this.bomItems = model.bomItems.map(item => new PCBBomItemsClass(item))
			}

			if (model.productionOrders) {
				this.productionOrders = model.productionOrders.map(order => new ProductionOrdersClass(order))
			}
		}
	}
}

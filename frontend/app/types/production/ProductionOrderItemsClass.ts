import { InventoryClass } from '../inventory/InventoryClass'
import { ProductionOrdersClass } from './ProductionOrdersClass'
import { UserClass } from '../user/UserClass'

export interface ProductionOrderItemsInput {
	id?: number | undefined
	productionOrderId?: number | undefined
	inventoryId?: number | undefined
	qtyPerBoard?: number | undefined
	requiredQtyTotal?: number | undefined
	consumedQty?: number | undefined
	allowSubstitutes?: boolean | undefined
	designators?: string | undefined
	status?: 'ok' | 'low' | 'missing' | undefined
	createdById?: number | undefined
	updatedById?: number | undefined
	createdAt?: string | undefined
	updatedAt?: string | undefined
	createdBy?: UserClass | undefined
	updatedBy?: UserClass | undefined
	productionOrder?: ProductionOrdersClass | undefined
	inventory?: InventoryClass | undefined
}

export class ProductionOrderItemsClass implements ProductionOrderItemsInput {
	id?: number | undefined
	productionOrderId?: number | undefined
	inventoryId?: number | undefined
	qtyPerBoard?: number | undefined
	requiredQtyTotal?: number | undefined
	consumedQty?: number | undefined
	allowSubstitutes?: boolean | undefined
	designators?: string | undefined
	status?: 'ok' | 'low' | 'missing' | undefined
	createdById?: number | undefined
	updatedById?: number | undefined
	createdAt?: string | undefined
	updatedAt?: string | undefined
	createdBy?: UserClass | undefined
	updatedBy?: UserClass | undefined
	productionOrder?: ProductionOrdersClass | undefined
	inventory?: InventoryClass | undefined

	constructor(model: ProductionOrderItemsInput = {}) {
		if (model) {
			Object.assign(this, model)

			if (model.productionOrder) {
				this.productionOrder = new ProductionOrdersClass(model.productionOrder)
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

import { UserClass } from '../user/UserClass'

export interface InventoryStockInput {
	inventoryId?: number | undefined
	quantity?: number | undefined
	updatedById?: number | undefined
	updatedAt?: string | undefined
	updatedBy?: UserClass | undefined
}

export class InventoryStockClass implements InventoryStockInput {
	inventoryId: number | undefined
	quantity: number | undefined
	updatedById: number | undefined
	updatedAt: string | undefined
	updatedBy: UserClass | undefined

	constructor(model: InventoryStockInput = {}) {
		if (model) {
			Object.assign(this, model)
			if (model.updatedBy) {
				this.updatedBy = new UserClass(model.updatedBy)
			}
		}
	}
}

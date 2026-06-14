import { UserClass } from '../user/UserClass'

export interface InventoryStockMovementInput {
	id?: number | undefined
	inventoryId?: number | undefined
	delta?: number | undefined
	reason?: 'initial' | 'purchase' | 'production' | 'correction' | 'adjustment' | undefined
	note?: string | undefined
	createdById?: number | undefined
	createdAt?: string | undefined
	createdBy?: UserClass | undefined
}

export class InventoryStockMovementClass implements InventoryStockMovementInput {
	id: number | undefined
	inventoryId: number | undefined
	delta: number | undefined
	reason: 'initial' | 'purchase' | 'production' | 'correction' | 'adjustment' | undefined
	note: string | undefined
	createdById: number | undefined
	createdAt: string | undefined
	createdBy: UserClass | undefined

	constructor(model: InventoryStockMovementInput = {}) {
		if (model) {
			Object.assign(this, model)
			if (model.createdBy) {
				this.createdBy = new UserClass(model.createdBy)
			}
		}
	}
}

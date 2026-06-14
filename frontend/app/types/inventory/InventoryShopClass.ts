export interface InventoryShopInput {
	id?: number | undefined
	name?: string | undefined
}

export class InventoryShopClass implements InventoryShopInput {
	id: number | undefined
	name: string | undefined

	constructor(model: InventoryShopInput = {}) {
		if (model) {
			Object.assign(this, model)
		}
	}
}

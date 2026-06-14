export interface InventoryTypeInput {
	id?: number | undefined
	name?: string | undefined
}

export class InventoryTypeClass implements InventoryTypeInput {
	id: number | undefined
	name: string | undefined

	constructor(model: InventoryTypeInput = {}) {
		if (model) {
			Object.assign(this, model)
		}
	}
}

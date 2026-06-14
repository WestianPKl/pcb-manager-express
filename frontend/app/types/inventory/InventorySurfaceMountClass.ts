export interface InventorySurfaceMountInput {
	id?: number | undefined
	name?: string | undefined
}

export class InventorySurfaceMountClass implements InventorySurfaceMountInput {
	id: number | undefined
	name: string | undefined

	constructor(model: InventorySurfaceMountInput = {}) {
		if (model) {
			Object.assign(this, model)
		}
	}
}

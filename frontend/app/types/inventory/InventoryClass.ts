import { InventoryPackageClass } from './InventoryPackageClass'
import { InventoryShopClass } from './InventoryShopClass'
import { InventoryStockClass } from './InventoryStockClass'
import { InventoryStockMovementClass } from './InventoryStockMovementClass'
import { InventorySurfaceMountClass } from './InventorySurfaceMountClass'
import { InventoryTypeClass } from './InventoryTypeClass'
import { UserClass } from '../user/UserClass'

export interface InventoryInput {
	id?: number | undefined
	name?: string | undefined
	manufacturerNumber?: string | undefined
	parameters?: string | undefined
	comment?: string | undefined
	lowThreshold?: number | undefined
	inventoryTypeId?: number | undefined
	inventoryPackageId?: number | undefined
	inventorySurfaceMountId?: number | undefined
	inventoryShopId?: number | undefined
	type?: InventoryTypeClass | undefined
	package?: InventoryPackageClass | undefined
	surfaceMount?: InventorySurfaceMountClass | undefined
	shop?: InventoryShopClass | undefined
	stock?: InventoryStockClass | undefined
	stockMovements?: InventoryStockMovementClass[] | undefined
	createdById?: number | undefined
	updatedById?: number | undefined
	createdAt?: string | undefined
	updatedAt?: string | undefined
	createdBy?: UserClass | undefined
	updatedBy?: UserClass | undefined
}

export class InventoryClass implements InventoryInput {
	id: number | undefined
	name: string | undefined
	manufacturerNumber: string | undefined
	parameters: string | undefined
	lowThreshold: number | undefined
	comment: string | undefined
	inventoryTypeId: number | undefined
	inventoryPackageId: number | undefined
	inventorySurfaceMountId: number | undefined
	inventoryShopId: number | undefined
	type?: InventoryTypeClass | undefined
	package?: InventoryPackageClass | undefined
	surfaceMount?: InventorySurfaceMountClass | undefined
	shop?: InventoryShopClass | undefined
	stock?: InventoryStockClass | undefined
	stockMovements?: InventoryStockMovementClass[] | undefined
	createdById: number | undefined
	updatedById: number | undefined
	createdAt: string | undefined
	updatedAt: string | undefined
	createdBy: UserClass | undefined
	updatedBy: UserClass | undefined

	constructor(model: InventoryInput = {}) {
		if (model) {
			Object.assign(this, model)
			if (model.type) {
				this.type = new InventoryTypeClass(model.type)
			}
			if (model.package) {
				this.package = new InventoryPackageClass(model.package)
			}
			if (model.surfaceMount) {
				this.surfaceMount = new InventorySurfaceMountClass(model.surfaceMount)
			}
			if (model.shop) {
				this.shop = new InventoryShopClass(model.shop)
			}
			if (model.stock) {
				this.stock = new InventoryStockClass(model.stock)
			}
			if (model.stockMovements) {
				this.stockMovements = model.stockMovements.map(movement => new InventoryStockMovementClass(movement))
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

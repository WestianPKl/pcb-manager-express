import { UserClass } from '../user/UserClass'
import { PCBClass } from '../pcb/PCBClass'

export interface DeviceInput {
	id?: number | undefined
	name?: string | undefined
	description?: string | undefined
	serialNumber?: string | undefined
	pcbId?: number | undefined
	createdById?: number | undefined
	updatedById?: number | undefined
	createdAt?: string | undefined
	updatedAt?: string | undefined
	createdBy?: UserClass | undefined
	updatedBy?: UserClass | undefined
	pcb?: PCBClass | undefined
}

export class DeviceClass implements DeviceInput {
	id: number | undefined
	name: string | undefined
	description: string | undefined
	serialNumber: string | undefined
	pcbId: number | undefined
	createdById: number | undefined
	updatedById: number | undefined
	createdAt: string | undefined
	updatedAt: string | undefined
	createdBy: UserClass | undefined
	updatedBy: UserClass | undefined
	pcb: PCBClass | undefined

	constructor(model: DeviceInput = {}) {
		if (model) {
			Object.assign(this, model)
			if (model.pcb) {
				this.pcb = new PCBClass(model.pcb)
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

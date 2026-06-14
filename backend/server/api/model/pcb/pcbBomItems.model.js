import { Sequelize } from 'sequelize'
import sequelize from '../../../util/database.js'
import PCB from './pcb.model.js'
import Inventory from '../inventory/inventory.model.js'
import Users from '../user/user.model.js'

const PCBBomItems = sequelize.define(
	'pcb_bom_items',
	{
		id: {
			type: Sequelize.INTEGER,
			autoIncrement: true,
			allowNull: false,
			primaryKey: true,
		},
		pcbId: {
			type: Sequelize.INTEGER,
			allowNull: false,
			field: 'pcb_id',
		},
		inventoryId: {
			type: Sequelize.INTEGER,
			allowNull: false,
			field: 'inventory_id',
		},
		qtyPerBoard: {
			type: Sequelize.INTEGER,
			allowNull: false,
			field: 'qty_per_board',
		},
		designators: {
			type: Sequelize.STRING,
			allowNull: true,
			field: 'designators',
		},
		valueSpec: {
			type: Sequelize.STRING,
			allowNull: true,
			field: 'value_spec',
		},
		allowSubstitute: {
			type: Sequelize.BOOLEAN,
			allowNull: false,
			defaultValue: false,
			field: 'allow_substitute',
		},
		comment: {
			type: Sequelize.STRING,
			allowNull: true,
			field: 'comment',
		},
		createdById: {
			type: Sequelize.INTEGER,
			allowNull: false,
			field: 'created_by_id',
		},
		updatedById: {
			type: Sequelize.INTEGER,
			allowNull: false,
			field: 'updated_by_id',
		},
	},
	{
		timestamps: false,
		tableName: 'pcb_bom_items',
	}
)

PCBBomItems.belongsTo(PCB, {
	as: 'pcb',
	targetKey: 'id',
	foreignKey: 'pcbId',
})

PCBBomItems.belongsTo(Inventory, {
	as: 'inventory',
	targetKey: 'id',
	foreignKey: 'inventoryId',
})

PCB.hasMany(PCBBomItems, {
	as: 'bomItems',
	sourceKey: 'id',
	foreignKey: 'pcbId',
})
PCBBomItems.belongsTo(Users, {
	as: 'createdBy',
	targetKey: 'id',
	foreignKey: 'createdById',
})
PCBBomItems.belongsTo(Users, {
	as: 'updatedBy',
	targetKey: 'id',
	foreignKey: 'updatedById',
})

export default PCBBomItems

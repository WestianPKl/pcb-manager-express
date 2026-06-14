import { Sequelize } from 'sequelize'
import sequelize from '../../../util/database.js'
import Users from '../user/user.model.js'

const InventoryStock = sequelize.define(
	'inventory_stock',
	{
		inventoryId: {
			type: Sequelize.INTEGER,
			allowNull: false,
			primaryKey: true,
			field: 'inventory_id',
		},
		quantity: {
			type: Sequelize.INTEGER,
			allowNull: false,
			field: 'quantity',
		},
		updatedById: {
			type: Sequelize.INTEGER,
			allowNull: false,
			field: 'updated_by_id',
		},
		updatedAt: {
			type: Sequelize.DATE,
			allowNull: true,
			field: 'updated_at',
		},
	},
	{
		timestamps: true,
		underscored: true,
		createdAt: false,
		tableName: 'inventory_stock',
	}
)

InventoryStock.belongsTo(Users, {
	as: 'updatedBy',
	targetKey: 'id',
	foreignKey: 'updatedById',
})

export default InventoryStock

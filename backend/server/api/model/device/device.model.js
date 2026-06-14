import { Sequelize } from 'sequelize'
import sequelize from '../../../util/database.js'
import Users from '../user/user.model.js'
import PCB from '../pcb/pcb.model.js'
import ProductionOrders from '../production/productionOrders.model.js'

const Device = sequelize.define(
	'device',
	{
		id: {
			type: Sequelize.INTEGER,
			primaryKey: true,
			autoIncrement: true,
			allowNull: false,
			field: 'id',
		},
		name: {
			type: Sequelize.STRING,
			allowNull: false,
			field: 'name',
		},
		serialNumber: {
			type: Sequelize.STRING,
			allowNull: false,
			field: 'serial_number',
		},
		description: {
			type: Sequelize.STRING,
			allowNull: true,
			field: 'description',
		},
		hardwareUid: {
			type: Sequelize.STRING,
			allowNull: true,
			field: 'hardware_uid',
		},
		hwVersion: {
			type: Sequelize.STRING,
			allowNull: true,
			field: 'hw_version',
		},
		factorySwVersion: {
			type: Sequelize.STRING,
			allowNull: true,
			field: 'factory_sw_version',
		},
		status: {
			type: Sequelize.ENUM(
				'created',
				'assembled',
				'programmed',
				'tested',
				'ready',
				'claimed',
				'retired'
			),
			allowNull: false,
			field: 'status',
		},
		pcbId: {
			type: Sequelize.INTEGER,
			allowNull: true,
			field: 'pcb_id',
		},
		productionOrderId: {
			type: Sequelize.INTEGER,
			allowNull: true,
			field: 'production_order_id',
		},
		manufactured_at: {
			type: Sequelize.DATE,
			allowNull: true,
			field: 'manufactured_at',
		},
		qrToken: {
			type: Sequelize.STRING,
			allowNull: true,
			field: 'qr_token',
		},
		setupSecretHash: {
			type: Sequelize.STRING,
			allowNull: true,
			field: 'setup_secret_hash',
		},
		qrGeneratedAt: {
			type: Sequelize.DATE,
			allowNull: true,
			field: 'qr_generated_at',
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
		createdAt: {
			type: Sequelize.DATE,
			allowNull: false,
			field: 'created_at',
		},
		updatedAt: {
			type: Sequelize.DATE,
			allowNull: false,
			field: 'updated_at',
		},
	},
	{
		timestamps: true,
		underscored: true,
		tableName: 'device',
	}
)

Device.belongsTo(Users, {
	as: 'createdBy',
	foreignKey: 'createdById',
	targetKey: 'id',
})
Device.belongsTo(Users, {
	as: 'updatedBy',
	foreignKey: 'updatedById',
	targetKey: 'id',
})

Device.belongsTo(PCB, {
	as: 'pcb',
	foreignKey: 'pcbId',
	targetKey: 'id',
})

Device.belongsTo(ProductionOrders, {
	as: 'productionOrder',
	foreignKey: 'productionOrderId',
	targetKey: 'id',
})

export default Device

import { Sequelize } from 'sequelize'
import sequelize from '../../../util/database.js'
import Users from '../user/user.model.js'

const PCB = sequelize.define(
	'pcb',
	{
		id: {
			type: Sequelize.INTEGER,
			autoIncrement: true,
			allowNull: false,
			primaryKey: true,
		},
		name: {
			type: Sequelize.STRING,
			allowNull: false,
			field: 'name',
		},
		revision: {
			type: Sequelize.STRING,
			allowNull: false,
			field: 'revision',
		},
		topUrl: {
			type: Sequelize.STRING,
			allowNull: true,
			field: 'top_url',
		},
		bottomUrl: {
			type: Sequelize.STRING,
			allowNull: true,
			field: 'bottom_url',
		},
		comment: {
			type: Sequelize.STRING,
			allowNull: true,
			field: 'comment',
		},
		verified: {
			type: Sequelize.BOOLEAN,
			allowNull: true,
			defaultValue: false,
			field: 'verified',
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
			allowNull: true,
			field: 'created_at',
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
		tableName: 'pcb',
	}
)

PCB.belongsTo(Users, {
	as: 'createdBy',
	targetKey: 'id',
	foreignKey: 'createdById',
})
PCB.belongsTo(Users, {
	as: 'updatedBy',
	targetKey: 'id',
	foreignKey: 'updatedById',
})

export default PCB

import { InventoryClass } from '~/types/inventory/InventoryClass'
import { useGetInventoriesQuery } from '~/api/inventoryApi'
import LoadingSpinner from '~/components/ui/loading-spinner'

interface InventorySelectProps {
	getItem?: (item: InventoryClass | undefined) => void
	item: InventoryClass | null | undefined
	disabled?: boolean
}

export default function InventorySelect({ getItem, item, disabled }: InventorySelectProps) {
	const { data: inventories = [], isLoading: isInventoriesLoading } = useGetInventoriesQuery({})

	if (isInventoriesLoading) {
		return <LoadingSpinner />
	}

	return (
		<div>
			<label className='mb-1 block text-xs font-medium text-gray-600'>Inventory</label>
			<select
				className='w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100'
				value={item?.id ?? ''}
				onChange={e => {
					const inventoryId = Number(e.target.value)
					const selectedInventory = inventories?.find(p => p.id === inventoryId)
					if (getItem) {
						getItem(selectedInventory)
					}
				}}>
				<option value=''>No inventory</option>
				{inventories?.map(p => (
					<option key={p.id} value={p.id}>
						{p.name}
					</option>
				))}
			</select>
		</div>
	)
}

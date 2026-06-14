import { InventorySurfaceMountClass } from '~/types/inventory/InventorySurfaceMountClass'
import { useGetInventorySurfaceMountsQuery } from '~/api/inventoryApi'
import LoadingSpinner from '~/components/ui/loading-spinner'

interface InventorySurfaceMountSelectProps {
	getItem?: (item: InventorySurfaceMountClass | undefined) => void
	item: InventorySurfaceMountClass | null | undefined
	disabled?: boolean
}

export default function InventorySurfaceMountSelect({ getItem, item, disabled }: InventorySurfaceMountSelectProps) {
	const { data: inventorySurfaceMounts = [], isLoading: isInventorySurfaceMountsLoading } =
		useGetInventorySurfaceMountsQuery({})

	if (isInventorySurfaceMountsLoading) {
		return <LoadingSpinner />
	}

	return (
		<div>
			<label className='mb-1 block text-xs font-medium text-gray-600'>Surface Mount</label>
			<select
				className='w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100'
				value={item?.id ?? ''}
				onChange={e => {
					const surfaceMountId = Number(e.target.value)
					const selectedSurfaceMount = inventorySurfaceMounts?.find(s => s.id === surfaceMountId)
					if (getItem) {
						getItem(selectedSurfaceMount)
					}
				}}>
				<option value=''>No surface mount</option>
				{inventorySurfaceMounts?.map(s => (
					<option key={s.id} value={s.id}>
						{s.name}
					</option>
				))}
			</select>
		</div>
	)
}

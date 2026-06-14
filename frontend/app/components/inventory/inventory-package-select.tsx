import { InventoryPackageClass } from '~/types/inventory/InventoryPackageClass'
import { useGetInventoryPackagesQuery } from '~/api/inventoryApi'
import LoadingSpinner from '~/components/ui/loading-spinner'

interface InventoryPackageSelectProps {
	getItem?: (item: InventoryPackageClass | undefined) => void
	item: InventoryPackageClass | null | undefined
	disabled?: boolean
}

export default function InventoryPackageSelect({ getItem, item, disabled }: InventoryPackageSelectProps) {
	const { data: inventoryPackages = [], isLoading: isInventoryPackagesLoading } = useGetInventoryPackagesQuery({})

	if (isInventoryPackagesLoading) {
		return <LoadingSpinner />
	}

	return (
		<div>
			<label className='mb-1 block text-xs font-medium text-gray-600'>Package</label>
			<select
				className='w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100'
				value={item?.id ?? ''}
				onChange={e => {
					const packageId = Number(e.target.value)
					const selectedPackage = inventoryPackages?.find(p => p.id === packageId)
					if (getItem) {
						getItem(selectedPackage)
					}
				}}>
				<option value=''>No package</option>
				{inventoryPackages?.map(p => (
					<option key={p.id} value={p.id}>
						{p.name}
					</option>
				))}
			</select>
		</div>
	)
}

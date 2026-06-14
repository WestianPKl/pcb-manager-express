import { useEffect, useState, type FormEvent } from 'react'
import type { CreateProductionOrderItemsInput } from '~/api/productionApi'
import { showAlert } from '~/stores/application-store'
import { useAppDispatch } from '~/stores/hooks'
import type { ApiError } from '~/api/api'
import type { ProductionOrderItemsClass } from '~/types/production/ProductionOrderItemsClass'
import type { InventoryClass } from '~/types/inventory/InventoryClass'
import InventorySelect from '~/components/inventory/inventory-select'

interface ProductionOrdersFormProps {
	productionOrderId?: number
	productionOrderItem?: ProductionOrderItemsClass
	onSubmit: (data: CreateProductionOrderItemsInput) => Promise<unknown>
}

const getErrorMessage = (error: unknown): string | string[] => {
	const apiError = error as Partial<ApiError>
	if (apiError.message) return apiError.message
	return 'Production order item could not be created'
}

export default function ProductionOrdersForm({
	productionOrderId,
	productionOrderItem,
	onSubmit,
}: ProductionOrdersFormProps) {
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [qtyPerBoard, setQtyPerBoard] = useState<number>(1)
	const [requiredQtyTotal, setRequiredQtyTotal] = useState<number>(1)
	const [consumedQty, setConsumedQty] = useState<number>(0)
	const [designators, setDesignators] = useState<string>('')
	const [allowSubstitutes, setAllowSubstitutes] = useState<boolean>(false)
	const [status, setStatus] = useState<'ok' | 'low' | 'missing' | undefined>('ok')
	const [inventory, setInventory] = useState<InventoryClass | undefined>(undefined)
	const [isEdit, setIsEdit] = useState(false)
	const [errors, setErrors] = useState<{ name?: string }>({})
	const dispatch = useAppDispatch()

	useEffect(() => {
		if (productionOrderItem) {
			setQtyPerBoard(productionOrderItem.qtyPerBoard ?? 1)
			setRequiredQtyTotal(productionOrderItem.requiredQtyTotal ?? 1)
			setConsumedQty(productionOrderItem.consumedQty ?? 0)
			setDesignators(productionOrderItem.designators ?? '')
			setAllowSubstitutes(productionOrderItem.allowSubstitutes ?? false)
			setStatus(productionOrderItem.status ?? 'ok')
			setInventory(productionOrderItem.inventory)
			setIsEdit(true)
		}
	}, [productionOrderItem])

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault()

		setErrors({})
		setIsSubmitting(true)

		try {
			await onSubmit({
				productionOrderId,
				qtyPerBoard,
				requiredQtyTotal,
				consumedQty,
				designators: designators.trim(),
				allowSubstitute: allowSubstitutes,
				status,
				inventoryId: inventory?.id,
			})

			dispatch(
				showAlert({
					message: isEdit ? 'Production order item updated successfully' : 'Production order item created successfully',
					severity: 'success',
				}),
			)
		} catch (error) {
			dispatch(showAlert({ message: getErrorMessage(error), severity: 'error' }))
		} finally {
			setIsSubmitting(false)
		}
	}

	return (
		<form onSubmit={handleSubmit} className='flex flex-col gap-4'>
			<div>
				<label className='mb-1 block text-xs font-medium text-gray-600'>Quantity Per Board</label>
				<input
					type='number'
					placeholder='Quantity Per Board'
					className='w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100'
					value={qtyPerBoard}
					onChange={e => setQtyPerBoard(Number(e.target.value))}
					required
				/>
				{errors.name && <p className='mt-1 text-xs text-red-500'>{errors.name}</p>}
			</div>

			<div>
				<label className='mb-1 block text-xs font-medium text-gray-600'>Required Total Quantity</label>
				<input
					type='number'
					placeholder='Required Total Quantity'
					className='w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100'
					value={requiredQtyTotal}
					onChange={e => setRequiredQtyTotal(Number(e.target.value))}
					required
				/>
				{errors.name && <p className='mt-1 text-xs text-red-500'>{errors.name}</p>}
			</div>

			<div>
				<label className='mb-1 block text-xs font-medium text-gray-600'>Consumed Quantity</label>
				<input
					type='number'
					placeholder='Consumed Quantity'
					className='w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100'
					value={consumedQty}
					onChange={e => setConsumedQty(Number(e.target.value))}
					required
				/>
				{errors.name && <p className='mt-1 text-xs text-red-500'>{errors.name}</p>}
			</div>

			<div>
				<label className='mb-1 block text-xs font-medium text-gray-600'>Designators</label>
				<input
					type='text'
					placeholder='Designators'
					className='w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100'
					value={designators}
					onChange={e => setDesignators(e.target.value)}
				/>
			</div>

			<div>
				<label className='mb-1 block text-xs font-medium text-gray-600'>Allow Substitutes</label>
				<input
					type='checkbox'
					className='w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100'
					checked={allowSubstitutes}
					onChange={e => setAllowSubstitutes(e.target.checked)}
				/>
			</div>

			<div>
				<label className='mb-1 block text-xs font-medium text-gray-600'>Status</label>
				<select
					className='w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100'
					value={status}
					onChange={e => setStatus(e.target.value as 'ok' | 'low' | 'missing' | undefined)}>
					<option value='ok'>OK</option>
					<option value='low'>Low</option>
					<option value='missing'>Missing</option>
				</select>
				{errors.name && <p className='mt-1 text-xs text-red-500'>{errors.name}</p>}
			</div>

			<InventorySelect getItem={setInventory} item={inventory} />

			<button
				type='submit'
				className='mt-1 rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700 active:scale-95 transition-all cursor-pointer disabled:opacity-50'
				disabled={isSubmitting}>
				{isSubmitting
					? isEdit
						? 'Updating...'
						: 'Adding...'
					: isEdit
						? 'Update Production Order Item'
						: 'Add Production Order Item'}
			</button>
		</form>
	)
}

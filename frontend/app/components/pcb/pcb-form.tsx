import { useEffect, useState, useRef, type FormEvent } from 'react'
import type { CreatePCBInput } from '~/api/pcbApi'
import { showAlert } from '~/stores/application-store'
import { useAppDispatch } from '~/stores/hooks'
import type { ApiError } from '~/api/api'
import type { PCBClass } from '~/types/pcb/PCBClass'
import classes from '~/components/pcb/pcb-form.module.css'

interface PCBFormProps {
	pcb?: PCBClass
	onSubmit: (data: CreatePCBInput) => Promise<unknown>
}

const getErrorMessage = (error: unknown): string | string[] => {
	const apiError = error as Partial<ApiError>
	if (apiError.message) return apiError.message
	return 'PCB could not be created'
}

export default function PCBForm({ pcb, onSubmit }: PCBFormProps) {
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [name, setName] = useState<string>('')
	const [revision, setRevision] = useState<string>('')
	const [comment, setComment] = useState<string>('')
	const [enteredTopImg, setEnteredTopImg] = useState<File | string | undefined>(undefined)
	const [previewTopImg, setPreviewTopImg] = useState<string | undefined>(undefined)
	const [enteredBottomImg, setEnteredBottomImg] = useState<File | string | undefined>(undefined)
	const [previewBottomImg, setPreviewBottomImg] = useState<string | undefined>(undefined)
	const [isEdit, setIsEdit] = useState(false)
	const [errors, setErrors] = useState<{ name?: string }>({})
	const dispatch = useAppDispatch()

	const imgPickerTopRef = useRef<HTMLInputElement | null>(null)
	const imgPickerBottomRef = useRef<HTMLInputElement | null>(null)

	function imgTopHandler(e: React.ChangeEvent<HTMLInputElement>): void {
		const file = e.target.files?.[0]
		if (file) setEnteredTopImg(file)
	}

	function imgBottomHandler(e: React.ChangeEvent<HTMLInputElement>): void {
		const file = e.target.files?.[0]
		if (file) setEnteredBottomImg(file)
	}

	useEffect(() => {
		if (pcb) {
			setName(pcb.name ?? '')
			setRevision(pcb.revision ?? '')
			setComment(pcb.comment ?? '')
			setEnteredTopImg(pcb.topUrl ?? '')
			setPreviewTopImg(pcb.topUrl ?? '')
			setEnteredBottomImg(pcb.bottomUrl ?? '')
			setPreviewBottomImg(pcb.bottomUrl ?? '')
			setIsEdit(true)
		}
	}, [pcb])

	useEffect(() => {
		if (!enteredTopImg) {
			setPreviewTopImg(undefined)
			return
		}
		if (enteredTopImg instanceof File) {
			const fileReader = new FileReader()
			fileReader.onload = () => setPreviewTopImg(fileReader.result as string)
			fileReader.readAsDataURL(enteredTopImg)
		} else if (typeof enteredTopImg === 'string' && enteredTopImg.length > 0) {
			setPreviewTopImg(`${import.meta.env.VITE_API_IP}/${enteredTopImg}?w=100&h=100&format=webp`)
		}
	}, [enteredTopImg])

	function pickTopImg(): void {
		imgPickerTopRef.current?.click()
	}

	useEffect(() => {
		if (!enteredBottomImg) {
			setPreviewBottomImg(undefined)
			return
		}
		if (enteredBottomImg instanceof File) {
			const fileReader = new FileReader()
			fileReader.onload = () => setPreviewBottomImg(fileReader.result as string)
			fileReader.readAsDataURL(enteredBottomImg)
		} else if (typeof enteredBottomImg === 'string' && enteredBottomImg.length > 0) {
			setPreviewBottomImg(`${import.meta.env.VITE_API_IP}/${enteredBottomImg}?w=100&h=100&format=webp`)
		}
	}, [enteredBottomImg])

	function pickBottomImg(): void {
		imgPickerBottomRef.current?.click()
	}

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault()

		if (!name.trim()) {
			setErrors({ name: 'Name is required' })
			return
		}

		setErrors({})
		setIsSubmitting(true)

		try {
			await onSubmit({
				name: name.trim(),
				revision: revision.trim(),
				comment: comment.trim(),
				topUrl: enteredTopImg,
				bottomUrl: enteredBottomImg,
			})

			dispatch(
				showAlert({
					message: isEdit ? 'PCB updated successfully' : 'PCB created successfully',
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
				<label className='mb-1 block text-xs font-medium text-gray-600'>Name</label>
				<input
					type='text'
					placeholder='Inventory name'
					className='w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100'
					aria-invalid={Boolean(errors.name)}
					value={name}
					onChange={e => setName(e.target.value)}
					required
				/>
				{errors.name && <p className='mt-1 text-xs text-red-500'>{errors.name}</p>}
			</div>

			<div>
				<label className='mb-1 block text-xs font-medium text-gray-600'>Revision</label>
				<input
					type='text'
					placeholder='Revision'
					className='w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100'
					value={revision}
					onChange={e => setRevision(e.target.value)}
				/>
			</div>

			<input
				type='file'
				id='imgTop'
				ref={imgPickerTopRef}
				style={{ display: 'none' }}
				accept='.jpg,.png,.jpeg'
				onChange={imgTopHandler}
			/>
			<div className={classes.imgHolder}>
				{previewTopImg && (
					<div className={classes.img}>
						<img src={previewTopImg} alt='Preview' className={classes.img} />
					</div>
				)}
				<div className={classes.img_action}>
					<button type='button' onClick={pickTopImg}>
						Choose Image (Top)
					</button>
				</div>
			</div>
			<input
				type='file'
				id='imgBottom'
				ref={imgPickerBottomRef}
				style={{ display: 'none' }}
				accept='.jpg,.png,.jpeg'
				onChange={imgBottomHandler}
			/>
			<div className={classes.imgHolder}>
				{previewBottomImg && (
					<div className={classes.img}>
						<img src={previewBottomImg} alt='Preview' className={classes.img} />
					</div>
				)}
				<div className={classes.img_action}>
					<button type='button' onClick={pickBottomImg}>
						Choose Image (Bottom)
					</button>
				</div>
			</div>

			<div>
				<label className='mb-1 block text-xs font-medium text-gray-600'>Comment</label>
				<input
					type='text'
					placeholder='Comment'
					className='w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100'
					value={comment}
					onChange={e => setComment(e.target.value)}
				/>
			</div>

			<button
				type='submit'
				className='mt-1 rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700 active:scale-95 transition-all cursor-pointer disabled:opacity-50'
				disabled={isSubmitting}>
				{isSubmitting ? (isEdit ? 'Updating...' : 'Adding...') : isEdit ? 'Update PCB' : 'Add PCB'}
			</button>
		</form>
	)
}

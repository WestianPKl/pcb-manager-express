import { api, transformApiError } from './api'
import { PCBClass } from '~/types/pcb/PCBClass'
import { PCBBomItemsClass } from '~/types/pcb/PCBBomItemsClass'

export type CreatePCBInput = {
	name?: string
	revision?: string
	comment?: string
	verified?: boolean
	topUrl?: File | string
	bottomUrl?: File | string
}

export type UpdatePCBInput = Partial<CreatePCBInput>

export type CreatePCBBomItemsInput = {
	pcbId?: number
	inventoryId?: number
	qtyPerBoard?: number
	designators?: string
	valueSpec?: string
	allowSubstitute?: boolean
	comment?: string
}

export type UpdatePCBBomItemsInput = Partial<CreatePCBBomItemsInput>

type ApiResponse<T> = {
	data: T
}

export const pcbApi = api.injectEndpoints({
	endpoints: build => ({
		getPCBs: build.query<PCBClass[], any>({
			query: body => ({
				url: 'pcb/pcbs',
				method: 'POST',
				body,
			}),
			transformResponse: (response: ApiResponse<PCBClass[]>) => response.data,
			transformErrorResponse: transformApiError,
			providesTags: ['PCB'],
		}),

		getPCB: build.query<PCBClass, number>({
			query: id => ({
				url: `pcb/pcb/${id}`,
				method: 'GET',
			}),
			transformResponse: (response: ApiResponse<PCBClass>) => response.data,
			transformErrorResponse: transformApiError,
			providesTags: ['PCB'],
		}),

		createPCB: build.mutation<PCBClass, CreatePCBInput>({
			query: body => ({
				url: 'pcb/pcb',
				method: 'POST',
				body,
			}),
			transformResponse: (response: ApiResponse<PCBClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['PCB'],
		}),

		updatePCB: build.mutation<PCBClass, { body: UpdatePCBInput; id: number }>({
			query: ({ body, id }) => ({
				url: `pcb/pcb/${id}`,
				method: 'PUT',
				body,
			}),
			transformResponse: (response: ApiResponse<PCBClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['PCB'],
		}),

		deletePCB: build.mutation<PCBClass, number>({
			query: id => ({
				url: `pcb/pcb/${id}`,
				method: 'DELETE',
			}),
			transformResponse: (response: ApiResponse<PCBClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['PCB'],
		}),

		getPCBBomItems: build.query<PCBBomItemsClass[], any>({
			query: body => ({
				url: 'pcb/pcb-bom-items',
				method: 'POST',
				body,
			}),
			transformResponse: (response: ApiResponse<PCBBomItemsClass[]>) => response.data,
			transformErrorResponse: transformApiError,
			providesTags: ['PCBBomItems'],
		}),

		getPCBBomItem: build.query<PCBBomItemsClass, number>({
			query: id => ({
				url: `pcb/pcb-bom-item/${id}`,
				method: 'GET',
			}),
			transformResponse: (response: ApiResponse<PCBBomItemsClass>) => response.data,
			transformErrorResponse: transformApiError,
			providesTags: ['PCBBomItems'],
		}),

		createPCBBomItem: build.mutation<PCBBomItemsClass, CreatePCBBomItemsInput>({
			query: body => ({
				url: 'pcb/pcb-bom-item',
				method: 'POST',
				body,
			}),
			transformResponse: (response: ApiResponse<PCBBomItemsClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['PCBBomItems'],
		}),

		updatePCBBomItem: build.mutation<PCBBomItemsClass, { body: UpdatePCBBomItemsInput; id: number }>({
			query: ({ body, id }) => ({
				url: `pcb/pcb-bom-item/${id}`,
				method: 'PUT',
				body,
			}),
			transformResponse: (response: ApiResponse<PCBBomItemsClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['PCBBomItems'],
		}),

		deletePCBBomItem: build.mutation<PCBBomItemsClass, number>({
			query: id => ({
				url: `pcb/pcb-bom-item/${id}`,
				method: 'DELETE',
			}),
			transformResponse: (response: ApiResponse<PCBBomItemsClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['PCBBomItems'],
		}),

	}),
})

export const {
	useGetPCBsQuery,
	useGetPCBQuery,
	useCreatePCBMutation,
	useUpdatePCBMutation,
	useDeletePCBMutation,
	useGetPCBBomItemsQuery,
	useGetPCBBomItemQuery,
	useCreatePCBBomItemMutation,
	useUpdatePCBBomItemMutation,
	useDeletePCBBomItemMutation,
} = pcbApi

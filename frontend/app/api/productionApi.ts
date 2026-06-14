import { api, transformApiError } from './api'
import { ProductionOrdersClass } from '~/types/production/ProductionOrdersClass'
import { ProductionOrderItemsClass } from '~/types/production/ProductionOrderItemsClass'

export type ProductionOrdersStatus =
	| 'planned'
	| 'ready'
	| 'reserved'
	| 'in_assembly'
	| 'produced'
	| 'cancelled'
	| undefined

export type CreateProductionOrdersInput = {
	pcbId?: number
	quantity?: number
	status?: ProductionOrdersStatus
}

export type UpdateProductionOrdersInput = Partial<CreateProductionOrdersInput>

export type CreateProductionOrderItemsInput = {
	productionOrderId?: number
	inventoryId?: number
	qtyPerBoard?: number
	requiredQtyTotal?: number
	consumedQty?: number
	allowSubstitute?: boolean
	designators?: string
	status?: 'ok' | 'low' | 'missing' | undefined
}

export type UpdateProductionOrderItemsInput = Partial<CreateProductionOrderItemsInput>

type ApiResponse<T> = {
	data: T
}

export const productionApi = api.injectEndpoints({
	endpoints: build => ({
		getProductionOrders: build.query<ProductionOrdersClass[], any>({
			query: body => ({
				url: 'production/production-orders',
				method: 'POST',
				body,
			}),
			transformResponse: (response: ApiResponse<ProductionOrdersClass[]>) => response.data,
			transformErrorResponse: transformApiError,
			providesTags: ['ProductionOrders'],
		}),

		getProductionOrder: build.query<ProductionOrdersClass, number>({
			query: id => ({
				url: `production/production-order/${id}`,
				method: 'GET',
			}),
			transformResponse: (response: ApiResponse<ProductionOrdersClass>) => response.data,
			transformErrorResponse: transformApiError,
			providesTags: ['ProductionOrders'],
		}),

		createProductionOrder: build.mutation<ProductionOrdersClass, CreateProductionOrdersInput>({
			query: body => ({
				url: 'production/production-order',
				method: 'POST',
				body,
			}),
			transformResponse: (response: ApiResponse<ProductionOrdersClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['ProductionOrders'],
		}),

		updateProductionOrder: build.mutation<ProductionOrdersClass, { body: UpdateProductionOrdersInput; id: number }>({
			query: ({ body, id }) => ({
				url: `production/production-order/${id}`,
				method: 'PUT',
				body,
			}),
			transformResponse: (response: ApiResponse<ProductionOrdersClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['ProductionOrders'],
		}),

		deleteProductionOrder: build.mutation<ProductionOrdersClass, number>({
			query: id => ({
				url: `production/production-order/${id}`,
				method: 'DELETE',
			}),
			transformResponse: (response: ApiResponse<ProductionOrdersClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['ProductionOrders'],
		}),

		getProductionOrderItems: build.query<ProductionOrderItemsClass[], any>({
			query: body => ({
				url: 'production/production-order-items',
				method: 'POST',
				body,
			}),
			transformResponse: (response: ApiResponse<ProductionOrderItemsClass[]>) => response.data,
			transformErrorResponse: transformApiError,
			providesTags: ['ProductionOrderItems'],
		}),

		getProductionOrderItem: build.query<ProductionOrderItemsClass, number>({
			query: id => ({
				url: `production/production-order-item/${id}`,
				method: 'GET',
			}),
			transformResponse: (response: ApiResponse<ProductionOrderItemsClass>) => response.data,
			transformErrorResponse: transformApiError,
			providesTags: ['ProductionOrderItems'],
		}),

		createProductionOrderItem: build.mutation<ProductionOrderItemsClass, CreateProductionOrderItemsInput>({
			query: body => ({
				url: 'production/production-order-item',
				method: 'POST',
				body,
			}),
			transformResponse: (response: ApiResponse<ProductionOrderItemsClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['ProductionOrderItems'],
		}),

		updateProductionOrderItem: build.mutation<
			ProductionOrderItemsClass,
			{ body: UpdateProductionOrderItemsInput; id: number }
		>({
			query: ({ body, id }) => ({
				url: `production/production-order-item/${id}`,
				method: 'PUT',
				body,
			}),
			transformResponse: (response: ApiResponse<ProductionOrderItemsClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['ProductionOrderItems'],
		}),

		deleteProductionOrderItem: build.mutation<ProductionOrderItemsClass, number>({
			query: id => ({
				url: `production/production-order-item/${id}`,
				method: 'DELETE',
			}),
			transformResponse: (response: ApiResponse<ProductionOrderItemsClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['ProductionOrderItems'],
		}),

	}),
})

export const {
	useGetProductionOrdersQuery,
	useGetProductionOrderQuery,
	useCreateProductionOrderMutation,
	useUpdateProductionOrderMutation,
	useDeleteProductionOrderMutation,
	useGetProductionOrderItemsQuery,
	useGetProductionOrderItemQuery,
	useCreateProductionOrderItemMutation,
	useUpdateProductionOrderItemMutation,
	useDeleteProductionOrderItemMutation,
} = productionApi

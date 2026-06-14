import { api, transformApiError } from './api'
import { InventoryClass } from '~/types/inventory/InventoryClass'
import { InventoryTypeClass } from '~/types/inventory/InventoryTypeClass'
import { InventoryShopClass } from '~/types/inventory/InventoryShopClass'
import { InventorySurfaceMountClass } from '~/types/inventory/InventorySurfaceMountClass'
import { InventoryPackageClass } from '~/types/inventory/InventoryPackageClass'

export type InventoryStockReason = 'initial' | 'purchase' | 'production' | 'correction' | 'adjustment' | undefined

export type CreateInventoryPackageInput = {
	name?: string
}

export type UpdateInventoryPackageInput = Partial<CreateInventoryPackageInput>

export type CreateInventoryShopInput = {
	name?: string
}

export type UpdateInventoryShopInput = Partial<CreateInventoryShopInput>

export type CreateInventorySurfaceMountInput = {
	name?: string
}

export type UpdateInventorySurfaceMountInput = Partial<CreateInventorySurfaceMountInput>

export type CreateInventoryTypeInput = {
	name?: string
}

export type UpdateInventoryTypeInput = Partial<CreateInventoryTypeInput>

export type CreateInventoryInput = {
	name?: string
	manufacturerNumber?: string
	parameters?: string
	lowThreshold?: number
	comment?: string
	inventoryTypeId?: number
	inventoryPackageId?: number
	inventorySurfaceMountId?: number
	inventoryShopId?: number
}

export type UpdateInventoryInput = Partial<CreateInventoryInput>

export type CreateInventoryStockSetInput = {
	inventoryId?: number
	quantity?: number
	note?: string
	reason?: InventoryStockReason
}

export type UpdateInventoryStockSetInput = Partial<CreateInventoryStockSetInput>

export type CreateInventoryStockAdjustInput = {
	inventoryId?: number
	delta?: number
	note?: string
	reason?: InventoryStockReason
}

export type UpdateInventoryStockAdjustInput = Partial<CreateInventoryStockAdjustInput>

type ApiResponse<T> = {
	data: T
}

export const inventoryApi = api.injectEndpoints({
	endpoints: build => ({
		getInventories: build.query<InventoryClass[], any>({
			query: body => ({
				url: 'inventory/inventories',
				method: 'POST',
				body,
			}),
			transformResponse: (response: ApiResponse<InventoryClass[]>) => response.data,
			transformErrorResponse: transformApiError,
			providesTags: ['Inventory'],
		}),

		getInventory: build.query<InventoryClass, number>({
			query: id => ({
				url: `inventory/inventory/${id}`,
				method: 'GET',
			}),
			transformResponse: (response: ApiResponse<InventoryClass>) => response.data,
			transformErrorResponse: transformApiError,
			providesTags: ['Inventory'],
		}),

		createInventory: build.mutation<InventoryClass, CreateInventoryInput>({
			query: body => ({
				url: 'inventory/inventory',
				method: 'POST',
				body,
			}),
			transformResponse: (response: ApiResponse<InventoryClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['Inventory'],
		}),

		updateInventory: build.mutation<InventoryClass, { body: UpdateInventoryInput; id: number }>({
			query: ({ body, id }) => ({
				url: `inventory/inventory/${id}`,
				method: 'PUT',
				body,
			}),
			transformResponse: (response: ApiResponse<InventoryClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['Inventory'],
		}),

		deleteInventory: build.mutation<InventoryClass, number>({
			query: id => ({
				url: `inventory/inventory/${id}`,
				method: 'DELETE',
			}),
			transformResponse: (response: ApiResponse<InventoryClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['Inventory'],
		}),

		getInventoryTypes: build.query<InventoryTypeClass[], any>({
			query: body => ({
				url: 'inventory/inventory-types',
				method: 'POST',
				body,
			}),
			transformResponse: (response: ApiResponse<InventoryTypeClass[]>) => response.data,
			transformErrorResponse: transformApiError,
			providesTags: ['InventoryType'],
		}),

		getInventoryType: build.query<InventoryTypeClass, number>({
			query: id => ({
				url: `inventory/inventory-type/${id}`,
				method: 'GET',
			}),
			transformResponse: (response: ApiResponse<InventoryTypeClass>) => response.data,
			transformErrorResponse: transformApiError,
			providesTags: ['InventoryType'],
		}),

		createInventoryType: build.mutation<InventoryTypeClass, CreateInventoryTypeInput>({
			query: body => ({
				url: 'inventory/inventory-type',
				method: 'POST',
				body,
			}),
			transformResponse: (response: ApiResponse<InventoryTypeClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['InventoryType'],
		}),

		updateInventoryType: build.mutation<InventoryTypeClass, { body: UpdateInventoryTypeInput; id: number }>({
			query: ({ body, id }) => ({
				url: `inventory/inventory-type/${id}`,
				method: 'PUT',
				body,
			}),
			transformResponse: (response: ApiResponse<InventoryTypeClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['InventoryType'],
		}),

		deleteInventoryType: build.mutation<InventoryTypeClass, number>({
			query: id => ({
				url: `inventory/inventory-type/${id}`,
				method: 'DELETE',
			}),
			transformResponse: (response: ApiResponse<InventoryTypeClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['InventoryType'],
		}),

		getInventoryPackages: build.query<InventoryPackageClass[], any>({
			query: body => ({
				url: 'inventory/inventory-packages',
				method: 'POST',
				body,
			}),
			transformResponse: (response: ApiResponse<InventoryPackageClass[]>) => response.data,
			transformErrorResponse: transformApiError,
			providesTags: ['InventoryPackage'],
		}),

		getInventoryPackage: build.query<InventoryPackageClass, number>({
			query: id => ({
				url: `inventory/inventory-package/${id}`,
				method: 'GET',
			}),
			transformResponse: (response: ApiResponse<InventoryPackageClass>) => response.data,
			transformErrorResponse: transformApiError,
			providesTags: ['InventoryPackage'],
		}),

		createInventoryPackage: build.mutation<InventoryPackageClass, CreateInventoryPackageInput>({
			query: body => ({
				url: 'inventory/inventory-package',
				method: 'POST',
				body,
			}),
			transformResponse: (response: ApiResponse<InventoryPackageClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['InventoryPackage'],
		}),

		updateInventoryPackage: build.mutation<InventoryPackageClass, { body: UpdateInventoryPackageInput; id: number }>({
			query: ({ body, id }) => ({
				url: `inventory/inventory-package/${id}`,
				method: 'PUT',
				body,
			}),
			transformResponse: (response: ApiResponse<InventoryPackageClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['InventoryPackage'],
		}),

		deleteInventoryPackage: build.mutation<InventoryPackageClass, number>({
			query: id => ({
				url: `inventory/inventory-package/${id}`,
				method: 'DELETE',
			}),
			transformResponse: (response: ApiResponse<InventoryPackageClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['InventoryPackage'],
		}),

		getInventoryShops: build.query<InventoryShopClass[], any>({
			query: body => ({
				url: 'inventory/inventory-shops',
				method: 'POST',
				body,
			}),
			transformResponse: (response: ApiResponse<InventoryShopClass[]>) => response.data,
			transformErrorResponse: transformApiError,
			providesTags: ['InventoryShop'],
		}),

		getInventoryShop: build.query<InventoryShopClass, number>({
			query: id => ({
				url: `inventory/inventory-shop/${id}`,
				method: 'GET',
			}),
			transformResponse: (response: ApiResponse<InventoryShopClass>) => response.data,
			transformErrorResponse: transformApiError,
			providesTags: ['InventoryShop'],
		}),

		createInventoryShop: build.mutation<InventoryShopClass, CreateInventoryShopInput>({
			query: body => ({
				url: 'inventory/inventory-shop',
				method: 'POST',
				body,
			}),
			transformResponse: (response: ApiResponse<InventoryShopClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['InventoryShop'],
		}),

		updateInventoryShop: build.mutation<InventoryShopClass, { body: UpdateInventoryShopInput; id: number }>({
			query: ({ body, id }) => ({
				url: `inventory/inventory-shop/${id}`,
				method: 'PUT',
				body,
			}),
			transformResponse: (response: ApiResponse<InventoryShopClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['InventoryShop'],
		}),

		deleteInventoryShop: build.mutation<InventoryShopClass, number>({
			query: id => ({
				url: `inventory/inventory-shop/${id}`,
				method: 'DELETE',
			}),
			transformResponse: (response: ApiResponse<InventoryShopClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['InventoryShop'],
		}),

		getInventorySurfaceMounts: build.query<InventorySurfaceMountClass[], any>({
			query: body => ({
				url: 'inventory/inventory-surface-mounts',
				method: 'POST',
				body,
			}),
			transformResponse: (response: ApiResponse<InventorySurfaceMountClass[]>) => response.data,
			transformErrorResponse: transformApiError,
			providesTags: ['InventorySurfaceMount'],
		}),

		getInventorySurfaceMount: build.query<InventorySurfaceMountClass, number>({
			query: id => ({
				url: `inventory/inventory-surface-mount/${id}`,
				method: 'GET',
			}),
			transformResponse: (response: ApiResponse<InventorySurfaceMountClass>) => response.data,
			transformErrorResponse: transformApiError,
			providesTags: ['InventorySurfaceMount'],
		}),

		createInventorySurfaceMount: build.mutation<InventorySurfaceMountClass, CreateInventorySurfaceMountInput>({
			query: body => ({
				url: 'inventory/inventory-surface-mount',
				method: 'POST',
				body,
			}),
			transformResponse: (response: ApiResponse<InventorySurfaceMountClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['InventorySurfaceMount'],
		}),

		updateInventorySurfaceMount: build.mutation<
			InventorySurfaceMountClass,
			{ body: UpdateInventorySurfaceMountInput; id: number }
		>({
			query: ({ body, id }) => ({
				url: `inventory/inventory-surface-mount/${id}`,
				method: 'PUT',
				body,
			}),
			transformResponse: (response: ApiResponse<InventorySurfaceMountClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['InventorySurfaceMount'],
		}),

		deleteInventorySurfaceMount: build.mutation<InventorySurfaceMountClass, number>({
			query: id => ({
				url: `inventory/inventory-surface-mount/${id}`,
				method: 'DELETE',
			}),
			transformResponse: (response: ApiResponse<InventorySurfaceMountClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['InventorySurfaceMount'],
		}),

		setInventoryStock: build.mutation<InventoryClass, CreateInventoryStockSetInput>({
			query: body => ({
				url: `api/inventory/inventory/${body.inventoryId}/stock`,
				method: 'PUT',
				body,
			}),
			transformResponse: (response: ApiResponse<InventoryClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['Inventory'],
		}),

		adjustInventoryStock: build.mutation<InventoryClass, CreateInventoryStockAdjustInput>({
			query: body => ({
				url: `api/inventory/inventory/${body.inventoryId}/stock/adjust`,
				method: 'PUT',
				body,
			}),
			transformResponse: (response: ApiResponse<InventoryClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['Inventory'],
		}),

	}),
})

export const {
	useGetInventoriesQuery,
	useGetInventoryQuery,
	useCreateInventoryMutation,
	useUpdateInventoryMutation,
	useDeleteInventoryMutation,
	useGetInventoryTypesQuery,
	useGetInventoryTypeQuery,
	useCreateInventoryTypeMutation,
	useUpdateInventoryTypeMutation,
	useDeleteInventoryTypeMutation,
	useGetInventoryPackagesQuery,
	useGetInventoryPackageQuery,
	useCreateInventoryPackageMutation,
	useUpdateInventoryPackageMutation,
	useDeleteInventoryPackageMutation,
	useGetInventoryShopsQuery,
	useGetInventoryShopQuery,
	useCreateInventoryShopMutation,
	useUpdateInventoryShopMutation,
	useDeleteInventoryShopMutation,
	useGetInventorySurfaceMountsQuery,
	useGetInventorySurfaceMountQuery,
	useCreateInventorySurfaceMountMutation,
	useUpdateInventorySurfaceMountMutation,
	useDeleteInventorySurfaceMountMutation,
	useSetInventoryStockMutation,
	useAdjustInventoryStockMutation,
} = inventoryApi

import { api, transformApiError } from './api'
import { DeviceClass } from '~/types/device/DeviceClass'

export type CreateDeviceInput = {
	name?: string
	description?: string
	serialNumber?: string
	pcbId?: number
}

export type UpdateDeviceInput = Partial<CreateDeviceInput>

type ApiResponse<T> = {
	data: T
}

export const deviceApi = api.injectEndpoints({
	endpoints: build => ({
		getDevices: build.query<DeviceClass[], any>({
			query: body => ({
				url: 'device/devices',
				method: 'POST',
				body,
			}),
			transformResponse: (response: ApiResponse<DeviceClass[]>) => response.data,
			transformErrorResponse: transformApiError,
			providesTags: ['Device'],
		}),

		getDevice: build.query<DeviceClass, number>({
			query: id => ({
				url: `device/device/${id}`,
				method: 'GET',
			}),
			transformResponse: (response: ApiResponse<DeviceClass>) => response.data,
			transformErrorResponse: transformApiError,
			providesTags: ['Device'],
		}),

		createDevice: build.mutation<DeviceClass, CreateDeviceInput>({
			query: body => ({
				url: 'device/device',
				method: 'POST',
				body,
			}),
			transformResponse: (response: ApiResponse<DeviceClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['Device'],
		}),

		updateDevice: build.mutation<DeviceClass, { body: UpdateDeviceInput; id: number }>({
			query: ({ body, id }) => ({
				url: `device/device/${id}`,
				method: 'PUT',
				body,
			}),
			transformResponse: (response: ApiResponse<DeviceClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['Device'],
		}),

		deleteDevice: build.mutation<DeviceClass, number>({
			query: id => ({
				url: `device/device/${id}`,
				method: 'DELETE',
			}),
			transformResponse: (response: ApiResponse<DeviceClass>) => response.data,
			transformErrorResponse: transformApiError,
			invalidatesTags: ['Device'],
		}),

	}),
})

export const {
	useGetDevicesQuery,
	useGetDeviceQuery,
	useCreateDeviceMutation,
	useUpdateDeviceMutation,
	useDeleteDeviceMutation,
} = deviceApi

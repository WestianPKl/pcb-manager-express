import { Server } from 'socket.io'

let io = null

export function initSocket(server) {
	const frontendOrigin =
		process.env.NODE_ENV === 'production'
			? process.env.FRONTEND_ORIGIN_PROD
			: process.env.FRONTEND_ORIGIN_DEV

	io = new Server(server, {
		cors: {
			origin: frontendOrigin?.split(',') || [
				'http://localhost:5173',
				'http://localhost:5174',
			],
		},
	})
	return io
}

export function getIo() {
	return io
}

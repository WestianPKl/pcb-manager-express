# PCB Manager

A full-stack web application for managing PCB production, electronic component inventory, and device tracking. Built with Express.js and React.

## Features

- **Inventory management** — track components, stock levels, movements, suppliers, packages, and surface-mount types
- **PCB catalog** — store PCB designs with top/bottom images and Bill of Materials (BOM)
- **Production orders** — create orders, verify stock availability, and execute production runs that deduct inventory automatically
- **Device registry** — register manufactured devices, generate signed QR codes for identification
- **User management** — role-based access control (RBAC) with per-functionality and per-access-level permissions
- **Real-time updates** — WebSocket notifications via Socket.io
- **IoT integration** — send commands to devices via MQTT broker
- **Email notifications** — password reset flow via Gmail

## Tech Stack

### Backend
| | |
|---|---|
| Runtime | Node.js 18+ |
| Framework | Express.js 5 (ES Modules) |
| Database | MySQL 8 + Sequelize ORM 6 |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Real-time | Socket.io 4 |
| IoT | MQTT 5 |
| Email | Nodemailer (Gmail App Password) |
| File handling | Multer + Sharp |
| PDF / screenshots | Puppeteer |
| Exports | ExcelJS |
| Validation | express-validator |

### Frontend
| | |
|---|---|
| Framework | React 19 + React Router 7 |
| Language | TypeScript 5 |
| State / API | Redux Toolkit + RTK Query |
| Styling | Tailwind CSS 4 |
| Charts | Recharts |
| Drag & drop | @dnd-kit |
| Icons | Material Design Icons |
| Build tool | Vite |

## Project Structure

```
pcb-manager-express/
├── backend/
│   ├── server/
│   │   ├── api/
│   │   │   ├── controller/     # Business logic
│   │   │   ├── routes/         # Express route definitions
│   │   │   └── model/          # Sequelize models
│   │   ├── middleware/         # JWT validation, Socket.io, file upload
│   │   ├── libs/               # JWT helpers, QR token signing
│   │   ├── util/               # DB config, mailer, response helpers
│   │   └── bin/www.js          # Server entry point
│   ├── uploads/                # Uploaded files (gitignored)
│   ├── docs/                   # DB schema, Postman collection
│   └── .env.example
└── frontend/
    ├── app/
    │   ├── api/                # RTK Query API clients
    │   ├── routes/             # Page components
    │   ├── components/         # Reusable UI components
    │   ├── stores/             # Redux store & slices
    │   ├── socket/             # Socket.io client
    │   └── types/              # TypeScript types
    └── .env.example
```

## Getting Started

### Prerequisites

- Node.js 18+
- MySQL 8.0+
- MQTT broker (e.g. Mosquitto) — optional, only needed for device control
- pnpm (recommended) or npm

### 1. Clone the repository

```bash
git clone <repo-url>
cd pcb-manager-express
```

### 2. Configure environment variables

**Backend:**
```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` and fill in the required values (see [Environment Variables](#environment-variables)).

**Frontend:**
```bash
cp frontend/.env.example frontend/.env.development
```

### 3. Set up the database

Create a MySQL database and import the schema:

```bash
mysql -u root -p < backend/docs/db.sql
```

### 4. Install dependencies

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 5. Run in development mode

**Backend** (port 3001):
```bash
cd backend
npm run dev
```

**Frontend** (port 5173):
```bash
cd frontend
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Running in production

**Backend:**
```bash
cd backend
npm run prod
```

**Frontend — build and serve:**
```bash
cd frontend
npm run build
npm start
```

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description |
|---|---|
| `PORT_DEV` / `PORT_PROD` | HTTP server port |
| `IP_DEV` / `IP_PROD` | Server bind address |
| `DB_DEV` / `DB_PROD` | MySQL database name |
| `DBUSER_DEV` / `DBUSER_PROD` | MySQL username |
| `DBPASSWORD_DEV` / `DBPASSWORD_PROD` | MySQL password |
| `DBHOST_DEV` / `DBHOST_PROD` | MySQL host |
| `FRONTEND_URL_DEV` / `FRONTEND_URL_PROD` | Frontend origin URL (CORS) |
| `FRONTEND_ORIGIN_DEV` / `FRONTEND_ORIGIN_PROD` | Allowed CORS origins (comma-separated) |
| `MQTT_URL_DEV` / `MQTT_URL_PROD` | MQTT broker URL (e.g. `mqtt://localhost:1883`) |
| `MQTT_USER_DEV` / `MQTT_USER_PROD` | MQTT username |
| `MQTT_PASS_DEV` / `MQTT_PASS_PROD` | MQTT password |
| `TOKEN` | JWT signing secret |
| `TOKEN_SECRET_PERMISSION` | Secret for permission tokens |
| `QR_TOKEN_PRIVATE_KEY` | Private key for signing device QR codes |
| `GMAIL_USER` | Gmail address for sending emails |
| `GMAIL_PASSWORD` | Gmail App Password |

### Frontend (`frontend/.env.development` / `.env.production`)

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL (e.g. `http://localhost:3001`) |

## API Overview

| Module | Base path | Description |
|---|---|---|
| User | `/api/user` | Auth, profile, user CRUD, password reset |
| Inventory | `/api/inventory` | Components, stock, types, packages, shops |
| PCB | `/api/pcb` | PCB catalog, BOM items |
| Production | `/api/production` | Orders, order items, produce & recheck |
| Device | `/api/device` | Device registry, QR code generation |
| Admin | `/api/admin` | Permissions, functionalities, access levels |

A full Postman collection is available at [`backend/docs/PCB_Manager.postman_collection.json`](backend/docs/PCB_Manager.postman_collection.json).

## Permissions (RBAC)

Access is controlled per **functionality** (e.g. `inventory`, `pcb`, `production`, `devices`, `users`, `admin`) and **access level** (e.g. `READ`, `WRITE`, `DELETE`). Permissions are assigned per user in the Admin panel and validated by the `permissionCheck` middleware on every protected route.

## QR Codes

Each registered device can have a signed QR code generated. The payload (serial number, PCB revision, HW version, setup secret) is signed with a private key configured in `QR_TOKEN_PRIVATE_KEY`. This allows offline verification of device authenticity.

## License

MIT

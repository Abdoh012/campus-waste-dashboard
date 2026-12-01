# Campus Waste Dashboard

A smart waste management dashboard for university campuses, featuring real-time bin monitoring, station tracking, and analytics.

## Versions

### [V1](./V1) — Modern Full-Stack (React + Node.js)
- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS
- **Backend**: Node.js + Express + MongoDB
- **Features**: Real-time dashboard, interactive campus map, bin fill-level tracking, multi-language support (EN/AR), dark/light theme, report export
- **Status**: Active development

### [V2](./V2) — Legacy PHP Version
- **Stack**: PHP + MySQL
- **Features**: Basic dashboard, bin management, station tracking
- **Status**: Legacy — kept for reference

## Documentation

- [Competition Forms](./docs) — Arabic PDF documents for the university waste management competition

## Quick Start

### V1 (Recommended)
```bash
cd V1

# Backend
cd backend
cp .env.example .env
npm install
npm run dev

# Frontend (in separate terminal)
cd ../frontend
cp .env.example .env
npm install
npm run dev
```

### V2 (Legacy)
```bash
cd V2
# Configure config/database.php with your MySQL credentials
# Import database.sql into MySQL
# Serve with PHP (e.g., `php -S localhost:8000`)
```

## Repository Structure

```
campus-waste-dashboard/
├── V1/                    # Modern React + Node.js version
│   ├── frontend/          # React + TypeScript + Vite
│   └── backend/           # Node.js + Express + MongoDB
├── V2/                    # Legacy PHP + MySQL version
├── docs/                  # Competition documents (PDF)
└── README.md              # This file
```

## License

MIT License — feel free to use for educational purposes.
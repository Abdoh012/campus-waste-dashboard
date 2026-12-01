# Campus Waste Dashboard — Legacy PHP Version (V2)

This branch contains the **legacy PHP + MySQL version** of the Campus Waste Dashboard.

## Stack
- **Backend**: PHP 8+
- **Database**: MySQL
- **Frontend**: Vanilla JS + CSS

## Structure
```
legacy/v2 branch
├── index.php           # Main entry point
├── config/database.php # Database configuration
├── database.sql        # Database schema
├── includes/helpers.php# Helper functions
└── assets/
    ├── css/style.css
    └── js/app.js
```

## Setup
1. Configure `config/database.php` with your MySQL credentials
2. Import `database.sql` into MySQL
3. Serve with PHP: `php -S localhost:8000`

## Modern Version
For the active **React + Node.js (V1)** version, see the [`main` branch](../main).

## License
MIT License
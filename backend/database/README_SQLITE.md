## SQLite database (local dev)

This project now uses **SQLite** by default via SQLAlchemy.

- **DB file**: `backend/database/learnpulse.sqlite3`
- **Table creation**: automatic on backend startup (`Base.metadata.create_all(...)`)

### Reset database (optional)

1. Stop the backend.
2. Delete the DB file: `backend/database/learnpulse.sqlite3`
3. Start the backend again to recreate tables.


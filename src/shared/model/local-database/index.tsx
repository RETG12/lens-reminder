import { open } from '@op-engineering/op-sqlite';

export const db = open({
    name: 'LensesDatabase',
    location: 'default',
});

db.execute(`
    CREATE TABLE IF NOT EXISTS lenses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        days INTEGER NOT NULL
    );
`);

db.execute(`
    CREATE TABLE IF NOT EXISTS lens_usage (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        lensId INTEGER NOT NULL,
        startDate TEXT NOT NULL,
        endDate TEXT,
    FOREIGN KEY (lensId) REFERENCES lenses(id)
);
    CREATE INDEX IF NOT EXISTS idx_lens_usage_lensId ON lens_usage(lensId);
`);

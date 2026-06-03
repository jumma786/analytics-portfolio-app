import postgres from "postgres";

let sql: postgres.Sql | null = null;

export function getDb() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL is not set. Add it to enable waitlist persistence.");
  }

  if (!sql) {
    sql = postgres(connectionString, {
      ssl: "require",
      max: 1,
      prepare: false,
    });
  }

  return sql;
}
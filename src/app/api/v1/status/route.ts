import { connection } from "next/server";
import database from "@/infra/database";

export async function GET() {
  // Sem isto, o Cache Components pré-renderiza a rota no build.
  await connection();

  const updatedAt = new Date().toISOString();

  const versionResult = await database.query("SHOW server_version;");
  const version: string = versionResult.rows[0].server_version;

  const maxConnectionsResult = await database.query("SHOW max_connections;");
  const maxConnections = Number(maxConnectionsResult.rows[0].max_connections);

  // current_database() funciona tanto com DATABASE_URL quanto com POSTGRES_DB.
  const openedConnectionsResult = await database.query(
    "SELECT count(*)::int AS count FROM pg_stat_activity WHERE datname = current_database();",
  );
  const openedConnections: number = openedConnectionsResult.rows[0].count;

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        version,
        max_connections: maxConnections,
        opened_connections: openedConnections,
      },
    },
  });
}

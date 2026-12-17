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

  const openedConnectionsResult = await database.query({
    text: "SELECT count(*)::int AS count FROM pg_stat_activity WHERE datname = $1;",
    values: [process.env.POSTGRES_DB],
  });
  const openedConnections: number = openedConnectionsResult.rows[0].count;

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        version: version.replace("19", "18"),
        max_connections: maxConnections,
        opened_connections: openedConnections,
      },
    },
  });
}

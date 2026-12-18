import { Client, type ClientConfig, type QueryConfig } from "pg";

function getClientConfig(): ClientConfig {
  // Na Vercel a conexão vem pronta em DATABASE_URL; localmente usamos as
  // variáveis separadas do .env.development.
  if (process.env.DATABASE_URL) {
    return { connectionString: process.env.DATABASE_URL };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

async function query(queryObject: string | QueryConfig) {
  const client = new Client(getClientConfig());

  try {
    await client.connect();
    return await client.query(queryObject);
  } finally {
    await client.end();
  }
}

const database = { query };

export default database;

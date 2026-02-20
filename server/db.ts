import pg from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from '@shared/schema';

const { Pool } = pg;

// Validación de variable de entorno
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL no está definida en las variables de entorno");
}

// Configuración del Pool compatible con Supabase (incluyendo Session/Transaction Pooler)
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { 
    rejectUnauthorized: false 
  },
  // Recomendado para poolers como PgBouncer
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 20000,
});

// Prueba de conexión inicial
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error("Error crítico: No se pudo conectar a la base de datos de Supabase:", err.message);
  } else {
    console.log("Conexión a la base de datos (Supabase) establecida correctamente:", res.rows[0].now);
  }
});

export const db = drizzle(pool, { schema });

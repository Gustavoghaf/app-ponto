

const usandoPostgres = !!process.env.DATABASE_URL;

const impl = usandoPostgres
  ? require('./lib/db-postgres')
  : require('./lib/db-json');

if (usandoPostgres) {
  console.log('[db] Usando Postgres (Supabase) via DATABASE_URL');
} else {
  console.log('[db] Usando banco local em data/db.json (defina DATABASE_URL no .env para usar Postgres)');
}

module.exports = impl;

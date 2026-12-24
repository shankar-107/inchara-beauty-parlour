// Reads settings from environment variables and stops early if one is missing.
function required(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name} (see .env.example)`);
  return value;
}

export const config = {
  databaseUrl: required('DATABASE_URL'),
  clientOrigins: required('CLIENT_ORIGIN')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean),
  port: Number(process.env.PORT) || 4000,
};

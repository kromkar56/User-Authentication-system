// Runs a local MongoDB that keeps its data in server/data/db.
// The mongod binary is the one mongodb-memory-server already downloaded,
// so you do not need to install MongoDB separately.
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const { MongoBinary } = require('mongodb-memory-server-core');

const PORT = process.env.MONGO_PORT || 27017;
const dataDir = path.join(__dirname, '..', 'data', 'db');

async function main() {
  fs.mkdirSync(dataDir, { recursive: true });
  const binary = await MongoBinary.getPath();

  console.log(`Starting MongoDB on port ${PORT}`);
  console.log(`Data folder: ${dataDir}`);

  const child = spawn(
    binary,
    ['--dbpath', dataDir, '--port', String(PORT), '--bind_ip', '127.0.0.1'],
    { stdio: 'inherit' }
  );

  child.on('error', (err) => {
    console.error('Could not start mongod:', err.message);
    process.exit(1);
  });
  child.on('exit', (code) => process.exit(code || 0));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

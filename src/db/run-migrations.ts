import 'dotenv/config';
import dataSource from './data-source';

async function main() {
  await dataSource.initialize();
  await dataSource.runMigrations();
  await dataSource.destroy();
  console.log('Migrations ran successfully');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

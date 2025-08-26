import { Seeder } from 'sequelize-cli';

export const seederConfig: Seeder = {
  seedersPath: 'src/seeders',
  filePattern: '*.seeder.js',
  logging: console.log,
};
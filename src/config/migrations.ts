import { Sequelize } from 'sequelize';
import path from 'path';

export const migrationConfig = {
  migrations: {
    path: path.join(__dirname, '../migrations'),
    pattern: /\.+js$/,
  },
  storage: 'sequelize',
  storageOptions: {
    sequelize: new Sequelize(process.env.DATABASE_URL, {
      dialect: 'postgres',
    }),
  },
};
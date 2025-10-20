import * as dotenv from 'dotenv';

dotenv.config();
if (!process.env) process.exit(1);

const { PORT, MONGODB_URI } = process.env;
export default () => ({
  port: parseInt(PORT!, 10),
  database: {
    uri: MONGODB_URI,
  },
});

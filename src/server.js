import 'dotenv/config';
import { createApp } from './app.js';

const port = Number(process.env.PORT || 3847);
const app = createApp();

app.listen(port, () => {
  console.log(`Deniz Konağı → http://localhost:${port}/tr`);
  console.log(`Admin → http://localhost:${port}/admin/login`);
});

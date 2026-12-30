import app from "./app.js";
import { env } from "./config/environment.js";

app.listen(env.port, () => {
  console.log(`SONICITY API running on http://localhost:${env.port}`);
});

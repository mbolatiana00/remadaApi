import { createServer } from "http";
import app from "./app/app.js";
const PORT = Number(process.env.PORT ?? 3000);
const server = createServer(app);
server.listen(PORT, () => {
    console.log(`Serveur demarre sur http://localhost:${PORT}`);
});
//# sourceMappingURL=server.js.map
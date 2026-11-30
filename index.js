import config from "./src/config.js";
import Server from "./src/server.js";

new Server(config.PUERTO).start();

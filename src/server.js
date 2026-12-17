import http from "node:http";
import eventStore from "../src/services/eventStore.js";
import router from "./routes/router.js";

const PORT_NUMBER = 3000;

const store = eventStore();
const server = http.createServer((req, res) => {
  router(req,res,store);
});

server.listen(PORT_NUMBER, () => {
  console.log(`Server running at PORT ${PORT_NUMBER}`);
});

import http from "node:http";
import router from "./routes/router.js";

const PORT_NUMBER = 3000;

const server = http.createServer((req, res) => {
  router(req,res);
});

server.listen(PORT_NUMBER, () => {
  console.log(`Server running at PORT ${PORT_NUMBER}`);
});

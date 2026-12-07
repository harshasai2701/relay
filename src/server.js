import http from "node:http";
import eventStore from "../src/services/eventStore.js";

const PORT_NUMBER = 3000;

const store = eventStore();
const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, {
      "content-type": "application/json",
    });
    res.end(
      JSON.stringify({
        status: "healthy",
      }),
    );
    return;
  }

  if (req.method === "POST" && req.url === "/events") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        const parsedData = JSON.parse(body);
        console.log("Body recieved : ", parsedData);
        if (!parsedData.type || !parsedData.payload) {
          res.writeHead(400, {
            "Content-Type": "application/json",
          });

          res.end(
            JSON.stringify({
              message: "type and payload are required",
            }),
          );

          return;
        }

        const event = store.createEvent(parsedData.type, parsedData.payload);

        res.writeHead(201, {"Content-Type": "application/json",});

        res.end(
          JSON.stringify({
            message: "Event Created",
            event,
          }),
        );
      } catch (error) {
        res.writeHead(400, { "content-type": "application/json" });
        res.end(JSON.stringify({ message: "Bad Request" }));
      }
    });
    return;
  }

  res.writeHead(404, { "content-type": "application/json" });
  res.end(JSON.stringify({ message: "Route not found" }));
});

server.listen(PORT_NUMBER, () => {
  console.log(`Server running at PORT ${PORT_NUMBER}`);
});

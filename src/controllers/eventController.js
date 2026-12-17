function eventController(req, res, store) {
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

        res.writeHead(201, { "Content-Type": "application/json" });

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
};

export default eventController;

import http from "node:http";

const PORT_NUMBER = 3000;
const server = http.createServer((req,res)=>{
    if(req.method === "GET" && req.url === "/health"){
        res.writeHead(200,{
            "content-type" : "application/json",
        });

        res.end(JSON.stringify({
            status : "healthy",
            service : "Relay",
        }));

        return;
    }

    res.writeHead(404,{
        "content-type" : "application/json"
    });

    res.end(JSON.stringify({
        error : "Route not found"
    }));
});

server.listen(PORT_NUMBER,()=>{
    console.log(`Sample server running at ${PORT_NUMBER}`);
})
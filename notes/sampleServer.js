import http from "node:http";

const PORT_NUMBER = 3000;
const server = http.createServer((req,res)=>{
    console.log("Method :", req.method);
    console.log("URL :", req.url);
    console.log("Headers :", req.headers);

    res.writeHead(200,{
        "content-type" : "text/plain"
    });

    res.end("Request Received !");
});

server.listen(PORT_NUMBER,()=>{
    console.log(`Sample server running at ${PORT_NUMBER}`);
})
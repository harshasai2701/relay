function healthController(req,res){
    res.writeHead(200, {
      "content-type": "application/json",
    });
    res.end(
      JSON.stringify({
        status: "healthy",
      }),
    );
    return;
};

export default healthController;
const server=require("http")
server.createServer((req,res)=>{
    res.write("Hello, World! This is Day 2 of the challenge.");
    res.end("Goodbye!");
}).listen(8000,()=>{
    console.log("Server is running on http://localhost:8000");
})
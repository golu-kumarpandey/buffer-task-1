const http = require("http") 
const fs = require("fs")
const { error } = require("console")

const server = http.createServer((request,response)=>{
     const url = request.url 
     const method = request.method 
     if (url === "/"){
        response.statusCode = 302 
        response.setHeader("Content-type", "text/html")
        response.end(
          ` 
          <html>
            <form action="/message" method="POST" >
             <label> Name: </label>
             <input type = "text" name="username" />
              <button type="submit">add</button>
            </form>
          </html>
          `

        )
     }else if (url === "/message" && method === "POST"){

        
         const chunkList = []

          request.on("data", (chunk) => {
                chunkList.push(chunk)
          })

          request.on("end", () => {
             const addChunk = Buffer.concat(chunkList)
             const chunkMessage = addChunk.toString()
             const rewValue = chunkMessage.split("=")[1].replaceAll("+", " ")

             fs.writeFile("file.text", rewValue, (err)=>{
                 if(err){
                    console.log("file error saving")
                    response.end("saving with error")
                 }else{
                    console.log("file got saved")
                    response.setHeader("Content-Type", "text/html")
                    response.end(
                        `
                        <h1>File Created!</h1>
                        <p>Content: ${rewValue}</p>
                        <a href="/read-file"> read file </a>
                        <a href="/">Go Back</a>
                        
                        `
                    )
                 }
             })

          })
     }else if (url === "/read-file"){
          fs.readFile("file.text", "utf8", (err,data) => {
              response.setHeader("Content-type", "text/html")
               if(err){
                 response.end(
                    `   
                      <h1>error come while reading the file </h1> 
                    `
                 )
               }else{
                 response.end(
                    `
                        <h1> file reading data ${data} </h1>
                        <a href="/" > Go to home </a>
                    `
                 )
               }
          })
     }
})

server.listen(3000, () => {
    console.log("server is started")
})
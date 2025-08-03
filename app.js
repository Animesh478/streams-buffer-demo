const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  const url = req.url;

  if (url === "/") {
    res.setHeader("content-type", "text/html");

    res.end(`
        <form action="/message" method="post">
            <label>Name:</label>
            <input type="text" name="username"/>
            <button type="submit">Add</button>
        </form>
        `);
  } else {
    if (url === "/message") {
      res.setHeader("content-type", "text/html");
      let dataChunks = [];
      // storing the data chunks into an array
      req.on("data", (chunk) => {
        dataChunks.push(chunk);
      });

      // after all the chunks of data have arrived
      req.on("end", () => {
        let combinedBuffer = Buffer.concat(dataChunks);
        const formData = combinedBuffer.toString();
        const formValues = formData.split("=")[1];

        // writing data to a file
        fs.writeFile("dataFile.txt", formValues, (err) => {
          res.statusCode = 302;
          res.setHeader("Location", "/");
          res.end();
        });
      });
    } else {
      if (url === "/read") {
        // reading data from the file
        fs.readFile("dataFile.txt", (err, data) => {
          const dataFromFile = data.toString();
          res.setHeader("content-type", "text/html");
          res.end(`<h1>${dataFromFile}</h1>`);
        });
      }
    }
  }
});

server.listen(3000, () => {
  console.log("Server is running");
});

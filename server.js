
require("dotenv").config();

const http = require("http");
const fs = require("fs");
const path = require("path");

const VALID_CODE = process.env.VALID_CODE;

function verifyCode(enteredCode) {
    return enteredCode === VALID_CODE;
}

const MIME_TYPES = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "text/javascript",
    ".json": "application/json",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".gif": "image/gif",
    ".svg": "image/svg+xml",
    ".mp3": "audio/mpeg"
};

const server = http.createServer((req, res) => {
    const requestedPath = req.url === "/" ? "/index.html" : req.url;

    const filePath = path.join(
        __dirname,
        requestedPath.split("?")[0]
    );213

    console.log("Requested URL:", req.url);
    console.log("File Path:", filePath);

    fs.readFile(filePath, (error, content) => {
        if (error) {
            res.writeHead(404, {
                "Content-Type": "text/plain"
            });

            res.end("404 - File Not Found");
            return;
        }

        const ext = path.extname(filePath);
        const contentType = MIME_TYPES[ext] || "application/octet-stream";

        res.writeHead(200, {
            "Content-Type": contentType
        });

        res.end(content);
    });
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

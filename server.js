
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

    const parsedUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    const requestedPath = parsedUrl.pathname;

    console.log("Requested URL:", req.url);

    // API: Verify passcode
    if (requestedPath === "/api/verify-code") {

        if (req.method !== "POST") {
            res.writeHead(405, {
                "Content-Type": "application/json",
                "Allow": "POST"
            });

            res.end(JSON.stringify({
                success: false,
                message: "Method Not Allowed"
            }));

            return;
        }

        let body = "";
        let bodyTooLarge = false;

        req.on("data", (chunk) => {
            body += chunk;

            if (body.length > 1024) {
                bodyTooLarge = true;
                res.writeHead(413, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    success: false,
                    message: "Request body too large"
                }));

                req.destroy();
            }
        });

        req.on("end", () => {
            if (bodyTooLarge) return;

            try {
                const data = JSON.parse(body);
                const enteredCode = data.code;

                if (typeof enteredCode !== "string") {
                    res.writeHead(400, {
                        "Content-Type": "application/json"
                    });

                    res.end(JSON.stringify({
                        success: false,
                        message: "Invalid request"
                    }));

                    return;
                }

                const isValid = verifyCode(enteredCode);

                res.writeHead(200, {
                    "Content-Type": "application/json",
                    "Cache-Control": "no-store"
                });

                res.end(JSON.stringify({
                    success: isValid
                }));

            } catch (error) {
                res.writeHead(400, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    success: false,
                    message: "Invalid JSON"
                }));
            }
        });

        return;
    }

    // Only allow GET and HEAD for static files
    if (req.method !== "GET" && req.method !== "HEAD") {
        res.writeHead(405, {
            "Content-Type": "text/plain",
            "Allow": "GET, HEAD"
        });

        res.end("405 - Method Not Allowed");
        return;
    }

    // Serve index.html when the root URL is requested
    const relativePath = requestedPath === "/"
        ? "index.html"
        : decodeURIComponent(requestedPath).replace(/^\/+/, "");

    const filePath = path.resolve(__dirname, relativePath);

    // Prevent access outside the project directory
    if (
        filePath !== __dirname &&
        !filePath.startsWith(__dirname + path.sep)
    ) {
        res.writeHead(403, {
            "Content-Type": "text/plain"
        });

        res.end("403 - Forbidden");
        return;
    }

    // Prevent access to private and server-side files
    const blockedFiles = [
        ".env",
        ".env.example",
        "server.js",
        "package.json",
        "package-lock.json"
    ];

    const normalizedPath = path.relative(__dirname, filePath);
    const pathParts = normalizedPath.split(path.sep);

    if (
        pathParts.some(part => part.startsWith(".")) ||
        blockedFiles.includes(normalizedPath) ||
        pathParts.includes("node_modules")
    ) {
        res.writeHead(403, {
            "Content-Type": "text/plain"
        });

        res.end("403 - Forbidden");
        return;
    }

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

        if (req.method === "HEAD") {
            res.end();
            return;
        }

        res.end(content);
    });
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

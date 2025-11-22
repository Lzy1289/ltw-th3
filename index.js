const express = require("express");
const app = express();
const cors = require("cors");
const dbConnect = require("./db/dbConnect");
const UserRouter = require("./routes/UserRouter");
const PhotoRouter = require("./routes/PhotoRouter");
const CommentRouter = require("./routes/CommentRouter");
const fs = require("fs");
const path = require("path");

dbConnect();

app.use(cors());
app.use(express.json());
app.use("/api/user", UserRouter);
app.use("/api/photo", PhotoRouter);

// Serve image requests with a fallback SVG placeholder when file missing
app.get("/images/:imageName", (req, res) => {
  try {
    const imageName = req.params.imageName;
    const imgPath = path.join(__dirname, "public", "images", imageName);
    if (fs.existsSync(imgPath)) {
      // Read file and detect if it's actually SVG content saved with wrong extension
      const buf = fs.readFileSync(imgPath);
      const head = buf.slice(0, 64).toString("utf8").trim();
      if (head.startsWith("<")) {
        res.type("image/svg+xml").send(buf);
        return;
      }
      return res.sendFile(imgPath);
    }
    // Generate simple SVG placeholder on the fly
    const svg =
      `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">` +
      `<rect width="100%" height="100%" fill="#ddd"/>` +
      `<text x="50%" y="50%" font-family="Arial" font-size="16" fill="#666" dominant-baseline="middle" text-anchor="middle">${imageName}</text>` +
      `</svg>`;
    res.type("image/svg+xml").send(svg);
  } catch (err) {
    console.error("Error serving image", err);
    res.sendStatus(500);
  }
});

// Serve frontend static files from /public
app.use(express.static("public"));

app.get("/", (request, response) => {
  response.send({ message: "Hello from photo-sharing app API!" });
});

const PORT = process.env.PORT || 8081;
const server = app.listen(PORT, () => {
  console.log(`server listening on port ${PORT}`);
});

server.on("error", (err) => {
  if (err && err.code === "EADDRINUSE") {
    console.error(
      `Port ${PORT} is already in use. Set PORT environment variable or free the port and restart.`
    );
    process.exit(1);
  }
  console.error("Server error:", err);
  process.exit(1);
});

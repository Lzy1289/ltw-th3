const http = require("http");

const options = {
  hostname: "localhost",
  port: 8081,
  path: "/api/user/list",
  method: "GET",
  timeout: 5000,
};

const req = http.request(options, (res) => {
  console.log(`STATUS: ${res.statusCode}`);
  console.log("HEADERS:", res.headers);
  let data = "";
  res.setEncoding("utf8");
  res.on("data", (chunk) => {
    data += chunk;
  });
  res.on("end", () => {
    console.log("BODY:", data);
    process.exit(0);
  });
});

req.on("error", (e) => {
  console.error("request error", e.message);
  process.exit(2);
});

req.on("timeout", () => {
  console.error("request timeout");
  req.destroy();
  process.exit(3);
});

req.end();

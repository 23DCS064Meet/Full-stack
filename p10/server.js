// Import Express for web server
const express = require("express");

// Import fs to read files from the server
const fs = require("fs");

// Import path to handle file paths
const path = require("path");
// Create Express app
const app = express();

// Define port number
const PORT = 3000;
app.get("/logs", (req, res) => {
  // Path to the log file
  const logFilePath = path.join(__dirname, "logs", "error.txt");

  // Check if file exists and is readable
  fs.access(logFilePath, fs.constants.R_OK, (err) => {
    if (err) {
      // File missing or inaccessible
      console.error("Log file is missing or inaccessible:", err.message);

      return res.status(500).send(`
        <h1>⚠️ Unable to access log file</h1>
        <p><strong>Path:</strong> ${logFilePath}</p>
        <p><strong>Error:</strong> ${err.message}</p>
      `);
    }

    // Read the file content
    fs.readFile(logFilePath, "utf8", (err, data) => {
      if (err) {
        console.error("Error reading log file:", err.message);

        return res.status(500).send(`
          <h1>⚠️ Error reading log file</h1>
          <p><strong>Error:</strong> ${err.message}</p>
        `);
      }

      // Send the log content in a formatted HTML page
      res.send(`
        <html>
          <head>
            <title>Error Logs</title>
            <style>
              body { font-family: monospace; background: #f4f4f4; padding: 20px; }
              h1 { color: #333; }
              pre { background: #fff; padding: 15px; border: 1px solid #ccc; border-radius: 8px; }
            </style>
          </head>
          <body>
            <h1>📜 Error Logs</h1>
            <pre>${data}</pre>
          </body>
        </html>
      `);
    });
  });
});
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();
const { connectDB, closeDB } = require("./config/db");
const appRoutes = require("./routes");

const app = express();
const port = process.env.PORT || 8080;

const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(",")
  : ["http://localhost:3000", "http://localhost:5173", "http://localhost:5174","https://api.notexhub.com", "https://notexhub.com","https://www.notexhub.com"];

app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin || 
        origin.startsWith("chrome-extension://") || 
        origin.includes("localhost") || 
        origin.includes("127.0.0.1")
      ) {
        return callback(null, true);
      }

      if (allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        console.log("CORS Blocked Origin:", origin);
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    methods: "GET,POST,PUT,DELETE,OPTIONS,PATCH",
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);
app.use(express.json());
app.use(cookieParser());

const cron = require("node-cron");
const fs = require('fs');
const path = require('path');

const performBackup = async () => {
    try {
        const db = require("./config/db").getDB();
        if (!db) {
            console.log("[Backup] Database not initialized yet.");
            return;
        }

        const backupDir = path.join(__dirname, 'backups');
        if (!fs.existsSync(backupDir)) {
            fs.mkdirSync(backupDir);
        }

        const date = new Date().toISOString().split('T')[0];
        const todayBackupDir = path.join(backupDir, date);
        if (!fs.existsSync(todayBackupDir)) {
            fs.mkdirSync(todayBackupDir);
        }

        const collections = await db.listCollections().toArray();
        for (let colInfo of collections) {
            const colName = colInfo.name;
            const data = await db.collection(colName).find({}).toArray();
            fs.writeFileSync(
                path.join(todayBackupDir, `${colName}.json`),
                JSON.stringify(data, null, 2)
            );
        }
        console.log(`[Backup] Database backed up successfully to ./backups/${date}`);

        const files = fs.readdirSync(backupDir);
        files.forEach(file => {
            const filePath = path.join(backupDir, file);
            const stats = fs.statSync(filePath);
            if (stats.isDirectory()) {
                const diffTime = Math.abs(new Date() - new Date(file));
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                if (diffDays > 7 && !isNaN(diffDays)) {
                    fs.rmSync(filePath, { recursive: true, force: true });
                    console.log(`[Backup] Deleted old backup: ${file}`);
                }
            }
        });
    } catch (err) {
        console.error("[Backup] Failed to perform daily backup:", err);
    }
};

// ... your existing code ...

const startServer = async () => {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`Server is running on port ${port} --- Alhamdulillah!`);
    });

    // Start background job to clean up ghost slots
    cron.schedule("*/5 * * * *", async () => {
      try {
        const db = require("./config/db").getDB();
        if(!db) return;

        const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
        
        const result = await db.collection("slots").updateMany(
          { isActive: true, lastHeartbeat: { $lt: fiveMinutesAgo } },
          { $set: { isActive: false, userId: null, lastHeartbeat: null } }
        );

        if (result.modifiedCount > 0) {
           console.log(`[Cron] Auto-released ${result.modifiedCount} ghost slots that missed heartbeats.`);
        }
      } catch (err) {
         console.error("[Cron] Failed to clean up ghost slots:", err);
      }
    });

    // Schedule daily database backup at midnight (00:00)
    cron.schedule("0 0 * * *", async () => {
      console.log("[Cron] Starting daily database backup...");
      await performBackup();
    });

  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();

app.get("/", (req, res) => {
  res.send("The server is running --- Alhamdulillah!");
});

app.use("/", appRoutes);

process.on("SIGTERM", async () => {
  console.log("SIGTERM received. Closing MongoDB connection...");
  await closeDB();
  process.exit(0);
});

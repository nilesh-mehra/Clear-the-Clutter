import express from "express";
import fs from "fs/promises";
import fsn from "fs";
import path from "path";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

app.post("/clear-clutter", async (req, res) => {
    const { basePath } = req.body;

    if (!basePath) return res.status(400).json({ error: "Path required" });

    try {
        const files = await fs.readdir(basePath);
        for (let file of files) {
            let ext = file.split(".").pop();
            if (ext.length >= 1) {
                const folderPath = path.join(basePath, ext);
                if (!fsn.existsSync(folderPath)) await fs.mkdir(folderPath);
                if (!fsn.existsSync(path.join(folderPath, file))) {
                    await fs.rename(path.join(basePath, file), path.join(folderPath, file));
                }
            }
        }
        res.json({ message: "Clutter cleared!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
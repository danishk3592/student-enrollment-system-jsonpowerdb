
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({
    origin: [
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ]
}));

app.use(express.json());

const JPDB_URL =
    "https://api.login2explore.com:5577";

app.post("/jpdb/api/:operation", async (req, res) => {
    try {
        const operation = req.params.operation;

        if (!["irl", "iml"].includes(operation)) {
            return res.status(400).json({
                status: 400,
                message: "Invalid API operation"
            });
        }

        const requestData = {
            ...req.body,
            token: process.env.JPDB_TOKEN
        };

        const response = await fetch(
            `${JPDB_URL}/api/${operation}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(requestData)
            }
        );

        const result = await response.json();

        return res.status(response.status).json(result);

    } catch (error) {
        console.error("JPDB Error:", error);

        return res.status(500).json({
            status: 500,
            message: "Backend connection failed"
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Backend running at http://127.0.0.1:${PORT}`);
});

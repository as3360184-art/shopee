
import express from "express";
import cors from "cors";
import sql from "mssql/msnodesqlv8.js";

const app = express();

app.use(cors());
app.use(express.json());

// SQL Server Configuration
const bestDealsConfig = {
    connectionString: [
        `Driver={${process.env.DB_DRIVER || "ODBC Driver 18 for SQL Server"}}`,
        `Server=${process.env.DB_SERVER || "DESKTOP-BIB3V9T"}`,
        `Database=${process.env.DB_NAME || "BestDeals"}`,
        "Trusted_Connection=Yes",
        "Encrypt=Yes",
        "TrustServerCertificate=Yes"
    ].join(";") + ";"
};

// API Create
app.get("/BestDeals",async(req,res)=>{
    try {
        const pool = await sql.connect(bestDealsConfig);

        console.log("Database Connected Successfully");

        const result = await pool
            .request()
            .query("SELECT * FROM BestDeals");

        res.json(result.recordset);

    } catch (error) {
        console.log("Database Error:", error.message);
            res.status(500).json({
            error: error.message
            
        });
    }
});

// Server Start
app.listen(5000, () => {
    console.log("Server is running on port 5000");
});

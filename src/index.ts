import express from "express";
import subjectRouter from "./routes/subjects";
import cors from "cors";

const app = express();
const port = 3000;
app.use(express.json());

if (!process.env.DATABASE_URL)
  throw new Error("Datatbase URL is not in the .env file");

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

app.use("/api/subjects", subjectRouter);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

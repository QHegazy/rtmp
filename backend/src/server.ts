import express from 'express';
import v1Route from './routes/v1/base';
import path from 'path';
import cors from "cors";



const app = express();
const port = 9090;

app.use(express.json());
app.use('/v1', v1Route);
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true, 
  })
);

app.use("/stream", express.static(path.join(process.cwd(), "media")));

app.listen(port, () => {
  console.log(`Auth server running on port ${port}`);
});

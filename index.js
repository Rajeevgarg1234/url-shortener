import express from "express";
import 'dotenv/config';
const app = express();

const PORT  = process.env.PORT ?? 8000;

app.use(express.json());

app.get('/',(req,res) => {
    return res.json({ status: "server is up and runnig"});
});



app.listen(PORT , () =>{
    console.log(`app is running on ${PORT}`);
});
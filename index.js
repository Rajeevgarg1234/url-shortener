import express from "express";
import 'dotenv/config';
import userRouter from './routes/user.routes.js'
const app = express();

const PORT  = process.env.PORT ?? 8000;

app.use(express.json());

app.get('/',(req,res) => {
    return res.json({ status: "server is up and runnig"});
});


app.use('/user', userRouter);


app.listen(PORT , () =>{
    console.log(`app is running on ${PORT}`);
});
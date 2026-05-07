import express from 'express';
import userRouter from './routes/userRoute.js'
import connectDB from './config/db.js';


const app = express();

app.set("view engine","pug");


app.use(express.static('public'));
app.use(express.urlencoded({extended:true}));

app.use('/user',userRouter)

connectDB()

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`sever is running on http://localhost:${PORT}`);
});

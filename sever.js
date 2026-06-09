import express from 'express';
import session from 'express-session';
import nocache from 'nocache';
import userRouter from './routes/userRoute.js'
import adminRoute from './routes/adminRoute.js'
import connectDB from './config/db.js';

//express
const app = express();

//view engines
app.set("view engine","pug");

//middlewares
app.use(express.static('public'));
app.use(nocache());


//session handling 
app.use(express.urlencoded({extended:true}));
app.use(session({
  secret:"mytopsecret",
  resave:false,
  saveUninitialized:false
}));

//routes
app.use('/user',userRouter);
app.use('/admin',adminRoute);

//mongodb
connectDB()

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`sever is running on http://localhost:${PORT}`);
});

app.use((req,res,next)=>{

  console.log("got you hommie")
})
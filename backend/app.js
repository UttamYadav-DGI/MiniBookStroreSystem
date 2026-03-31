import express from "express"
import {ConnectDb} from "./db/DbConnection.js";
import cors from "cors"
const app=express();

app.use(express.json());

app.use(cors({
    origin:"*"
}))



import auhtorRoute from "./routes/Auhtor.routes.js"
import categoryRoute from "./routes/category.routes.js"
import bookRoute from "./routes/book.routes.js"

app.use("/api/v1",auhtorRoute)
app.use("/api/v1",categoryRoute)
app.use("/api/v1",bookRoute)





ConnectDb()
.then( ()=>{
    app.listen(3000,()=>{
        console.log("server is runnig on port",3000)
    })
})
.catch((err)=>console.log("something went wrong while connection server to db"))
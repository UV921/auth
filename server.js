import 'dotenv/config'
import app from "./src/app.js";
import connectDB from "./src/common/config/db.js";



//process.env is bacially object that contains all the environment variables defined in .env file and also the system environment variables. we can access the environment variables using process.env.VARIABLE_NAME
const PORT=process.env.PORT|| 3000

const startServer= async ()=>{
    await connectDB()
    app.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT}`)
    })

}
startServer().catch((err)=>{
    console.log( "fail to start the server",err)
    process.exit(1)
})
//export default startServer;
startServer();
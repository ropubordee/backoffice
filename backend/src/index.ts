import express from 'express'
import cors from 'cors'
const app = express()
import UserRoute from './routes/UserRoute'
import ProductRoute from './routes/ProductRoute'
import fileUpload from 'express-fileupload'
app.use(express.json())
app.use(fileUpload());
app.use(cors())

app.use('/api',UserRoute)
app.use('/api',ProductRoute)

app.listen(3000,()=>{
    console.log('Server is runing on port 3000');
    
})


export default app
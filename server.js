require('dotenv').config()
const dbConnection = require('./src/db/db')
dbConnection()
const app = require('./src/app')
app.listen(process.env.PORT,()=>{
    console.log(`Server running on port ${process.env.PORT}`)
})

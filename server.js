let app = require('./src/app')
const connectDB = require('./src/db/dbb')
connectDB()
app.listen(3000)
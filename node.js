const express = require('express')
const app = express()
const port = 5000
const cors = require("cors")
const dataconnect = require("./connect")
const userRoutes = require("./routes/user")
const cookieparser = require("cookie-parser")
const admin = require("../backend/routes/adminroutes")
const orderRoutes = require("../backend/routes/orderroutes")
// const { applyTimestamps } = require('./modals/order')



dataconnect()
app.use(express.json());
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
}));
app.use(cookieparser())

app.use("/user", userRoutes)
app.use("/admin", admin)
app.use("/order", orderRoutes)

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})

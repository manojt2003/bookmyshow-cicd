import express from "express"
import {prismaClient} from "@repo/db/client"

let app = express()
app.use(express.json())

app.get("/", async (req, res) => {
    res.send("Hi there")
})

app.post("/signup", async (req, res) => {
    let {username, password} = req.body 
    let user = await prismaClient.user.create({
        data : {
            username, password}
    })

    res.json({
        message: "Signup successfully",
        id: user.id
    })
})

const port = Number(process.env.PORT ?? 3002);
app.listen(port, () => {
  console.log(`http listening on ${port}`);
});
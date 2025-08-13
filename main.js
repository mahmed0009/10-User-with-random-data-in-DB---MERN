import express from "express"
import mongoose from "mongoose"
import user from "./model/UserModel.js"

const app = express()
const port = 3000


app.use(express.static("public"))
app.set('view engine', 'ejs')
app.use(express.json());

let connection = mongoose.connect("mongodb://localhost:27017/RandomNameSaver")

app.get('/', (req, res) => {
    res.render('index.ejs')
})

app.post("/addUser",async (req, res) => {
    console.log(req.body)
    
    try{
        let newUser = new user({
            name: req.body.name,
            salary: req.body.salary,
            language: req.body.language,
            city: req.body.city,
            isManager: Boolean(req.body.isManager)
        })
        await newUser.save()
        res.status(200).send({ message: "User saved successfully" });
    }
    catch(e){
        console.log(e)
        res.status(500).send({ message: "Failed to save user" });
    }

})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
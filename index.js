import express from "express";
import path from "path"
import { MongoClient } from "mongodb";
import { connect } from "http2";



const app = express()

const dbname="Expenses"
const collectionName="Expense"

const url="mongodb://localhost:27017"

const client = new MongoClient(url)

const connection =async()=>{
    await client.connect()
    return client.db(dbname)
}

app.use(express.urlencoded({extended:false}))







const publicPath=path.resolve("public")
app.use(express.static(publicPath))

app.set("view engine","ejs")


app.get("/",(req,resp)=>{
    resp.render("dashboard")


})

app.get("/dashboard",(req,resp)=>{
    resp.render("dashboard")
})

app.post("/expenses", async (req,resp)=>{
     const db = await connection()
    const collection = db.collection(collectionName)
    const data = await collection.find().toArray()
    console.log(data)
    resp.render("expenses",{data})
})

app.get("/expenses",async (req,resp)=>{
     const db = await connection()
    const collection = db.collection(collectionName)
    const data = await collection.find().toArray()
    resp.render("expenses",{data})
})
// app.post("/expenses",async (req,resp)=>{
//     resp.render("expenses")
// })

// app.get("/budget",(req,resp)=>{
//     resp.render("expenses")
// })

app.get("/add-expense",(Req,resp)=>{
   
    resp.render("addExpense")
})

app.post("/add-expense",async (req,resp)=>{
    console.log(req.body)
    const db= await connection()
    const collection=db.collection(collectionName)


    const result = collection.insertOne(req.body)
    resp.redirect("/dashboard")

    
})

app.listen(3200)
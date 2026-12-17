import express from "express";
import path from "path"
import { MongoClient } from "mongodb";


const dbname="Expenses"
const collection="Expense"

const url="mongodb://localhost:27017"

const client = new MongoClient(url)

const connection =async()=>{
    await client.connect()
    return client.db(dbname)
}

app.use(express.urlencoded({extended:false}))






const app = express()

const publicPath=path.resolve("public")
app.use(express.static(publicPath))

app.set("view engine","ejs")


app.get("/",(req,resp)=>{
    resp.render("dashboard")


})

app.get("/dashboard",(req,resp)=>{
    resp.render("dashboard")
})

app.get("/expenses",(req,resp)=>{
    resp.render("expenses")
})

app.get("/budget",(req,resp)=>{
    resp.render("expenses")
})

app.get("/add-expense",(Req,resp)=>{
    resp.render("addExpense")
})

app.listen(3200)
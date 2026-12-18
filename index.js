import express from "express";
import path from "path"
import { MongoClient, ObjectId } from "mongodb";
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


app.get("/",async (req,resp)=>{
     const db = await connection()
    const collection = db.collection(collectionName)
    const data = await collection.find().toArray()
    resp.render("dashboard",{data})


})

app.get("/dashboard",async (req,resp)=>{
    const db = await connection()
    const collection = db.collection(collectionName)
    const data = await collection.find().toArray()
    resp.render("dashboard",{data})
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


    const result = await collection.insertOne(req.body)
    resp.redirect("/dashboard")

    
})

app.get("/expenses/edit-expense/:id",async (req,resp)=>{
    console.log(req.params.id)
    const id = req.params.id 
    const db =  await connection()
    const collection = db.collection(collectionName)

    const data = await collection.findOne({
        _id : new ObjectId(id)
    })
    console.log(data)

    resp.render("edit.ejs",{data})
    

})

app.post("/edit-expense/:id",async (req,resp)=>{

    const db = await connection()
    const collection = db.collection(collectionName)
    const id = req.params.id
    
    

    

     await collection.updateOne(
        {_id: new ObjectId(req.params.id)},

        {
            $set:{
                amount:req.body.amount,
                category:req.body.category,
                description:req.body.description,
                date:req.body.date
            }

        }

     )
     resp.redirect("/expenses")
})

app.post("/delete-expense/:id",async (req,resp)=>{
    const db =  await connection()

    const collection = db.collection(collectionName)

    const deletedata = await collection.deleteOne({
        _id:new ObjectId(req.params.id)

    })
    

    console.log(deletedata)


     resp.redirect("/expenses")


})




app.listen(3200)
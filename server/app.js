import express from "express";

const app = express();

app.use(express.json()) //This line imp for post,put,delete api's and not for GET

const PORT = 5002;

/**
 * 1. Simple root route
 */

app.get("/", (req, res) => {
  res.send("hello server");
});

app.get("/global", (req, res) => {
  res.send("Hello Global Server");
   
});


app.post("/register",(req,res)=>{
   res.json({msg : "user registerd successfully"})
   console.log( {"msg": "user registerd successfully"})

});



app.post("/students/:roll",(req,res)=>{
    let roll = req.params.roll;
    console.log(roll)
    res.json(roll)
})

app.get("/url/:link",(req,res)=>{
    try{
         let url = res.params.link;

         res.redirect(`https://${url}.com`);
    }catch (error){
    console.log(error)
 }    
})

app.get("/download",(req,res)=>{
    try{
        res.download("./allu.webp")
    } catch (error) {
        console.log(error)
    }
})


//req.params

app.get("/college/:names",(req,res)=>{
    let collegeName = req.params.names;
    console.log(collegeName);
    res.json(collegeName);
});


// Start server

app.listen(PORT, () => {
  console.log(` Server running at http://localhost:${PORT}`);
});
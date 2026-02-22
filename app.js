const express = require("express");
const app = express();
const mangoose = require("mongoose");
const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");


const MONGO_URL = 'mongodb://127.0.0.1:27017/wanderlust';

main().then(()=>{
    console.log("connected to DB");
}).catch(err =>{

    console.log(Error);
});

async function main() {
    await mangoose.connect(MONGO_URL)
};

app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname, "views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname ,"/public")))


app.get("/" ,(req,res) =>{
    res.send("Hi i am satyam ")
});

// index route:-

app.get("/listings" , async(req,res) =>{
   const allListings =  await Listing.find({});
   res.render("listings/index.ejs" , {allListings});
});

// New Route:- 
app.get("/listings/new" , (req,res) => {
    res.render("listings/new.ejs" );
});

// show Route:- 
app.get("/listings/:id" , async (req,res) =>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show.ejs" , {listing})
});

// Create Route:-
app.post("/listings" , async (req,res) => {
    const newListing = new Listing(req.body.listing);
    await newListing.save();
    res.redirect("/listings");
});

// Edit Route:-

app.get("/listings/:id/edit" , async(req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs" , {listing});
});

//update route:-
app.put("/listings/:id", async (req,res) => {
    let {id} = req.params;
    await Listing.findByIdAndUpdate(id, { ...req.body.listing});
    res.redirect(`/listings/${id}`);
});

// Delete Route:-
app.delete("/listings/:id", async (req, res) => {
    let {id } = req.params;
    let deleteListing = await Listing.findByIdAndDelete(id);
    console.log(deleteListing);
    res.redirect("/listings")
});





// app.get("/testListing" , async (req ,res) =>{
//     let sampleListing = new Listing ({
//         title: "My New Villa",
//         description : "By the beach",
//         price: 1200,
//         location: "Kamla nagar , Bhopal",
//         country: "India",
//     });
//     await sampleListing.save();
//     console.log("sample was saved");
//     res.send("Successful testing!")
// });

app.listen(8080,() =>{
    console.log("port is working ")
});
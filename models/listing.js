const mangoose = require("mongoose");
const Schema = mangoose.Schema;

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: {
        type: String,
        default: "https://www.shutterstock.com/image-illustration/abstract-view-on-beach-palm-trees-2303236893",
        set: (v) => v === "" 
        ? "https://www.shutterstock.com/image-illustration/abstract-view-on-beach-palm-trees-2303236893": v ,
    },
    price: Number,
    location: String,
    country: String,
});

const Listing = mangoose.model("Listing" , listingSchema);
module.exports = Listing;

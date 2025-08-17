const mongoose = require("mongoose");

const mongoURL = process.env.MONGODB_URI;

mongoose
  .connect('mongodb://localhost:27017/' ,{
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.log("Error connecting to MongoDB", error);
  });


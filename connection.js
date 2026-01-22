const mongoose = require("mongoose");
//Write missing code here
mongoose
  .connect("mongodb+srv://sreepriyashara_db_user:5pT7WvdU7rKp3Vhj@cluster0.z97lnzt.mongodb.net/?appName=Cluster0"
   
  )
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log(error);
  });

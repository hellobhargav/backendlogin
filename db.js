const mongoose = require("mongoose");
const dburl = "mongodb://localhost:27017/odigos";
const onlinelink = "mongodb+srv://thisisbhargavaprasad_db_user:T1YkZlwiNZ1VX2sg@project.kktkbd8.mongodb.net/sample?appName=project"
mongoose
  .connect(onlinelink)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("Mongo Error:", err.message));

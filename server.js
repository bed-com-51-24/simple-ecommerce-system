const express = require("express");
const cors = require("cors");

const productRoutes = require("./routes/productRoutes");
 
const app = express();

app.use(cors());
app.use(express.json());

app.use("/product",productRoutes);

app.get("/",(req,res)=>{
    res.send("Ecommerce Backend Running");
});
const PORT = 3000;
app.listen(PORT,() =>{
  console.log(`server running on port ${PORT}`);
});

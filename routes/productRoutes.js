const express = require("express");
const router = express.Router();
const oracledb = require("oracledb");

const getConnection = require("../config/db");

router.get("/",async(req,res)=>{
  let connection;
    try{
        connection = await getConnection();
        const result = await connection.execute(
          `SELECT*FROM products`,
            [],
            {
              outFormat:oracledb.OUT_FORMAT_OBJECT
            }
        );
          res.json(result.rows);
    }catch (err){
        console.error(err);
        res.status(500).json({
          message:"server error"
        });
    }finally{
      if (connection){
        await connection.close();

      }
    }

});
module.exports = router;
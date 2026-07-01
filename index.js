const express = require("express");
const { nanoid } = require("nanoid");
const fs = require("fs");
const path = require("path");

const app = express();

const root = __dirname;
const location = path.join(root, "storage", "employee.json");
app.listen(8080, () => console.log("server is running on port 8080"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.post("/employee", (req, res) => {
  req.body.id = nanoid();
  const data = req.body;
  const allData = JSON.parse(fs.readFileSync(location, "utf-8")); // alldata is string type so convert to array/ object with JSON.parse
  const isExist=allData.some(item=>item.email==req.body.email)
  if(!isExist){

    allData.push(data);
    const content = JSON.stringify(allData, null, 2);
    fs.writeFileSync(location, content);
    res.status(200).send({ message: "Employee added" });
  }
  else{
    res.status(409).send({message:"Email already exist"})
  }
});
app.get("/employee", (req, res) => {
  const content = fs.readFileSync(location, "utf-8");
  const arrayOfObject = JSON.parse(content);
  res.status(200).json(arrayOfObject);
});

app.put("/employee/:id", (req, res) => {
    const id=req.params.id;
    const body=req.body
    const text=fs.readFileSync(location,'utf-8')
    const employees=JSON.parse(text)
    const isExist=employees.some(item=>item.id===id)
    if(isExist){

    const finalData=employees.map((item,idx)=>{
        if(item.id==id)
        {
            return {
                ...item,...body
            }
        }
        return item
    })


    const content=JSON.stringify(finalData,null,2)
    fs.writeFileSync(location,content)
    res.status(200).send({message:' Update successfully'})
    }
    else{
        res.status(404).json({message:"Employee not id"})
    }
});



app.delete("/employee/:id", (req, res) => {
  const id=req.params.id;
  const text=fs.readFileSync(location,'utf-8')
  const employees=JSON.parse(text)
  const isExist=employees.some((employee)=>employee.id===id)
  if(isExist){
    const restData=employees.filter(item=>item.id!==id)
    const content=JSON.stringify(restData,null,2)
    fs.writeFileSync(location,content)
    res.status(200).json({message:"Employee delete Sucessfully"})
  }
  else{
    res.status(404).json({message:"employee not found"})
  }
  res.send("sucess ad");
});

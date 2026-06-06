const express=require("express");
const mysql=require("mysql");

const app=express();

app.use(express.json());
app.use(express.static("public"));


// Database Connection
const db=mysql.createConnection(
{
    host:"localhost",
    user:"root",
    password:"",
    database:"fooddelivery"
});

db.connect(function(err)
{
    if(err) { console.log(err); }
    else    { console.log("MySQL Connected"); }
});


// Page Routes
app.get("/",          function(req,res){ res.sendFile(__dirname+"/public/register.html"); });
app.get("/register",  function(req,res){ res.sendFile(__dirname+"/public/register.html"); });
app.get("/login",     function(req,res){ res.sendFile(__dirname+"/public/login.html"); });
app.get("/dashboard", function(req,res){ res.sendFile(__dirname+"/public/dashboard.html"); });
app.get("/admin",     function(req,res){ res.sendFile(__dirname+"/public/admin.html"); });
app.get("/hotel1",    function(req,res){ res.sendFile(__dirname+"/public/hotel1.html"); });
app.get("/hotel2",    function(req,res){ res.sendFile(__dirname+"/public/hotel2.html"); });
app.get("/hotel3",    function(req,res){ res.sendFile(__dirname+"/public/hotel3.html"); });
app.get("/orders",    function(req,res){ res.sendFile(__dirname+"/public/orders.html"); });


// Register Customer
app.post("/register",function(req,res)
{
    let username=req.body.username;
    let email=req.body.email;
    let password=req.body.password;

    let sql="insert into users(username,email,password) values(?,?,?)";

    db.query(sql,[username,email,password],function(err,result)
    {
        if(err) { res.send("Error"); }
        else    { res.send("Registered"); }
    });
});


// Login (Customer + Admin)
app.post("/login",function(req,res)
{
    let role=req.body.role;
    let username=req.body.username;
    let password=req.body.password;

    if(role=="admin")
    {
        let sql="select * from admins where username=? and password=?";

        db.query(sql,[username,password],function(err,result)
        {
            if(result.length>0) { res.json({success:true, hotel:result[0].hotel_name}); }
            else                { res.json({success:false}); }
        });
    }
    else
    {
        let sql="select * from users where username=? and password=?";

        db.query(sql,[username,password],function(err,result)
        {
            if(result.length>0) { res.json({success:true}); }
            else                { res.json({success:false}); }
        });
    }
});


// Load Food By Restaurant
app.get("/foods",function(req,res)
{
    let restaurant_name=req.query.restaurant_name;
    let sql="select * from food_items where restaurant_name=?";

    db.query(sql,[restaurant_name],function(err,result)
    {
        if(err) { res.send("Error"); }
        else    { res.json(result); }
    });
});


// Add Food (Admin)
app.post("/addFood",function(req,res)
{
    let food_name=req.body.food_name;
    let category=req.body.category;
    let price=req.body.price;
    let delivery_time=req.body.delivery_time;
    let restaurant_name=req.body.restaurant_name;

    let sql="insert into food_items(food_name,category,price,delivery_time,restaurant_name) values(?,?,?,?,?)";

    db.query(sql,[food_name,category,price,delivery_time,restaurant_name],function(err,result)
    {
        if(err) { res.send("Error"); }
        else    { res.send("Food Added"); }
    });
});


// Update Food (Admin)
app.put("/updateFood/:id",function(req,res)
{
    let id=req.params.id;
    let food_name=req.body.food_name;
    let category=req.body.category;
    let price=req.body.price;
    let delivery_time=req.body.delivery_time;

    let sql="update food_items set food_name=?,category=?,price=?,delivery_time=? where id=?";

    db.query(sql,[food_name,category,price,delivery_time,id],function(err,result)
    {
        if(err) { res.send("Error"); }
        else    { res.send("Food Updated"); }
    });
});


// Delete Food (Admin)
app.delete("/deleteFood/:id",function(req,res)
{
    let id=req.params.id;
    let sql="delete from food_items where id=?";

    db.query(sql,[id],function(err,result)
    {
        if(err) { res.send("Error"); }
        else    { res.send("Food Deleted"); }
    });
});


// Place Order
app.post("/placeOrder",function(req,res)
{
    let customer_name=req.body.customer_name;
    let phone=req.body.phone;
    let address=req.body.address;
    let food_name=req.body.food_name;
    let hotel_name=req.body.hotel_name;
    let username=req.body.username;

    let sql="insert into orders(customer_name,phone,address,food_name,hotel_name,username,order_status) values(?,?,?,?,?,?,'Delivered')";

    db.query(sql,[customer_name,phone,address,food_name,hotel_name,username],function(err,result)
    {
        if(err) { res.send("Error"); }
        else    { res.send("Order Placed"); }
    });
});


// Load Orders (only for logged in user)
app.get("/getorders",function(req,res)
{
    let username=req.query.username;
    let sql="select * from orders where username=?";

    db.query(sql,[username],function(err,result)
    {
        if(err) { res.send("Error"); }
        else    { res.json(result); }
    });
});


// Server
app.listen(3000,function()
{
    console.log("Server Running");
});

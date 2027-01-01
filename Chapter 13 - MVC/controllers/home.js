const Home=require('../models/home')
exports.getAddHome = (req, res, next) => 
{
  res.render("addHome", { pageTitle: "Add home to Airbnb" });
};


exports.postAddHome = (req, res, next) => 
{
  console.log("Home registeration successful for :", req.body);

  const home=new Home(req.body.houseName, req.body.price, req.body.location, 
  req.body.rating,req.body.photoUrl);
  
  registeredHomes.push(req.body);
  res.render("homeAdded", { pageTitle: "Home Added Successfully" });
};

exports.getHome=(req,res,next)=>
{
    console.log(registeredHomes);
    res.render("home",{registeredHomes:registeredHomes , pageTitle: ' Airbnb Home'});
}



exports.registeredHomes = registeredHomes;

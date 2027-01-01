const Home=require('../models/home')
exports.getAddHome = (req, res, next) => 
{
  res.render("addHome", { pageTitle: "Add home to Airbnb" });
};


exports.postAddHome = (req, res, next) => 
{
  console.log("Home registeration successful for :", req.body);
  const {houseName,price,location,rating,photoUrl} = req.body;

  const home=new Home(houseName,price,location,rating,photoUrl);
  home.save();
  res.render("homeAdded", { pageTitle: "Home Added Successfully" });
};

exports.getHome=(req,res,next)=>
{
  const registeredHomes =Home.fetchAll();
  console.log(registeredHomes);
  res.render("home",{registeredHomes:registeredHomes , pageTitle: ' Airbnb Home'});
}

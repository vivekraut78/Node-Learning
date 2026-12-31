const registeredHomes = [];
exports.getAddHome = (req, res, next) => 
{
  res.render("addHome", { pageTitle: "Add home to Airbnb" });
};


exports.postAddHome = (req, res, next) => 
{
  console.log("Home registeration successful for :", req.body);
  registeredHomes.push(req.body);
  res.render("homeAdded", { pageTitle: "Home Added Successfully" });
};

exports.getHome=(req,res,next)=>
{
    console.log(registeredHomes);
    res.render("home",{registeredHomes:registeredHomes , pageTitle: ' Airbnb Home'});
}



exports.registeredHomes = registeredHomes;

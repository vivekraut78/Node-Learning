exports.getAddHome = (req, res, next) => 
{
  res.render("addHome", { pageTitle: "Add home to Airbnb" });
};

const registeredHomes = [];
exports.postAddHome = (req, res, next) => 
{
  console.log("Home registeration successful for :", req.body);
  registeredHomes.push(req.body);
  res.render("homeAdded", { pageTitle: "Home Added Successfully" });
};

exports.registeredHomes = registeredHomes;

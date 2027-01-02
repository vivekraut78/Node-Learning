const fs=require('fs');
const path=require('path');
const rootDir=require('../utils/pathUtils');

let registeredHomes = [];

module.exports=class Home
{
    constructor(houseName,price,location,rating,photoUrl)
    {
        this.houseName=houseName;
        this.price=price;
        this.location=location;
        this.rating=rating;
        this.photoUrl=photoUrl;
    }

    save() 
    {
        const homeDataPath = path.join(rootDir, 'data', 'homes.json');
        fs.readFile(homeDataPath, (err, data) => {
            let homes = [];
            if (!err) {
                try {
                    homes = JSON.parse(data);
                } catch (parseErr) {
                    homes = [];
                }
            }
            homes.push(this);
            fs.writeFile(homeDataPath, JSON.stringify(homes), error => {
                console.log("File writing concluded", error);
            });
        });
    }

    static fetchAll(callback)
    {
        const homeDataPath = path.join(rootDir, 'data', 'homes.json');
        fs.readFile(homeDataPath, (err, data) => {
            console.log("File read", err, data);
            let homes = [];
            if (!err) {
                try {
                    homes = JSON.parse(data);
                } catch (parseErr) {
                    homes = [];
                }
            }
            callback(homes);
        });
    }
}
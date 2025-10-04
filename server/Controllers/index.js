
const fs = require('fs');
const path = require('path');

let allCakeData = [];
let dbData = { cakes: [] };

try {
  allCakeData = JSON.parse(fs.readFileSync(path.join(__dirname, '../Models/allCakesData.json'), 'utf8'));
} catch (err) {
  console.error('Error reading allCakesData.json:', err);
}

try {
  dbData = JSON.parse(fs.readFileSync(path.join(__dirname, '../Models/db.json'), 'utf8'));
} catch (err) {
  console.error('Error reading db.json:', err);
}

// Fix for limitedPrice format in getCakeByPrice
exports.getCakeByPrice = (req, res) => {
    const price = parseInt(req.params.price);
    const filteredCakes = allCakeData.filter(
        (cake) => {
            let limitedPriceNum = 0;
            if (cake.limitedPrice) {
                limitedPriceNum = parseInt(cake.limitedPrice.replace(/[^\d]/g, ''));
            }
            return limitedPriceNum <= price;
        }
    );

    res.status(200).json(filteredCakes);
};



// Get all cakes
exports.getAllCake = (req, res) => {
    // Combine data from all JSON files
    const combinedData = [
        ...allCakeData,
        ...dbData.cakes
    ];
    res.status(200).json(combinedData);
};

// Get cake by ID
exports.getCakeById = (req, res) => {
    const cakeId = req.params.id;
    // Combine data from all JSON files
    const combinedData = [
        ...allCakeData,
        ...dbData.cakes
    ];
    const cake = combinedData.find((value) => value.id == cakeId);

    if (cake) {
        res.status(200).json(cake);
    } else {
        res.status(404).json({ message: "Please provide a valid cake ID" });
    }
};

// Get cakes by City
exports.getCakeByCity = (req, res) => {
    const city = req.params.city;
    const filteredCakes = allCakeData.filter(
        (cake) => cake.city.toLowerCase() === city.toLowerCase()
    );

    if (filteredCakes.length > 0) {
        res.status(200).json(filteredCakes);
    } else {
        res.status(404).json({ message: "Please provide a valid City Name" });
    }
};

// Get cakes by Price (limitedPrice <= price)
exports.getCakeByPrice = (req, res) => {
    const price = parseInt(req.params.price);
    const filteredCakes = allCakeData.filter(
        (cake) => parseInt(cake.limitedPrice.replace('₹', '')) <= price
    );

    res.status(200).json(filteredCakes);
};

// Get cakes by Name (name includes the search string)
exports.getCakeByName = (req, res) => {
    const name = req.params.name.toLowerCase();
    const filteredCakes = allCakeData.filter(
        (cake) => cake.name.toLowerCase().includes(name)
    );

    res.status(200).json(filteredCakes);
};

// Get cake details by ID (same as getCakeById)
exports.getCakeByDetails = (req, res) => {
    const cakeId = req.params.id;
    // Combine data from all JSON files
    const combinedData = [
        ...allCakeData,
        ...dbData.cakes
    ];
    const cake = combinedData.find((value) => value.id == cakeId);

    if (cake) {
        res.status(200).json(cake);
    } else {
        res.status(404).json({ message: "Please provide a valid cake ID" });
    }
};

// Get cakes by category (filter by name including category)
exports.getCakeByCategory = (req, res) => {
    const category = req.params.category.toLowerCase();
    const filteredCakes = allCakeData.filter(
        (cake) => cake.name.toLowerCase().includes(category)
    );

    res.status(200).json(filteredCakes);
};

exports.getCakeType = (req, res) => {
    const cakeTypes = require("../Models/caketype.json");
    res.status(200).json(cakeTypes);
};



exports.signup = async (req, res) => {
    try {
      const { name, email, password } = req.body;
      
      const existingUser = await User.findOne({ email });
      if (existingUser) return res.status(400).json({ message: "User already exists" });
  
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = new User({ name, email, password: hashedPassword });
  
      await newUser.save();
      res.status(201).json({ message: "User created successfully" });
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  };
  
  exports.login = async (req, res) => {
    try {
      const { email, password } = req.body;
  
      const user = await User.findOne({ email });
      if (!user) return res.status(400).json({ message: "Invalid email or password" });
  
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(400).json({ message: "Invalid email or password" });
  
      const token = jwt.sign({ id: user._id }, "secretKey", { expiresIn: "1h" });
  
      res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  };
  
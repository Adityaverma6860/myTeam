const User = require('../models/user');
const bcrypt = require('bcryptjs');
const {
  generateAccessToken,
  generateRefreshToken
} = require("../middleware/jwt"); 



//  REGISTER USER

// const registerUser = async (req, res) => {
//   const { name, email, password, dob, gender, occupation, address, secondemail } = req.body;

//   try {
//     const hashedPassword = await bcrypt.hash(password, 10);

//     const user = await User.create({
//       name,
//       email,
//       password: hashedPassword,
//       dob,
//       gender,
//       occupation,
//       address,
//       secondemail
//     });

//     res.status(201).json({
//       message: 'User registered successfully',
//       user
//     });

//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// };



// const registerUser = async (req, res) => {
//   try {
//     const {
//       name,
//       email,
//       password,
//       dob,
//       gender,
//       occupation,
//       address,
//       secondemail,
//     } = req.body;

//     //  Required field check
//     if (!name || !email || !password) {
//       return res.status(400).json({ error: "Name, Email and Password are required" });
//     }

//     //  Email already exists check
//     const existingUser = await User.findOne({ where: { email } });
//     if (existingUser) {
//       return res.status(400).json({ error: "Email already registered" });
//     }

//     //  Second email unique check (only if provided)
//     if (secondemail) {
//       const secondEmailExists = await User.findOne({
//         where: { secondemail },
//       });

//       if (secondEmailExists) {
//         return res.status(400).json({ error: "Second email already in use" });
//       }
//     }

//     //  Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     //  Create user
//     const user = await User.create({
//       name,
//       email,
//       password: hashedPassword,
//       dob,
//       gender,
//       occupation,
//       address,
//       secondemail: secondemail || null, 
//     });

//     //  Never send password back
//     const userResponse = user.toJSON();
//     delete userResponse.password;

//     res.status(201).json({
//       message: "User registered successfully",
//       user: userResponse,
//     });

//   } catch (err) {
//     console.error(err);
//     res.status(400).json({
//       error: err.errors?.[0]?.message || err.message,
//     });
//   }
// };

const registerUser = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      dob,
      gender,
      occupation,
      address,
      secondemail,
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        error: "Name, Email and Password are required",
      });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: "Email already registered" });
    }

    if (secondemail) {
      const secondEmailExists = await User.findOne({
        where: { secondemail },
      });
      if (secondEmailExists) {
        return res.status(400).json({ error: "Second email already in use" });
      }
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      dob,
      gender,
      occupation,

      //  Structured Google Address
      address: address
        ? {
            formattedAddress: address.formattedAddress || null,
            locality: address.locality || null,
            city: address.city || null,
            state: address.state || null,
            country: address.country || null,
            pincode: address.pincode || null,
            lat: address.lat || null,
            lng: address.lng || null,
          }
        : null,

      secondemail: secondemail || null,
    });

    const userResponse = user.toJSON();
    delete userResponse.password;

    res.status(201).json({
      message: "User registered successfully",
      user: userResponse,
    });
  } catch (err) {
    console.error(err);
    res.status(400).json({
      error: err.errors?.[0]?.message || err.message,
    });
  }
};


//  LOGIN USER (NO JWT)

// const loginUser = async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     const user = await User.findOne({ where: { email } });
//     if (!user) {
//       return res.status(401).json({ message: 'Invalid email or password' });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(401).json({ message: 'Invalid email or password' });
//     }

//     res.json({
//       message: 'Login successful',
//       user
//     });

//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };



const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    //  JWT payload
    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
      permissions: user.permissions || []
    };

    //  Tokens
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    //  password remove
    const { password: _, ...safeUser } = user.toJSON();

    res.json({
      message: "Login successful",
      accessToken,
      refreshToken,
      user: safeUser
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



//  GET ALL USERS

const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({ attributes: { exclude: ['password'] } });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



const  getLoggedInUser= async (req, res) => {
  try {
    if (!req.user?.id) return res.status(401).json({ message: "Unauthorized - user id missing" });

    const userId = parseInt(req.user.id, 10);
    if (isNaN(userId)) return res.status(400).json({ message: "Invalid user id" });

    const user = await User.findByPk(userId, { attributes: { exclude: ["password"] } });
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



//  GET USER BY ID
const getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password'] }
    });

    if (!user) return res.status(404).json({ message: 'User not found' });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


//  UPDATE USER
const updateUser = async (req, res) => {
  try {
    const [updated] = await User.update(req.body, {
      where: { id: req.params.id }
    });

    if (!updated) return res.status(404).json({ message: 'User not found' });

    res.json({ message: 'User updated successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


// DELETE USER
const deleteUser = async (req, res) => {
  try {
    const deleted = await User.destroy({
      where: { id: req.params.id }
    });

    if (!deleted) return res.status(404).json({ message: 'User not found' });

    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getAllUsers,
  getLoggedInUser,
  getUserById,
  updateUser,
  deleteUser
};

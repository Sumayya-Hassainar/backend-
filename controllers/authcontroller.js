require('dotenv').config();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/usermodel');

// ✅ Register user
exports.createuser = async (req, res) => {
  try {
    const { firstname, lastname, email, username, password, usertype } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      firstname,
      lastname,
      email,
      username,
      password: hashedPassword,
      usertype,
    });

    await newUser.save();
    res.status(200).json({ message: 'User registered successfully', user: newUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Login user
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'User not found' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid password' });

    const token = jwt.sign(
      {
        id: user._id,
        username: user.username,
        usertype: user.usertype,
      },
      process.env.secretkey,
      { expiresIn: '1h' }
    );
    const safeUser={
      id:user._id,
      username:user.username,
      email:user.email,
      usertype:user,uerstype,
    }
    res.cookie("token",token)

    return res.status(200).json({
      message: 'Login successful',
      token, user:safeUser
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get user profile
exports.getprofile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.status(200).json({message:"success",user:{id,username,email,usertype},});
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Dashboards
exports.admindashboard = (req, res) => {
  res.json({ message: `Welcome Admin, ${req.user.username}` });
};

exports.commonashboard = (req, res) => {
  res.json({
    message: `Welcome user, ${req.user.username} — I am a ${req.user.usertype}`,
  });
};

exports.studentdashboard = (req, res) => {
  res.json({
    message: `Welcome user, ${req.user.username} — I am a ${req.user.usertype}`,
  });
};

// ✅ Logout user
exports.logoutuser = (req, res) => {
  res.clearCookie('token');
  res.status(200).json({ message: 'Logged out successfully' });
};

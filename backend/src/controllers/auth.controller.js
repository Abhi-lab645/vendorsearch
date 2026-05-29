const User = require('../models/User');
const Vendor = require('../models/Vendor');
const Institution = require('../models/Institution');
const { generateAccessToken, generateRefreshToken, hashToken } = require('../utils/generateTokens');
const bcrypt = require('bcryptjs');

exports.signup = async (req, res) => {
  try {
    const { name, email, password, role, ...profileData } = req.body;
    if (!['vendor', 'institution'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already in use' });

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = new User({ name, email, password: hashedPassword, role });
    await user.save();

    let profile;
    if (role === 'vendor') {
      const slug = profileData.businessName.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now();
      profile = new Vendor({ ...profileData, userId: user._id, slug });
    } else {
      profile = new Institution({ ...profileData, userId: user._id, name: profileData.institutionName });
    }
    await profile.save();

    user.profileId = profile._id;
    await user.save();

    const accessToken = generateAccessToken({ userId: user._id, role: user.role, profileId: profile._id });
    const refreshToken = generateRefreshToken({ userId: user._id });
    user.refreshToken = hashToken(refreshToken);
    await user.save();

    res.status(201).json({ user: { _id: user._id, name: user.name, email: user.email, role: user.role, profileId: user.profileId }, accessToken, refreshToken });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    const accessToken = generateAccessToken({ userId: user._id, role: user.role, profileId: user.profileId });
    const refreshToken = generateRefreshToken({ userId: user._id });
    user.refreshToken = hashToken(refreshToken);
    await user.save();

    res.json({ user: { _id: user._id, name: user.name, email: user.email, role: user.role, profileId: user.profileId }, accessToken, refreshToken });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.refresh = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(401).json({ message: 'Refresh token required' });

    const hashed = hashToken(refreshToken);
    const user = await User.findOne({ refreshToken: hashed });
    if (!user) return res.status(401).json({ message: 'Invalid refresh token' });

    const accessToken = generateAccessToken({ userId: user._id, role: user.role, profileId: user.profileId });
    res.json({ accessToken });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.logout = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (refreshToken) {
      const hashed = hashToken(refreshToken);
      await User.updateOne({ refreshToken: hashed }, { $set: { refreshToken: null } });
    }
    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password -refreshToken');
    let profile = null;
    if (user.role === 'vendor') {
      profile = await Vendor.findById(user.profileId);
    } else if (user.role === 'institution') {
      profile = await Institution.findById(user.profileId);
    }
    res.json({ user, profile });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

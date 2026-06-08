const User = require('../models/User');

/**
 * @desc    Register a new user
 * @route   POST /api/users
 * @access  Public
 */
exports.registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        error: 'A user with this email already exists'
      });
    }

    // Create user (password validation length etc. handled by schema)
    const user = await User.create({
      name,
      email,
      password
    });

    // Strip password out of the response data (since select: false is specified, it will already be omitted, but just to be sure)
    const responseUser = {
      _id: user._id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: responseUser
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all users
 * @route   GET /api/users
 * @access  Public
 */
exports.getUsers = async (req, res, next) => {
  try {
    // Password is automatically excluded because of select: false
    const users = await User.find({}).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    next(error);
  }
};

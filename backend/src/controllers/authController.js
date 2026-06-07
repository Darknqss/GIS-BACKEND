const supabase = require('../config/supabase');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { successResponse, errorResponse } = require('../utils/response');

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return errorResponse(res, 'Name, email, and password are required', null, 400);
    }
    if (password.length < 6) {
      return errorResponse(res, 'Password must be at least 6 characters', null, 400);
    }

    const { data: existingUser } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .single();

    if (existingUser) {
      return errorResponse(res, 'Email already registered', null, 400);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const { data: newUser, error } = await supabase
      .from('users')
      .insert([{ name, email, password: hashedPassword, role: 'user' }])
      .select('id, name, email, role, created_at')
      .single();

    if (error) throw error;
    return successResponse(res, 'User registered successfully', newUser, 201);
  } catch (error) {
    return errorResponse(res, 'Registration failed', error.message);
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return errorResponse(res, 'Email and password are required', null, 400);
    }

    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (error || !user) {
      return errorResponse(res, 'Invalid email or password', null, 401);
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return errorResponse(res, 'Invalid email or password', null, 401);
    }

    const payload = { id: user.id, email: user.email, role: user.role };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

    const userData = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      token
    };

    return successResponse(res, 'Login successful', userData);
  } catch (error) {
    return errorResponse(res, 'Login failed', error.message);
  }
};

exports.getMe = async (req, res) => {
  try {
    const { data: user, error } = await supabase
      .from('users')
      .select('id, name, email, role, created_at')
      .eq('id', req.user.id)
      .single();

    if (error || !user) {
      return errorResponse(res, 'User not found', null, 404);
    }

    return successResponse(res, 'User profile retrieved successfully', user);
  } catch (error) {
    return errorResponse(res, 'Failed to get user profile', error.message);
  }
};

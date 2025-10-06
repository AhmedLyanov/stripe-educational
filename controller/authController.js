const User = require("../models/User.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { JWT_SECRET, JWT_EXPIRES_IN } = require("../config/jwt");

function generateToken(user) {
  return jwt.sign({ userId: user._id, email: user.email }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
}

class authController {
  async registration(req, res) {
    try {
      const { name, surname, password, email } = req.body;

      if (!name || !surname || !email || !password) {
        return res.status(400).json({ message: "fill in all the fields" });
      }

      const candidate = await User.findOne({ email });
      if (candidate) {
        return res.status(400).json({ message: "This user is exist!" });
      }

      const hashRound = 10;
      const hashedPassword = await bcrypt.hash(password, hashRound);

      const user = new User({ name, surname, email, password: hashedPassword });
      await user.save();

      const token = generateToken(user);

      return res.status(201).json({
        message: "User created!",
        token,
        user: {
          id: user._id,
          name: user.name,
          surname: user.surname,
          email: user.email,
        },
      });
    } catch (error) {
      console.error("Registration error:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });

      if (!user) {
        return res.status(404).json({
          message: `User with email ${email} not found`,
        });
      }
      
      const passwordValidation = await bcrypt.compare(password, user.password);
      if (!passwordValidation) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const token = generateToken(user);

      return res.status(200).json({
        message: "Login completed",
        token,
        user: {
          id: user._id,
          name: user.name,
          surname: user.surname,
          email: user.email,
        },
      });
    } catch (error) {
      console.error("Login error:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  }

  async getMe(req, res) {
    try {
      res.json({
        user: {
          user: req.user._id,
          name: req.user.name,
          surname: req.user.surname,
          email: req.user.email,
        },
      });
    } catch (error) {
      console.error("Get current user error:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  }

  async usersList(req, res) {
    try {
      const users = await User.find().select("-password");

      res.json({
        message: "Users retrieved successfully",
        count: users.length,
        users: users.map((user) => ({
          id: user._id,
          name: user.name,
          surname: user.surname,
          email: user.email,
          createdAt: user.createdAt,
        })),
      });
    } catch (error) {
      console.error("Get users error:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  }
}

module.exports = new authController();

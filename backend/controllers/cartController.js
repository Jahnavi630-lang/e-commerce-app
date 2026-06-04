const Cart = require("../models/Cart");

const addToCart = async (req, res) => {
  try {
    const cart = await Cart.create(req.body);

    res.status(201).json(cart);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getCart = async (req, res) => {
  try {
    const cartItems = await Cart.find();

    res.json(cartItems);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  addToCart,
  getCart
};
const Product = require("../models/Product.model");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

class productController {
  async createProduct(req, res) {
    try {
      const { title, description, price } = req.body;
      const image = req.file ? req.file.filename : null;

      if (!title || !description || !price) {
        return res.status(400).json({ message: "fill in all the fields" });
      }

      const product = new Product({ title, description, price, image });
      await product.save();

      res.status(201).json({
        message: "Product created",
        product,
      });
    } catch (error) {
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      console.error("Create product error:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  }

  async getProducts(req, res) {
    try {
      const products = await Product.find();
      res.status(200).json({
        message: "Products list",
        count: products.length,
        products,
      });
    } catch (error) {
      console.error("Get products error:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  }

  async buyProduct(req, res) {
    try {
      const { productId } = req.body;

      const product = await Product.findById(productId);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      const imageUrl = product.image
        ? `http:/localhost:5000/uploads/products/${
            product.image
          }`
        : null;
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name: product.title,
                description: product.description,
                ...(imageUrl && { images: [imageUrl] }),
              },
              unit_amount: product.price * 100,
            },
            quantity: 1,
          },
        ],
        mode: "payment",
        success_url:
          "http://localhost:3000/success?session_id={CHECKOUT_SESSION_ID}",
        cancel_url: "http://localhost:3000/cancel",
      });

      res.json({ id: session.id, url: session.url });
    } catch (error) {
      console.error("Buy product error:", error);
      res.status(500).json({ message: error.message });
    }
  }

  async checkPayment(req, res) {
    try {
      const { sessionId } = req.params;
      const session = await stripe.checkout.sessions.retrieve(sessionId);

      res.json({
        status: session.payment_status,
        customer_email: session.customer_details?.email,
      });
    } catch (error) {
      console.error("Check payment error:", error);
      res.status(500).json({ message: error.message });
    }
  }
}

module.exports = new productController();

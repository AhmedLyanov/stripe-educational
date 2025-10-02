const Router = require("express")
const router = new Router();
const {registration, login, usersList, getMe} = require('../controller/authController');
const {createProduct, getProducts, buyProduct, checkPayment} = require("../controller/productController");
const authMiddleware = require("../middleware/auth")

router.post('/registration', registration)
router.post('/login', login)
router.get('/products', getProducts)



router.get('/users', authMiddleware, usersList )
router.get('/profile', authMiddleware, getMe )
router.post('/product', authMiddleware, createProduct)
router.post("/buy", authMiddleware , buyProduct);
router.get("/check/:sessionId", authMiddleware, checkPayment);

module.exports = router;
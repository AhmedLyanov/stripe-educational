const Router = require("express")
const router = new Router();
const {registration, login, usersList, getMe} = require('../controller/authController');
const {createProduct, getProducts, buyProduct, checkPayment} = require("../controller/productController");
const authMiddleware = require("../middleware/auth");
const rateManager = require("../middleware/rateLimit");
const {uploadSingle} = require("../middleware/uploadRules");
router.post('/registration',rateManager.getAuthLimiter(), registration)
router.post('/login', rateManager.getAuthLimiter(), login)
router.get('/products', rateManager.getDefaultLimiter(), getProducts)


router.get('/users', rateManager.getDefaultLimiter(), authMiddleware, usersList )
router.get('/profile', rateManager.getDefaultLimiter(), authMiddleware, getMe )
router.post('/product', rateManager.getUploadFilesLimiter(), authMiddleware, uploadSingle, createProduct)
router.post("/buy", authMiddleware, rateManager.getPaymentLimiter(), buyProduct);
router.get("/check/:sessionId", authMiddleware, checkPayment);

module.exports = router;
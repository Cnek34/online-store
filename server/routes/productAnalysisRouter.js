const Router = require('express')
const router = new Router()
const productAnalysisController = require('../controllers/productAnalysisController');

router.post('/analyze', productAnalysisController.analyze);

module.exports = router
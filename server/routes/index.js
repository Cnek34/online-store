const Router = require('express')
const router = new Router()
const productsRouter = require('./productsRouter')
const productAnalysis = require('./productAnalysisRouter')

router.use('/goods', productsRouter);
router.use('/products', productAnalysis);

module.exports = router
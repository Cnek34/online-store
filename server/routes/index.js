const Router = require('express')
const router = new Router()
const productsRouter = require('./productsRouter')

router.use('/goods', productsRouter)

module.exports = router
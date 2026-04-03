const ApiError = require('../error/ApiError');
const uuid = require('uuid');
const path = require('path');
const fs = require('fs');
const {Product} = require('../models/models')

class ProductsController {
    async create(req, res, next) {
        try {
            const {name, brand, color, category, model, price, quantity, description} = req.body
            const {img} = req.files
            let fileName = uuid.v4() + '.jpg'
            img.mv(path.resolve(__dirname, '..', 'static', fileName))

            const product = await Product.create({name, brand, color, category, model, price, quantity, description, img: fileName})

            return res.json(product)
        } catch (e) {
            next(ApiError.badRequest(e.message))
        }
    }

    async getAll(req, res) {
        let products = await Product.findAll();
        return res.json(products);
    }

    async getOne(req, res) {
        const {id} = req.params
        const product = await Product.findOne({where: {id}})
        return res.json(product);
    }

    async delete(req, res, next) {
        try {
            const { ids } = req.body;
    
            if (!ids || !Array.isArray(ids)) {
                return next(ApiError.badRequest('ids должен быть массивом'));
            }

            const products = await Product.findAll({where: { id: ids }});

            products.forEach(product => {
                if (product.img) {
                    const filePath = path.resolve(__dirname, '..', 'static', product.img);
    
                    if (fs.existsSync(filePath)) {
                        fs.unlinkSync(filePath);
                    }
                }
            });

            const deletedCount = await Product.destroy({where: {id: ids}});
            return res.json({ message: 'Deleted successfully', deletedCount });
        } catch (e) {
            next(ApiError.badRequest(e.message));
        }
    }
    
}

module.exports = new ProductsController()
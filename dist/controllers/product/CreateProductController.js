"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateProductController = void 0;
const cloudinary_1 = require("cloudinary");
const CreateProductService_1 = require("../../services/product/CreateProductService");
cloudinary_1.v2.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_KEY,
    api_secret: process.env.CLOUDINARY_SECRET
});
class CreateProductController {
    async handle(request, response) {
        const { name, description, price, category_id } = request.body;
        const createProductService = new CreateProductService_1.CreateProductService();
        if (!name || !description || !price || !category_id) {
            throw new Error("Preencha todos os campos");
        }
        if (!request.files || Object.keys(request.files).length === 0) {
            throw new Error("Error upload file");
        }
        else {
            const file = request.files['file'];
            //let banner= request.file.filename;
            const resultFile = await new Promise((resolve, reject) => {
                cloudinary_1.v2.uploader.upload_stream({}, (error, result) => {
                    if (error) {
                        reject(error);
                    }
                    resolve(result);
                }).end(file.data);
            });
            const product = await createProductService.execute({
                name,
                description,
                price,
                banner: resultFile.secure_url,
                category_id
            });
            return response.json(product);
        }
    }
}
exports.CreateProductController = CreateProductController;
//# sourceMappingURL=CreateProductController.js.map
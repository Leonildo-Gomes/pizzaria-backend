"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateProductService = void 0;
const prisma_1 = __importDefault(require("../../prisma"));
class CreateProductService {
    async execute({ name, description, price, banner, category_id }) {
        try {
            const product = await prisma_1.default.product.create({
                data: {
                    name: name,
                    description: description,
                    price: price,
                    banner: banner,
                    category_id: category_id
                },
                select: {
                    id: true,
                    name: true,
                    description: true,
                    price: true,
                    banner: true
                }
            });
            return product;
        }
        catch (error) {
            console.log(error);
        }
    }
}
exports.CreateProductService = CreateProductService;
//# sourceMappingURL=CreateProductService.js.map
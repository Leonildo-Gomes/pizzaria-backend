"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListByCategoryController = void 0;
const ListByCategoryService_1 = require("../../services/product/ListByCategoryService");
class ListByCategoryController {
    async handle(request, response) {
        const categoryId = request.query.category_id;
        console.log(categoryId);
        const listByCategoryService = new ListByCategoryService_1.ListByCategoryService();
        const products = await listByCategoryService.execute({ categoryId });
        return response.json(products);
    }
}
exports.ListByCategoryController = ListByCategoryController;
//# sourceMappingURL=ListByCategoryController.js.map
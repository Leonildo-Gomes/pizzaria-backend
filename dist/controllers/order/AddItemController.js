"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddItemController = void 0;
const AddItemService_1 = require("../../services/order/AddItemService");
class AddItemController {
    async handle(request, response) {
        const { order_id, product_id, amount } = request.body;
        const addItemService = new AddItemService_1.AddItemService();
        const order = await addItemService.execute({ order_id, product_id, amount });
        return response.json(order);
    }
}
exports.AddItemController = AddItemController;
//# sourceMappingURL=AddItemController.js.map
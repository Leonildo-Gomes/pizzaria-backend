"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RemoveItemController = void 0;
const RemoveItemService_1 = require("../../services/order/RemoveItemService");
class RemoveItemController {
    async handle(request, response) {
        const itemId = request.query.item_id;
        const removeItemService = new RemoveItemService_1.RemoveItemService();
        const item = await removeItemService.execute({ itemId });
        return response.json(item);
    }
}
exports.RemoveItemController = RemoveItemController;
//# sourceMappingURL=RemoveItemController.js.map
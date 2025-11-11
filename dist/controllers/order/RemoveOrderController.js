"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RemoveOrderController = void 0;
const RemoveOrderService_1 = require("../../services/order/RemoveOrderService");
class RemoveOrderController {
    async handle(request, response) {
        const orderId = request.query.order_id;
        const removeOrderService = new RemoveOrderService_1.RemoveOrderService();
        const order = await removeOrderService.execute({ orderId });
        return response.json(order);
    }
}
exports.RemoveOrderController = RemoveOrderController;
//# sourceMappingURL=RemoveOrderController.js.map
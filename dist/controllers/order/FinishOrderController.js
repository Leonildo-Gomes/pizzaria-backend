"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinishOrderController = void 0;
const FinishOrderService_1 = require("../../services/order/FinishOrderService");
class FinishOrderController {
    async handle(request, response) {
        const { order_id } = request.body;
        const finishOrderService = new FinishOrderService_1.FinishOrderService();
        const orders = await finishOrderService.execute({ order_id });
        return response.json(orders);
    }
}
exports.FinishOrderController = FinishOrderController;
//# sourceMappingURL=FinishOrderController.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DetailOrderController = void 0;
const DetailOrderService_1 = require("./DetailOrderService");
class DetailOrderController {
    async handle(request, response) {
        const orderId = request.query.order_id;
        const detailOrderService = new DetailOrderService_1.DetailOrderService();
        const orders = await detailOrderService.execute({ orderId });
        return response.json(orders);
    }
}
exports.DetailOrderController = DetailOrderController;
//# sourceMappingURL=DetailOrderController.js.map
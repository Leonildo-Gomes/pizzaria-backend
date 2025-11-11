"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SendOrderController = void 0;
const SendOrderService_1 = require("../../services/order/SendOrderService");
class SendOrderController {
    async handle(request, response) {
        const { order_id } = request.body;
        const sendOrderService = new SendOrderService_1.SendOrderService();
        const order = await sendOrderService.execute({ order_id });
        return response.json(order);
    }
}
exports.SendOrderController = SendOrderController;
//# sourceMappingURL=SendOrderController.js.map
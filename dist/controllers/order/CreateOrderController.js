"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateOrderController = void 0;
const CreateOrderService_1 = require("../../services/order/CreateOrderService");
class CreateOrderController {
    async handle(request, response) {
        const { table, name } = request.body;
        const createOrderService = new CreateOrderService_1.CreateOrderService();
        const order = await createOrderService.execute({ table, name });
        if (!order) {
            throw new Error("Order not found");
        }
        return response.json(order);
    }
}
exports.CreateOrderController = CreateOrderController;
//# sourceMappingURL=CreateOrderController.js.map
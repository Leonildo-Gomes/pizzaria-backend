"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListOrdersController = void 0;
const ListOrdersService_1 = require("../../services/order/ListOrdersService");
class ListOrdersController {
    async handle(request, response) {
        const listOrdersService = new ListOrdersService_1.ListOrdersService();
        const orders = await listOrdersService.execute();
        return response.json(orders);
    }
}
exports.ListOrdersController = ListOrdersController;
//# sourceMappingURL=ListOrdersController.js.map
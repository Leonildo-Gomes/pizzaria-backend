"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateOrderService = void 0;
const prisma_1 = __importDefault(require("../../prisma"));
class CreateOrderService {
    async execute({ table, name }) {
        const order = await prisma_1.default.order.create({
            data: {
                table: table,
                name: name
            },
            select: {
                id: true,
                name: true,
                table: true
            }
        });
        if (!order) {
            throw new Error("Order not found");
        }
        return order;
    }
}
exports.CreateOrderService = CreateOrderService;
//# sourceMappingURL=CreateOrderService.js.map
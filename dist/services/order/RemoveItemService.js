"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RemoveItemService = void 0;
const prisma_1 = __importDefault(require("../../prisma"));
class RemoveItemService {
    async execute({ itemId }) {
        if (!itemId) {
            throw new Error("Id incorrect");
        }
        const item = await prisma_1.default.item.delete({
            where: {
                id: itemId
            },
            select: {
                id: true,
                order_id: true,
                product_id: true,
                amount: true
            }
        });
        return item;
    }
}
exports.RemoveItemService = RemoveItemService;
//# sourceMappingURL=RemoveItemService.js.map
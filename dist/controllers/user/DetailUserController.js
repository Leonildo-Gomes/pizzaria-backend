"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DetailUserController = void 0;
const DetailUserService_1 = require("../../services/user/DetailUserService");
class DetailUserController {
    async handle(request, response) {
        const userId = request.user_id;
        console.log(userId);
        const detailUserService = new DetailUserService_1.DetailUserService();
        const user = await detailUserService.execute(userId);
        return response.json(user);
    }
}
exports.DetailUserController = DetailUserController;
//# sourceMappingURL=DetailUserController.js.map
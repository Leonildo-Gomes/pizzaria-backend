import { Request, Response } from "express";
import { DetailUserService } from "../../services/user/DetailUserService";
class DetailUserController {
    async handle(request: Request, response: Response) {
        const  userId  = request.user_id;
        console.log(userId);
        const detailUserService = new DetailUserService();
        const user = await detailUserService.execute(userId);
        return response.json(user);
    }
}
export { DetailUserController };

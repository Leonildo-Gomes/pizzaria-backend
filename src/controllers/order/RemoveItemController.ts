import { Request, Response } from 'express';
import { RemoveItemService } from "../../services/order/RemoveItemService";
class RemoveItemController {
    async handle(request: Request, response: Response) {
        const itemId  = request.query.item_id as string;
        const removeItemService = new RemoveItemService();
        const item = await removeItemService.execute({ itemId});
        return response.json(item);
    }
}   
export { RemoveItemController };

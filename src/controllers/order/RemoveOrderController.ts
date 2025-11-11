import { Request, Response } from 'express';
import { RemoveOrderService } from "../../services/order/RemoveOrderService";

class RemoveOrderController {

    async handle(request: Request, response: Response) {
        const  orderId = request.query.order_id as string;
        const removeOrderService = new RemoveOrderService();
        const order = await removeOrderService.execute({ orderId } );
        return response.json(order);
    }
    

}

export { RemoveOrderController };

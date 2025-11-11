import { Request, Response } from "express";
import { DetailOrderService } from "./DetailOrderService";

class DetailOrderController {
    async handle(request: Request, response: Response) {
        const  orderId  = request.query.order_id as string;
        const detailOrderService = new DetailOrderService();
        const orders = await detailOrderService.execute({ orderId });
        return response.json(orders);
    }
}

export { DetailOrderController };

import prismaClient from "../../prisma";

interface SendOrderRequest {
    order_id: string;
    
}
class SendOrderService {
    async execute({order_id}: SendOrderRequest) {
        if(!order_id) {
            throw new Error("orderId incorrect");
        }
        const order = await prismaClient.order.update({
            where: {
                id: order_id
            },
            data: {
                draft: false
            },
            select: {
                id: true,
                name: true,
                table: true,
                draft: true,

            }
        });
        return order;
    }
}

export { SendOrderService };

import prismaClient from "../../prisma";

interface DetailRequest {
    orderId: string;
}

class DetailOrderService {
    async execute({orderId}: DetailRequest) {

        const orders = await prismaClient.item.findMany({
            where: {
                order_id: orderId
            },
            select: {
                id: true,
                order_id: true,
                product_id: true,
                amount: true ,
                product: true,
                order: true
            }
        });
        return orders;
    }
}

export { DetailOrderService };

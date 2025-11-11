import prismaClient from "../../prisma";

interface ProductRequest {
    table: number;
    name: string;
    
}

class CreateOrderService {
    async execute({table, name}: ProductRequest) {
        const order= await prismaClient.order.create({
            data: {
                table: table,
                name: name
            },
            select: {
                id: true,
                name: true,
                table: true
            }
        })
        if(!order) {
            throw new Error("Order not found");
        }
        return order;
    }
}

export { CreateOrderService };

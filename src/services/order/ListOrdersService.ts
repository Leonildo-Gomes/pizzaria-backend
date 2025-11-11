import prismaClient from "../../prisma";


class ListOrdersService {
    async execute() {
        const orders = await prismaClient.order.findMany({
            where: {
                status: true
            },
            orderBy: {
                created_at: 'desc'
            },
            select: {
                id: true,
                name: true,
                table: true,
                draft: true
            }
        });
        return orders;
    }
}

export { ListOrdersService };

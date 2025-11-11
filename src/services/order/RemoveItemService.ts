import prismaClient from "../../prisma";


interface ItemRequest {
    itemId: string  
}
class RemoveItemService {
    async execute({ itemId }: ItemRequest) {

        if(!itemId) {
            throw new Error("Id incorrect");
        }
        const item = await prismaClient.item.delete({
            where: {
                id: itemId
            } ,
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

export { RemoveItemService };

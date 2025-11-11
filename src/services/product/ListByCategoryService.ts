import prismaClient from "../../prisma";

interface ProductRequest {
    categoryId: string
}
class ListByCategoryService {
    async execute({categoryId}: ProductRequest ) {
        const products = await prismaClient.product.findMany({
            where: {
                category_id: categoryId
            },
            select: {
                id: true,
                name: true,
                description: true,
                price: true,
                banner: true
            }
        });
        return products;
    }
}

export { ListByCategoryService };

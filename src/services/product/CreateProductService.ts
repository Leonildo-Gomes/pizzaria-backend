import prismaClient from '../../prisma';

interface ProductRequest {
    name: string;
    description: string;
    price: string;
    banner: string;
    category_id: string;
}
class CreateProductService {
    async execute({name,description,price,banner, category_id}: ProductRequest) {
        try {
            const product = await prismaClient.product.create({
                data: {
                    name: name,
                    description: description,
                    price: price,
                    banner: banner,
                    category_id: category_id
                },  
                select: {
                    id: true,
                    name: true,
                    description: true,
                    price: true,
                    banner: true
                }
            });
            return product;
        } catch (error) {
            console.log(error);
        }
        
    }
}

export { CreateProductService };

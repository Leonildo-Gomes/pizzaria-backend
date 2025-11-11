interface ProductRequest {
    name: string;
    description: string;
    price: string;
    banner: string;
    category_id: string;
}
declare class CreateProductService {
    execute({ name, description, price, banner, category_id }: ProductRequest): Promise<{
        name: string;
        id: string;
        description: string;
        price: string;
        banner: string;
    }>;
}
export { CreateProductService };
//# sourceMappingURL=CreateProductService.d.ts.map
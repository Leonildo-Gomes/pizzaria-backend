interface ProductRequest {
    categoryId: string;
}
declare class ListByCategoryService {
    execute({ categoryId }: ProductRequest): Promise<{
        name: string;
        id: string;
        description: string;
        price: string;
        banner: string;
    }[]>;
}
export { ListByCategoryService };
//# sourceMappingURL=ListByCategoryService.d.ts.map
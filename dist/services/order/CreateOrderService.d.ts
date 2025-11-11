interface ProductRequest {
    table: number;
    name: string;
}
declare class CreateOrderService {
    execute({ table, name }: ProductRequest): Promise<{
        name: string;
        id: string;
        table: number;
    }>;
}
export { CreateOrderService };
//# sourceMappingURL=CreateOrderService.d.ts.map
interface OrderRequest {
    order_id: string;
}
declare class FinishOrderService {
    execute({ order_id }: OrderRequest): Promise<{
        name: string;
        id: string;
        table: number;
        status: boolean;
    }>;
}
export { FinishOrderService };
//# sourceMappingURL=FinishOrderService.d.ts.map
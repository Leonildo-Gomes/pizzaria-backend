interface OrderRequest {
    orderId: string;
}
declare class RemoveOrderService {
    execute({ orderId }: OrderRequest): Promise<{
        name: string | null;
        id: string;
        created_at: Date | null;
        updated_at: Date | null;
        table: number;
        status: boolean;
        draft: boolean;
    }>;
}
export { RemoveOrderService };
//# sourceMappingURL=RemoveOrderService.d.ts.map
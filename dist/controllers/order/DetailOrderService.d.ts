interface DetailRequest {
    orderId: string;
}
declare class DetailOrderService {
    execute({ orderId }: DetailRequest): Promise<{
        id: string;
        order_id: string;
        product_id: string;
        amount: number;
        product: {
            name: string;
            id: string;
            created_at: Date | null;
            updated_at: Date | null;
            description: string;
            price: string;
            banner: string;
            category_id: string;
        };
        order: {
            name: string | null;
            id: string;
            created_at: Date | null;
            updated_at: Date | null;
            table: number;
            status: boolean;
            draft: boolean;
        };
    }[]>;
}
export { DetailOrderService };
//# sourceMappingURL=DetailOrderService.d.ts.map
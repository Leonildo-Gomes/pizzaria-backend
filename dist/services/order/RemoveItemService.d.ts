interface ItemRequest {
    itemId: string;
}
declare class RemoveItemService {
    execute({ itemId }: ItemRequest): Promise<{
        id: string;
        order_id: string;
        product_id: string;
        amount: number;
    }>;
}
export { RemoveItemService };
//# sourceMappingURL=RemoveItemService.d.ts.map
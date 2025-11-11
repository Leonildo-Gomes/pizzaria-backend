import { Request, Response } from 'express';
import { ListByCategoryService } from "../../services/product/ListByCategoryService";

class ListByCategoryController {
    async handle(request: Request, response: Response) {
        const categoryId = request.query.category_id as string;
        console.log(categoryId);
        const listByCategoryService = new ListByCategoryService();
        const products = await listByCategoryService.execute({ categoryId});

        return response.json(products);
    }
}

export { ListByCategoryController };

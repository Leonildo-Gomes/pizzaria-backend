
import { CreateCategoryService } from "../../services/category/CreateCategoryService";

import { Request, Response } from "express";
class CreateCategoryController {
    async handle( request: Request, response: Response) {
        const { name } = request.body;
        const createCategoryService= new CreateCategoryService();
        const category = await createCategoryService.execute({ name });
        return response.json(category);
    }
}
export { CreateCategoryController };


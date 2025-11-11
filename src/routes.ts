
import { Request, Response, Router } from "express";
import { CreateCategoryController } from "./controllers/category/CreateCategoryController";
import { ListCategoryController } from "./controllers/category/ListCategoryController";
import { AddItemController } from "./controllers/order/AddItemController";
import { CreateOrderController } from "./controllers/order/CreateOrderController";
import { DetailOrderController } from "./controllers/order/DetailOrderController";
import { FinishOrderController } from "./controllers/order/FinishOrderController";
import { ListOrdersController } from "./controllers/order/ListOrdersController";
import { RemoveItemController } from "./controllers/order/RemoveItemController";
import { RemoveOrderController } from "./controllers/order/RemoveOrderController";
import { SendOrderController } from "./controllers/order/SendOrderController";
import { CreateProductController } from "./controllers/product/CreateProductController";
import { ListByCategoryController } from "./controllers/product/ListByCategoryController";
import { AuthUserController } from "./controllers/user/AuthUserController";
import { CreateUserController } from "./controllers/user/CreateUserController";
import { DetailUserController } from "./controllers/user/DetailUserController";
import { isAuthenticated } from './middlewares/isAuthenticated';
const routes = Router();


//const upload = multer(uploadConfig.upload("./tmp"));

routes.get("/teste", (request: Request, response: Response) => {
    //throw new Error("Error de teste");
    response.json({ message: "Hello World!" });
});

//--ROTAS USER
routes.post("/users", new CreateUserController().handle);
routes.post("/session", new AuthUserController().handle);
routes.get("/me",isAuthenticated, new DetailUserController().handle);


//--ROTAS CATEGORY
routes.post("/category",isAuthenticated, new CreateCategoryController().handle);
routes.get("/category",isAuthenticated, new ListCategoryController().handle);



//--ROTAS PRODUCT
//routes.post("/product",isAuthenticated, upload.single("file"),new CreateProductController().handle);
routes.post("/product",isAuthenticated,new CreateProductController().handle);
routes.get("/category/product",isAuthenticated, new ListByCategoryController().handle);


//--ROTAS ORDER
routes.post("/order",isAuthenticated, new CreateOrderController().handle);
routes.delete("/order",isAuthenticated, new RemoveOrderController().handle);

//--ITEMS
routes.post("/order/add",isAuthenticated, new AddItemController().handle);
routes.delete("/order/remove",isAuthenticated, new RemoveItemController().handle);
routes.put("/order/send",isAuthenticated, new SendOrderController().handle);

routes.get("/orders",isAuthenticated, new ListOrdersController().handle);
routes.get("/order/detail",isAuthenticated, new DetailOrderController().handle);
routes.put("/order/finish",isAuthenticated, new FinishOrderController().handle);

export { routes };


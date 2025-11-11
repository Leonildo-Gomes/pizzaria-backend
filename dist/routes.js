"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.routes = void 0;
const express_1 = require("express");
const CreateCategoryController_1 = require("./controllers/category/CreateCategoryController");
const ListCategoryController_1 = require("./controllers/category/ListCategoryController");
const AddItemController_1 = require("./controllers/order/AddItemController");
const CreateOrderController_1 = require("./controllers/order/CreateOrderController");
const DetailOrderController_1 = require("./controllers/order/DetailOrderController");
const FinishOrderController_1 = require("./controllers/order/FinishOrderController");
const ListOrdersController_1 = require("./controllers/order/ListOrdersController");
const RemoveItemController_1 = require("./controllers/order/RemoveItemController");
const RemoveOrderController_1 = require("./controllers/order/RemoveOrderController");
const SendOrderController_1 = require("./controllers/order/SendOrderController");
const CreateProductController_1 = require("./controllers/product/CreateProductController");
const ListByCategoryController_1 = require("./controllers/product/ListByCategoryController");
const AuthUserController_1 = require("./controllers/user/AuthUserController");
const CreateUserController_1 = require("./controllers/user/CreateUserController");
const DetailUserController_1 = require("./controllers/user/DetailUserController");
const isAuthenticated_1 = require("./middlewares/isAuthenticated");
const routes = (0, express_1.Router)();
exports.routes = routes;
//const upload = multer(uploadConfig.upload("./tmp"));
routes.get("/teste", (request, response) => {
    //throw new Error("Error de teste");
    response.json({ message: "Hello World!" });
});
//--ROTAS USER
routes.post("/users", new CreateUserController_1.CreateUserController().handle);
routes.post("/session", new AuthUserController_1.AuthUserController().handle);
routes.get("/me", isAuthenticated_1.isAuthenticated, new DetailUserController_1.DetailUserController().handle);
//--ROTAS CATEGORY
routes.post("/category", isAuthenticated_1.isAuthenticated, new CreateCategoryController_1.CreateCategoryController().handle);
routes.get("/category", isAuthenticated_1.isAuthenticated, new ListCategoryController_1.ListCategoryController().handle);
//--ROTAS PRODUCT
//routes.post("/product",isAuthenticated, upload.single("file"),new CreateProductController().handle);
routes.post("/product", isAuthenticated_1.isAuthenticated, new CreateProductController_1.CreateProductController().handle);
routes.get("/category/product", isAuthenticated_1.isAuthenticated, new ListByCategoryController_1.ListByCategoryController().handle);
//--ROTAS ORDER
routes.post("/order", isAuthenticated_1.isAuthenticated, new CreateOrderController_1.CreateOrderController().handle);
routes.delete("/order", isAuthenticated_1.isAuthenticated, new RemoveOrderController_1.RemoveOrderController().handle);
//--ITEMS
routes.post("/order/add", isAuthenticated_1.isAuthenticated, new AddItemController_1.AddItemController().handle);
routes.delete("/order/remove", isAuthenticated_1.isAuthenticated, new RemoveItemController_1.RemoveItemController().handle);
routes.put("/order/send", isAuthenticated_1.isAuthenticated, new SendOrderController_1.SendOrderController().handle);
routes.get("/orders", isAuthenticated_1.isAuthenticated, new ListOrdersController_1.ListOrdersController().handle);
routes.get("/order/detail", isAuthenticated_1.isAuthenticated, new DetailOrderController_1.DetailOrderController().handle);
routes.put("/order/finish", isAuthenticated_1.isAuthenticated, new FinishOrderController_1.FinishOrderController().handle);
//# sourceMappingURL=routes.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isAuthenticated = isAuthenticated;
const jsonwebtoken_1 = require("jsonwebtoken");
function isAuthenticated(request, response, next) {
    //receber token
    const authorization = request.headers.authorization;
    if (!authorization) {
        return response.status(401).end();
    }
    const [, token] = authorization.split(" ");
    try {
        // validar token
        const { sub } = (0, jsonwebtoken_1.verify)(token, process.env.JWT_SECRET);
        // recuperar o Id do token e colocar dentro de uma variavel do request
        request.user_id = sub;
        return next();
    }
    catch (err) {
        return response.status(401).end();
    }
}
//# sourceMappingURL=isAuthenticated.js.map
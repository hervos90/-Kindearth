"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const postCategory_routes_1 = __importDefault(require("./routes/postCategory.routes"));
const app = (0, express_1.default)();
app.use(express_1.default.json()); // pour lire le body JSON
app.use('/api', postCategory_routes_1.default); // /api/users
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
exports.default = app;

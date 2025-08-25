"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const postCategory_controller_1 = require("../controllers/postCategory.controller");
const router = (0, express_1.Router)();
router.get('/getPostCategories', postCategory_controller_1.getPostCategories);
router.post('/createPostCategory', postCategory_controller_1.createPostCategory);
exports.default = router;

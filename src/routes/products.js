import express from "express";
import {prisma} from "../db/prisma.js";
import {productCreateSchema}from "../validation/productSchema.js";

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const result = productCreateSchema.safeParse(req.body);
        const parsed = productCreateSchema.safeParse(req.body);

        if(!parsed.success){
            return res.status(400).json({error: "validation_error", details: parsed.error.issues});
        }

        const created = await prisma.product.create({data: parsed.data});
         res.status(201).json(created)
        if(!result.success){
            console.log("Dados recebidos:", req.body);
            return res.status(400).json(result.error.issues);
        }

            console.log(parsed);

    }catch(e){
        res.status(500).json({
            error: "server_error", 
            details: e.message
        });
    }
    
});

router.get("/", async (req, res) => {
    const products = await prisma.product.findMany({
        orderBy: {id: "desc"},
    });

    res.json(products);
});


export default router;
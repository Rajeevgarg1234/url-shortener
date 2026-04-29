import express from 'express';
import { Hmac } from 'node:crypto';

const router = express.Router();

router.post('/signup', async (req,res) => {
    const { name , email , password } = req.body;

    const salt = 

});

export default router;

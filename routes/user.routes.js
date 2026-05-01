import express from 'express';
import { createHmac, randomBytes } from 'node:crypto';
import { eq } from 'drizzle-orm';
import { db } from '../db/index.js'
import { userTable } from '../models/index.js';

const router = express.Router();

router.post('/signup', async (req, res) => {
    const { firstname, lastname, email, password } = req.body;
    if (!firstname) return res.status(400).json({ error: 'kindly enter the first name' });
    if (!email) return res.status(400).json({ error: 'kindly enter the email' });
    if (!password) return res.status(400).json({ error: 'kindly enter the password' });


    const [existingUser] = await db
        .select({
            id: userTable.id,
        })
        .from(userTable)
        .where(eq(userTable.email, email));

    if (existingUser) return res.status(400).json({ error: `user with this ${email} already exist` });

    const salt = randomBytes(256).toString('hex');
    const hashPassword = createHmac('sha256', salt).update(password).digest('hex');

    const user = db.insert({
        email,
        firstname,
        lastname,
        salt,
        password: hashPassword,
    }).returning({ id: userTable.id });

    return res.status(201).json({ data: { userId: user.id }});

});

export default router;
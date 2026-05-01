import express from 'express';
import { getUserByEmail } from '../services/user.service.js'
import { db } from '../db/index.js'
import { userTable } from '../models/index.js';
import { signupPostRequestBodySchema , loginRequestBodySchema } from '../validation/request.validation.js';
import { hashedPasswordWithSalt } from '../utils/hash.js';
import { generatejwttoken } from '../utils/token.js';
import { createUser } from '../services/user.service.js';
import { createHmac, randomBytes } from 'node:crypto';


const router = express.Router();
router.post('/signup', async (req, res) => {
    const validationResult = await signupPostRequestBodySchema.safeParseAsync(req.body);

    if(validationResult.error){
        return res.status(400).json({error: validationResult.error.format()});
    }

    const { firstname, lastname, email , password } = validationResult.data;

    const existingUser = await getUserByEmail(email);

    if (existingUser) return res.status(400).json({ error: `user with this ${email} already exist` });

    const { salt , password: hashPassword } = hashedPasswordWithSalt(password);

    const newUser  = await createUser(firstname,lastname,email, salt, hashPassword);
    return res.status(201).json({ data: newUser.userId });
});

router.post('/login', async(req,res) => {
    const validationResult = await loginRequestBodySchema.safeParseAsync(req.body);
        if(validationResult.error){
        return res.status(400).json({error: validationResult.error.format()});
    }
    const { email,password } = validationResult.data;

    const existingUser = await getUserByEmail(email);
    if(!existingUser) return res.status(400).json({ error: `the email ${email} is not registered !kindly signup`}); 

    const { password: hashPassword } = hashedPasswordWithSalt(password,existingUser.salt);
    if(hashPassword != existingUser.password){
        return res.status(401).json({ error: 'Invalid Password'});
    }

    const token = generatejwttoken({id: existingUser.id });
    return res.status(200).json({data:{token}});

});

export default router;
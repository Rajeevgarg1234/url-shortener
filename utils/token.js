import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;

export function generatejwttoken(payload){
    const token = jwt.sign(payload,JWT_SECRET);
    return token;
}

import { compare } from 'bcryptjs';
import { sign } from 'jsonwebtoken';
import prismaClient from '../../prisma';
interface AuthRequest {
    email: string;
    password: string;
   
}

class AuthUserService {
    async execute({email, password} : AuthRequest) {
        if(!email) {
            throw new Error("Email incorrect");
        }

        //verificar email
        const user = await prismaClient.user.findFirst({
            where: {
                email: email
            },
        });
        
        if(!user) {
            throw new Error("User/password incorrect");
        }
        //verificar senha
        const passwordMatch = await compare(password, user.password);
        if(!passwordMatch) {
            throw new Error("Password incorrect");
        }

        //gerar token
        const token = sign(
            {
                name: user.name,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                subject: user.id,
                expiresIn: "30d"
            }
        )

        return { 
            id: user.id,
            name: user.name,
            email: user.email,
            token: token
         };
    }
}

export { AuthUserService };

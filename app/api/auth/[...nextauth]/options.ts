import {NextAuthOptions} from "next-auth"
import CredentailsProvider from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import prisma from "@/lib/db"

export const authOptions: NextAuthOptions {
    providers: [
        CredentailsProvider({
            id: "credentials",
            name: "Credentials", 
            credentials: {
                username: { label: "Email", type: "text" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials: any): Promise<any> {
                try {
                    const user = await prisma.user.findFirst({
                        where: {
                            email: credentials.identifier
                        }
                    })
    
                    if (!user) {
                        throw new Error("NO user found with this email")
                    }
    
                    if (!user.isVerified) {
                        throw new Error("Plz Verify your acount first")
                    }
    
                    const isPasswordCorrect = await bcrypt.compare(credentials.password, user.password)
    
                    if (isPasswordCorrect) {
                        return user
                    } else {
                        throw new Error("Incorrect password")
                    }
                } catch (error) {
                    console.log("error while sign-in: ", error)
                    throw new Error("error while sign-in")
                }
            }
        })
    ], 
    pages: {
        signIn: "/sign-in"        
},
session: {
        strategy: "jwt"
},
secret: process.env.NEXT_AUTH_SECRET,
    callbacks: {
    async jwt({ token, user }) {
        if (user) {
            token._id = user._id.toString()
            token.isVerified = user.isVerified
            token.isAccceptingMsg = user.isAccceptingMsg
            token.username = user.username
        }
    },
    async session({ token, session }) {
        if (token) {
            session.user._id = token._id
            session.user.isVerified = token.isVerified
            session.user.isAccceptingMsg = token.isAccceptingMsg
            session.user.username = token.username
        }
    }
        }
}
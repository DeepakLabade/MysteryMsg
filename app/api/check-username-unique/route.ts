import prisma from "@/lib/db"
import z from "zod"

export async function GET(request: Request) {

    const usernameSchema = z.object({
        username: z.string().min(2).max(20)
    })

    try {
        const {searchParams} = new URL(request.url)
        const queryParam = {
            username: searchParams.get('username')
        }

        const parsedData = usernameSchema.safeParse(queryParam)

        if(!parsedData.success) {
            return Response.json({
                msg: "Invalid credentials",
                success: false,
                error: parsedData.error.format().username?._errors || []
            }, {
                status: 401
            })
        }

        const existingVerifiedUsername = await prisma.user.findFirst({
            where: {
                username: parsedData.data.username,
                isVerified: true
            }
        })

        if(!existingVerifiedUsername) {
            return Response.json({
                msg: "username already taken",
                success: false
            }, {
                status: 411
            })
        }

        return Response.json({
            msg: "username available",
            success: true
        }, {status: 200})

    } catch (error) {
        console.log("error while checking unique username")
        return Response.json({
              success: false,
            msg: "Error while checking unique username"
        }, {
            status: 500
        })
    }
}
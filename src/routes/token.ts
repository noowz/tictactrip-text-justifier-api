import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { randomUUID } from "node:crypto";
import { z } from "zod";

interface IBody {
    email: string;
};

export async function tokenRoute(app: FastifyInstance) {
    app.post("/api/token", {
        schema: {
            body: z.object({
                email: z.email()
            })
        }
    }, async (request: FastifyRequest<{ Body: IBody }>, reply: FastifyReply) => {
        try {
            const { email } = request.body;

            const emailData = await app.redis.get(`email:${email}`);

            if (emailData) {
                return reply.send({
                    token: JSON.parse(emailData).token
                });
            };

            const token = randomUUID();

            await app.redis.set(`token:${token}`, JSON.stringify({
                email
            }));

            await app.redis.set(`email:${email}`, JSON.stringify({
                token
            }));

            return reply
                .code(201)
                .send({
                    token
                });
        } catch (error) {
            return reply.send(error);
        };
    });
};
import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { InvalidTokenError, MissingAuthHeaderError, PaymentRequiredError } from "../lib/errors";
import { justifyText } from "../utils/justifyText";

export async function justifyRoute(app: FastifyInstance) {
	app.post("/api/justify", {
		schema: {
			body: z.string().min(1)
		}
	}, async (request: FastifyRequest<{ Body: string }>, reply: FastifyReply) => {
		try {
			const authHeader = request.headers.authorization;

			if (!authHeader?.startsWith("Bearer ")) {
				throw new MissingAuthHeaderError();
			};

			const token = authHeader.split(" ")[1];

			const tokenData = await app.redis.get(`token:${token}`);

			if (!tokenData) {
				throw new InvalidTokenError();
			};

			const text = request.body;

			const wordCount = text.trim().split(/\s+/).length;

			const currentCount = parseInt((await app.redis.get(`usage:${token}`)) || "0");

			const limit = Number(process.env.WORD_LIMIT);

			if (currentCount + wordCount > limit) {
				throw new PaymentRequiredError();
			};

			await app.redis.incrby(`usage:${token}`, wordCount);
			await app.redis.expire(`usage:${token}`, 24 * 60 * 60);

			const justified = justifyText(text, Number(process.env.JUSTIFY_WIDTH));

			reply.header("Content-Type", "text/plain");

			return reply.send(justified);
		} catch (error) {
			return reply.send(error);
		};
	});
};
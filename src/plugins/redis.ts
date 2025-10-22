import fastifyRedis from "@fastify/redis";
import { FastifyInstance } from "fastify";
import fastifyPlugin from "fastify-plugin";

async function dbConnector(app: FastifyInstance) {
	await app.register(fastifyRedis, {
		url: process.env.REDIS_URL
	});
};

export default fastifyPlugin(dbConnector);
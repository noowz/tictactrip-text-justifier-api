import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { author, contributors, description, name, repository, version } from "../../package.json";
import { formatUptime } from "../utils/formatUptime";

export async function homeRoute(app: FastifyInstance) {
	app.get("/", async (request: FastifyRequest, reply: FastifyReply) => {
		const uptime = process.uptime();

		return {
			name,
			version,
			description,
			author,
			contributors,
			repository: repository.url,
			uptime: formatUptime(uptime)
		};
	});
};
"use strict";

import cors from "@fastify/cors";
import "dotenv/config";
import Fastify, { FastifyInstance } from "fastify";
import { serializerCompiler, validatorCompiler, ZodTypeProvider } from "fastify-type-provider-zod";
import dbConnector from "./plugins/redis";
import { homeRoute } from "./routes/home";
import { justifyRoute } from "./routes/justify";
import { tokenRoute } from "./routes/token";
import { verifyConfig } from "./utils/verifyConfig";

const app: FastifyInstance = Fastify({
	logger: true
}).withTypeProvider<ZodTypeProvider>();

async function startServer() {
	try {
		await verifyConfig();

		app.register(cors, {
			origin: process.env.ORIGIN_URL
		});

		app.setValidatorCompiler(validatorCompiler);
		app.setSerializerCompiler(serializerCompiler);

		app.register(dbConnector);

		app.register(homeRoute);
		app.register(justifyRoute);
		app.register(tokenRoute);

		app.listen(
			process.env.NODE_ENV === "production"
				? {
					host: "0.0.0.0",
					port: Number(process.env.SERVER_PORT)
				} : {
					port: Number(process.env.SERVER_PORT)
				},
			(error) => {
				if (error) {
					app.log.error(error);

					process.exit(1);
				};
			}
		);
	} catch (error) {
		console.error(error);
	};
};

startServer();
export async function verifyConfig() {
	if (!process.env.NODE_ENV) {
		console.error("[ERROR] La variable d'environnement NODE_ENV n'est pas définie.");

		process.exit(1);
	} else if (typeof process.env.NODE_ENV !== "string") {
		console.error("[ERROR] La variable d'environnement NODE_ENV doit être une chaîne de caractères.");

		process.exit(1);
	} else if (process.env.NODE_ENV !== "development" && process.env.NODE_ENV !== "production") {
		console.error("[ERROR] La variable d'environnement NODE_ENV doit être 'development' ou 'production'.");

		process.exit(1);
	};

	if (!process.env.SERVER_PORT) {
		console.error("[ERROR] La variable d'environnement SERVER_PORT n'est pas définie.");

		process.exit(1);
	} else if (isNaN(Number(process.env.SERVER_PORT))) {
		console.error("[ERROR] La variable d'environnement SERVER_PORT doit être un nombre.");

		process.exit(1);
	};

	if (!process.env.ORIGIN_URL) {
		console.error("[ERROR] La variable d'environnement ORIGIN_URL n'est pas définie.");

		process.exit(1);
	} else if (typeof process.env.ORIGIN_URL !== "string") {
		console.error("[ERROR] La variable d'environnement ORIGIN_URL doit être une chaîne de caractères.");

		process.exit(1);
	} else {
		try {
			new URL(process.env.ORIGIN_URL);
		} catch {
			console.error("[ERROR] La variable d'environnement ORIGIN_URL doit être une URL valide.");

			process.exit(1);
		};
	};

	if (!process.env.REDIS_URL) {
		console.error("[ERROR] La variable d'environnement REDIS_URL n'est pas définie.");

		process.exit(1);
	} else if (typeof process.env.REDIS_URL !== "string") {
		console.error("[ERROR] La variable d'environnement REDIS_URL doit être une chaîne de caractères.");

		process.exit(1);
	};

	if (!process.env.WORD_LIMIT) {
		console.error("[ERROR] La variable d'environnement WORD_LIMIT n'est pas définie.");

		process.exit(1);
	} else if (isNaN(Number(process.env.WORD_LIMIT))) {
		console.error("[ERROR] La variable d'environnement WORD_LIMIT doit être un nombre.");

		process.exit(1);
	};

	if (!process.env.JUSTIFY_WIDTH) {
		console.error("[ERROR] La variable d'environnement JUSTIFY_WIDTH n'est pas définie.");

		process.exit(1);
	} else if (isNaN(Number(process.env.JUSTIFY_WIDTH))) {
		console.error("[ERROR] La variable d'environnement JUSTIFY_WIDTH doit être un nombre.");

		process.exit(1);
	};
};
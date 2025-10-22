import { createError } from "@fastify/error";

export const MissingAuthHeaderError = createError("ERR_MISSING_AUTH_HEADER", "L'en-tête d'authentication 'Bearer' est manquant", 401);
export const InvalidTokenError = createError("ERR_INVALID_TOKEN", "Token invalide ou expiré", 401);
export const PaymentRequiredError = createError("ERR_PAYMENT_REQUIRED", "Limite de mots quotidienne dépassée", 402);
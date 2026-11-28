// Read the port from environment variables.
// If PORT isn't available, use 5000.

export const PORT = Number(process.env.PORT) || 5000;

export const NODE_ENV = process.env.NODE_ENV || "development";
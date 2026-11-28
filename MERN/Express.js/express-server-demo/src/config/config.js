// Read values from environment variables
const config = {
    port: Number(process.env.PORT) || 5000,

    host: process.env.HOST || "127.0.0.1",

    environment: process.env.NODE_ENV || "development"
};

export default config;
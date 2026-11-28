const config = {

    // Convert PORT from string to number
    port: Number(process.env.PORT) || 5000,

    // Server host
    host: process.env.HOST || "127.0.0.1",

    // Application environment
    environment: process.env.NODE_ENV || "development"
};

export default config;
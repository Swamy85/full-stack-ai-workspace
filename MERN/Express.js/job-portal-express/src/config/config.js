// Central application configuration

const config = {
    port: Number(
        process.env.PORT || 3000
    ),

    environment:
        process.env.NODE_ENV || "development"
};

export default config;
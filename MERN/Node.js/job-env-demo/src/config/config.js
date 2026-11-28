// Read and convert environment variables
const port = Number(
    process.env.PORT || 3000
);

const appName =
    process.env.APP_NAME || "Node Application";

const nodeEnv =
    process.env.NODE_ENV || "development";

const debug =
    process.env.DEBUG === "true";

// Export configuration
const config = {
    port,
    appName,
    nodeEnv,
    debug
};

export default config;
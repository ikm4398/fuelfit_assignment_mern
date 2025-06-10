module.exports = {
  apps: [
    {
      name: "fuelfit-backend",
      script: "./server.js",
      cwd: "./backend",
      watch: true,
    },
    {
      name: "fuelfit-frontend",
      script: "npm",
      args: "start",
      cwd: "./frontend",
      watch: false,
    },
  ],
};

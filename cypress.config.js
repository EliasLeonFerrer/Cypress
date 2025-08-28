const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'zmc9ce',
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      config.browser="chrome";
    },
  },
});

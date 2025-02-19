const config = {
    appName: "Speak-Global",
    appDescription:
      "Speak Global is a platform for Strangers to talk any language",
    domainName:
      process.env.NODE_ENV === "development"
        ? "http://localhost:3000"
        : "https://speak-global.com",
  };
  
  export default config;
const APP_NAME = "Relay";

const environment = process.argv[2] || "development";

function displayStartupInformation() {
  console.log("================================");
  console.log(`       ${APP_NAME.toUpperCase()}`);
  console.log("================================");

  console.log(`Environment : ${environment}`);
  console.log(`Node Version: ${process.version}`);
  console.log(`Platform    : ${process.platform}`);
  console.log(`Process ID  : ${process.pid}`);
  console.log(`Started At  : ${new Date().toISOString()}`);

  console.log("================================");
}

displayStartupInformation();
import Startup from "./Startup.js"

function startApplication()
{
    let startup = new Startup();
    startup.loadStructure();
}

startApplication();
import { envs } from "./config/envs.js";
import { Server } from "./server.js"
import { IndexGeneralRoutes } from "./presentation/routes/index.js";



(() => {
    main()
})()


function main() {
    const server = new Server({
        port: envs.PORT,
        path: envs.PUBLIC_PATH,
        router: IndexGeneralRoutes.router
    });
    server.start()
}
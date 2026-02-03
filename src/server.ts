import express, { Router } from 'express'
import path from 'path';
import cors from 'cors';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


interface Settings {
    port: number;
    path?: string;
    router: Router;
}


export class Server {

    private readonly app = express();
    private readonly port: number;
    private readonly path: string;
    private readonly router: Router

    constructor(settings: Settings) {
        const { port, path = 'public', router } = settings;
        this.port = port;
        this.path = path;
        this.router = router
    }

    start() {

        this.app.use(express.json());

        this.app.use(express.urlencoded({ extended: true }));

        this.app.use(cors());

        this.app.use(express.static(this.path));

        this.app.use(this.router);


        console.log('Server running...');

        this.app.get(/^\/(.*)$/, (req, res) => {
            const indexPath = path.join(__dirname, `../../${this.path}/index.html`);
            res.sendFile(indexPath);
        });

        this.app.listen(this.port, () => {
            console.log(`Rouning at: http://localhost:${this.port}`)
        })
    }
}



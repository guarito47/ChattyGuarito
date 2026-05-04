import {
  Application,
  json,
  urlencoded,
  Response,
  Request,
  NextFunction,
} from "express";
import http from "http";
import hpp from "hpp";
import cors from "cors";
import helmet from "helmet";
import cookieSession from "cookie-session";
import HTTP_STATUS from "http-status-codes";
import "express-async-errors";
import compression from "compression";
import { config } from "./config";
//here carefully we use the library name server to dont deconstructing http.server
import { Server } from "socket.io";
import { createClient } from "redis";
import { createAdapte } from "@socket.io/redis-adapter";
//other use por 3000 but thius is used by react by default, so to dont have conflicts
//we set server side 5000 and for react we will use 3000
const SERVER_PORT = 5000;

export class ChattyServer {
  private app: Application;

  constructor(app: Application) {
    this.app = app;
  }
  public start(): void {
    this.securityMiddleware(this.app);
    this.standardMiddleware(this.app);
    this.routesMiddleware(this.app);
    this.globalErrorHandler(this.app);
    this.startServer(this.app);
  }

  private securityMiddleware(app: Application): void {
    app.use(
      //setting our way to handle the cookie s
      cookieSession({
        name: "session", //name of our cokkie to be saved in teh client
        keys: [config.SECRET_KEY_ONE!, config.SECRET_KEY_TWO!],
        maxAge: 24 * 7 * 3600000, //expiracy time of th cookie (milioseconds)here is 7 days valid
        secure: config.NODE_ENV !== "development", //when we move to prod by using httpS will set true
      }),
    );
    app.use(hpp());
    app.use(helmet());
    app.use(
      cors({
        origin: process.env.CLIENT_URL, //allowing all origins, later will be set to client url
        credentials: true, //very importand because we are using cookies we need  in true
        optionsSuccessStatus: 200,
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      }),
    );
  }

  private standardMiddleware(app: Application): void {
    app.use(compression()); //to cpmpress our requests, responses
    app.use(json({ limit: "50mb" })); //to limit the data request/responses to 50 mb
    app.use(urlencoded({ extended: true, limit: "50mb" }));
  }

  private routesMiddleware(app: Application): void {}

  private globalErrorHandler(app: Application): void {}

  private async startServer(app: Application): Promise<void> {
    try {
      //now that our app is reloaded with security and standr midlewares we wrap into httpserver oject
      const httpServer: http.Server = new http.Server(app);
      //and we pass this wraped app into our method to runn it
      this.startHttpServer(httpServer);
    } catch (error) {
      console.log(error);
    }
  }

  private createSocketIO(httpServer: http.Server): void {}

  private startHttpServer(httpServer: http.Server): void {
    httpServer.listen(SERVER_PORT, () => {
      console.log(`Server running  on port ${SERVER_PORT}`);
    });
  }
}

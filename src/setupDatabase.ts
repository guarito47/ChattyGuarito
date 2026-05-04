import mongoose from "mongoose";
import { config } from "./config";
//we are declaring here a function as anonymous and exported as default
//sdo we can name wherever we want whem importing
export default () => {
  const connect = () => {
    mongoose
      .connect(`${config.DATABASE_URL}`)
      .then(() => {
        console.log("Successfully connected to database");
      })
      .catch((error) => {
        console.log("error connecting to database");
        return process.exit(1);
      });
  };
  connect();

  mongoose.connection.on("disconnect", connect);
};

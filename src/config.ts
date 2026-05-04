import dotenv from "dotenv";

dotenv.config({}); //will ingest the .env file from the root path

class Config {
  //String | undefined means can be string or undefined
  public DATABASE_URL: string | undefined;
  public JWT_TOKEN: string | undefined;
  public NODE_ENV: string | undefined;
  public SECRET_KEY_ONE: string | undefined;
  public SECRET_KEY_TWO: string | undefined;
  public CLIENT_URL: string | undefined;

  private readonly DEFAULT_DATABASE_URL =
    "mongodb+srv://edwinguarachi_db_user:iP87VEDH0jsKoxvn@chatty-cluster0.w7l3hui.mongodb.net/";

  constructor() {
    this.DATABASE_URL = process.env.DATABASE_URL || this.DEFAULT_DATABASE_URL;
    this.JWT_TOKEN = process.env.JWT_TOKEN || "12345";
    this.NODE_ENV = process.env.NODE_ENV || "";
    this.SECRET_KEY_ONE = process.env.SECRET_KEY_ONE || "";
    this.SECRET_KEY_TWO = process.env.SECRET_KEY_TWO || "";
    this.CLIENT_URL = process.env.CLIENT_URL || "";
  }

  public validateConfig(): void {
    //check in detail the entries method, it loop along the object the lives inside, in this case
    //through db url, jwr token, node env secret ...etc if one is missing will throw an error

    for (const [key, value] of Object.entries(this)) {
      // if we console.log //['DATABASE_URL','http://..']
      if (value === undefined) {
        throw new Error(`configuration ${key} is undefined.`);
      }
    }
  }
}

export const config: Config = new Config();

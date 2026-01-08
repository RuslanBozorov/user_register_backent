import pool from "../database/config.js";
import bcrypt from "bcrypt";
import Jwt from "jsonwebtoken";
class UserService {
  constructor() {}

  async register(payload) {
    try {
        const { username, email, password } = payload;

    const existUser = await pool.query(
      "select * from users where username = $1 or email=$2",
      [username, email]
    );

    if (existUser.rows.length) {
      return {
        status: 409,
        message: "User already exist",
      };
    }

    const passHash = await bcrypt.hash(password, 10);

    const newUser = await pool.query(
      "insert into users(username,email,password) values($1,$2,$3) RETURNING *",
      [username, email, passHash]
    );
    let id = newUser.rows[0].id;

    return {
      status: 201,
      message: "User register",
      accessToken: Jwt.sign({ id, username }, "shaftoli"),
    };
    } catch (error) {
        return {
      status: 500,
      message: error.message,
    };
    }
  }

  async login(payload){
    const {username,password} = payload

    const existUserName = await pool.query("select * from users where username=$1",[username])

    if(!existUserName.rows.length){
        return {
            status:404,
            message:"Username or password wrong"
        }
    }

    if(!bcrypt.compare(password,existUserName.rows[0].password)){
        return {
            status:404,
            message:"Username or password wrong"
        }
    }


     return {
      status: 201,
      message: "User successfull login",
      accessToken: Jwt.sign({ id:existUserName.rows[0].id, username:existUserName.rows[0].username}, "shaftoli"),
    };

    
  }
}

export default new UserService();

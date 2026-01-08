import userService from "../services/user.service.js";
class UserController {
  constructor() {}

  async register(req, res) {
    const data = await userService.register(req.body);
    return res.status(data.status).json(data);
  }

  async login(req,res){
    const data = await userService.login(req.body)
    return res.status(data.status).json(data);

  }
}

export default new UserController();

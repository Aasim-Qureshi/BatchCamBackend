import { authService } from "../../application/auth/auth.service.js";

export const authController = {
  async signup(req, res) {
    const result = await authService.signup(req.body);
    res.status(201).json(result);
  },

  async login(req, res) {
    const result = await authService.login(req.body);
    res.json(result);
  },

  async refresh(req, res) {
    const result = await authService.refresh(req.body.refreshToken);
    res.json(result);
  },

  async me(req, res) {
    const user = await authService.me(req.userId);
    res.json(user);
  },

  async logout(req, res) {
    await authService.logout(req.userId);
    res.status(204).send();
  },
};

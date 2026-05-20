import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';

export class AuthController {
  static async register(req: Request, res: Response) {
    try {
      const usuario = await AuthService.register(req.body);

      return res.status(201).json({
        sucesso: true,
        usuario
      });
    } catch (error: any) {
      return res.status(400).json({
        sucesso: false,
        mensagem: error.message
      });
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const { email, senha } = req.body;

      const resultado = await AuthService.login(email, senha);

      return res.json({
        sucesso: true,
        ...resultado
      });
    } catch (error: any) {
      return res.status(401).json({
        sucesso: false,
        mensagem: error.message
      });
    }
  }
}
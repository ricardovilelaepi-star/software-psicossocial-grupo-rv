import { Request, Response } from 'express';
import { CampanhaService } from '../services/campanha.service';

export class CampanhaController {
  static async create(req: Request, res: Response) {
    try {
      const campanha = await CampanhaService.create(req.body);

      return res.status(201).json({
        sucesso: true,
        campanha
      });
    } catch (error: any) {
      return res.status(400).json({
        sucesso: false,
        mensagem: error.message
      });
    }
  }

  static async list(req: Request, res: Response) {
    try {
      const campanhas = await CampanhaService.list();

      return res.json({
        sucesso: true,
        campanhas
      });
    } catch (error: any) {
      return res.status(400).json({
        sucesso: false,
        mensagem: error.message
      });
    }
  }
}
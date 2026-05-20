import { Request, Response } from 'express';
import { SetorService } from '../services/setor.service';

export class SetorController {
  static async create(req: Request, res: Response) {
    try {
      const setor = await SetorService.create(req.body);

      return res.status(201).json({
        sucesso: true,
        setor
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
      const setores = await SetorService.list();

      return res.json({
        sucesso: true,
        setores
      });
    } catch (error: any) {
      return res.status(400).json({
        sucesso: false,
        mensagem: error.message
      });
    }
  }
}
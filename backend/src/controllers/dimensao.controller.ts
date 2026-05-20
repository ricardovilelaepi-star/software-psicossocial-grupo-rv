import { Request, Response } from 'express';
import { DimensaoService } from '../services/dimensao.service';

export class DimensaoController {
  static async create(req: Request, res: Response) {
    try {
      const dimensao = await DimensaoService.create(req.body);

      return res.status(201).json({
        sucesso: true,
        dimensao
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
      const dimensoes = await DimensaoService.list();

      return res.json({
        sucesso: true,
        dimensoes
      });
    } catch (error: any) {
      return res.status(400).json({
        sucesso: false,
        mensagem: error.message
      });
    }
  }
}
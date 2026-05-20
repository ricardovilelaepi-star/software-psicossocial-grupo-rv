import { Request, Response } from 'express';
import { DashboardService } from '../services/dashboard.service';

export class DashboardController {
  static async resumoCampanha(req: Request, res: Response) {
    try {
      const { campanhaId } = req.body;

      const resumo = await DashboardService.resumoCampanha(campanhaId);

      return res.json({
        sucesso: true,
        resumo
      });
    } catch (error: any) {
      return res.status(400).json({
        sucesso: false,
        mensagem: error.message
      });
    }
  }
}
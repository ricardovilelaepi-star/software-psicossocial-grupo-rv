import { Request, Response } from 'express';
import { RiskService } from '../services/risk.service';

export class RiskController {
  static async calcularPorDimensao(req: Request, res: Response) {
    try {
      const { campanhaId, dimensaoId } = req.body;

      const resultado = await RiskService.calcularRiscoPorDimensao(
        campanhaId,
        dimensaoId
      );

      return res.json({
        sucesso: true,
        resultado
      });
    } catch (error: any) {
      return res.status(400).json({
        sucesso: false,
        mensagem: error.message
      });
    }
  }
}
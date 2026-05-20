import { Request, Response } from 'express';
import { MatrixService } from '../services/matrix.service';

export class MatrixController {
  static async gerarMatriz(req: Request, res: Response) {
    try {
      const { campanhaId } = req.body;

      const matriz = await MatrixService.gerarMatrizCampanha(campanhaId);

      return res.json({
        sucesso: true,
        matriz
      });
    } catch (error: any) {
      return res.status(400).json({
        sucesso: false,
        mensagem: error.message
      });
    }
  }
}
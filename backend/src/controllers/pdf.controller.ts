import { Request, Response } from 'express';
import { PdfService } from '../services/pdf.service';

export class PdfController {

  static async gerarRelatorio(req: Request, res: Response) {
    try {

      const { campanhaId } = req.body;

      const resultado =
        await PdfService.gerarRelatorioCampanha(
          campanhaId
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

  static async gerarInventario(req: Request, res: Response) {
    try {

      const { campanhaId } = req.body;

      const resultado =
        await PdfService.gerarInventarioPsicossocial(
          campanhaId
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

  static async gerarPgrPsicossocial(
    req: Request,
    res: Response
  ) {
    try {

      const { campanhaId } = req.body;

      const resultado =
        await PdfService.gerarPgrPsicossocial(
          campanhaId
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
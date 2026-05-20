import { Request, Response } from 'express';
import { PerguntaService } from '../services/pergunta.service';

export class PerguntaController {
  static async create(req: Request, res: Response) {
    try {
      const pergunta = await PerguntaService.create(req.body);

      return res.status(201).json({
        sucesso: true,
        pergunta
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
      const perguntas = await PerguntaService.list();

      return res.json({
        sucesso: true,
        perguntas
      });
    } catch (error: any) {
      return res.status(400).json({
        sucesso: false,
        mensagem: error.message
      });
    }
  }
}
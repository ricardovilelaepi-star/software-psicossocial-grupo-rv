import { Request, Response } from 'express';
import { RespostaService } from '../services/resposta.service';

export class RespostaController {

  static async create(req: Request, res: Response) {

    try {

      const resposta = await RespostaService.create(req.body);

      return res.status(201).json({
        sucesso: true,
        resposta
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

      const respostas = await RespostaService.list();

      return res.json({
        sucesso: true,
        respostas
      });

    } catch (error: any) {

      return res.status(400).json({
        sucesso: false,
        mensagem: error.message
      });

    }

  }

}
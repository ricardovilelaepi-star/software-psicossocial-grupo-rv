import { Request, Response } from 'express';
import { EmpresaService } from '../services/empresa.service';

export class EmpresaController {

  static async create(req: Request, res: Response) {

    try {

      const empresa = await EmpresaService.create(req.body);

      return res.status(201).json({
        sucesso: true,
        empresa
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

      const empresas = await EmpresaService.list();

      return res.json({
        sucesso: true,
        empresas
      });

    } catch (error: any) {

      return res.status(400).json({
        sucesso: false,
        mensagem: error.message
      });

    }

  }

}
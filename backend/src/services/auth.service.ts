import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import { prisma } from '../config/database';

const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';

export class AuthService {

  static async register(data: {
    nome: string;
    email: string;
    senha: string;
    consultoriaId: string;
  }) {

    const usuarioExistente = await prisma.usuario.findUnique({
      where: {
        email: data.email
      }
    });

    if (usuarioExistente) {
      throw new Error('Usuário já existe');
    }

    const senhaHash = await bcrypt.hash(data.senha, 10);

    const usuario = await prisma.usuario.create({
      data: {
        nome: data.nome,
        email: data.email,
        senhaHash,
        role: 'SUPER_ADMIN',
        consultoriaId: data.consultoriaId
      }
    });

    return usuario;
  }

  static async login(email: string, senha: string) {

    const usuario = await prisma.usuario.findUnique({
      where: {
        email
      }
    });

    if (!usuario) {
      throw new Error('Usuário não encontrado');
    }

    const senhaCorreta = await bcrypt.compare(
      senha,
      usuario.senhaHash
    );

    if (!senhaCorreta) {
      throw new Error('Senha inválida');
    }

    const token = jwt.sign(
      {
        userId: usuario.id,
        role: usuario.role
      },
      JWT_SECRET,
      {
        expiresIn: '7d'
      }
    );

    return {
      usuario,
      token
    };
  }
}
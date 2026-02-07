import bcrypt from 'bcrypt';
import jwt, { SignOptions } from 'jsonwebtoken';
import { jwtConfig } from '../config/jwt';
import { createError } from '../middlewares/errorHandler';
import { UserCreateDTO, UserResponseDTO } from '../models/User';
import { UserRepository } from '../repositories/userRepository';
import { isValidEmail, isValidPassword } from '../utils/validators';
import { CategoriesService } from './categoriesService';

export class AuthService {
  private userRepository: UserRepository;
  private categoriesService: CategoriesService;

  constructor() {
    this.userRepository = new UserRepository();
    this.categoriesService = new CategoriesService();
  }

  async register(userData: UserCreateDTO): Promise<{ token: string; user: UserResponseDTO }> {
    // Validações
    if (!isValidEmail(userData.email)) {
      throw createError('Email inválido', 400);
    }

    if (!isValidPassword(userData.password)) {
      throw createError('Senha deve ter no mínimo 6 caracteres', 400);
    }

    if (!userData.name || userData.name.trim().length === 0) {
      throw createError('Nome é obrigatório', 400);
    }

    // Verificar se email já existe
    const existingUser = await this.userRepository.findByEmail(userData.email);
    if (existingUser) {
      throw createError('Email já cadastrado', 409);
    }

    // Hash da senha
    const password_hash = await bcrypt.hash(userData.password, 10);

    // Criar usuário
    const user = await this.userRepository.create({
      email: userData.email,
      password: userData.password,
      name: userData.name,
      password_hash,
    });

    // Criar categorias padrão para o novo usuário
    await this.categoriesService.createDefaultCategories(user.id);

    // Gerar token
    const token = this.generateToken(user.id);

    // Retornar dados sem senha
    const userResponse: UserResponseDTO = {
      id: user.id,
      email: user.email,
      name: user.name,
      created_at: user.created_at,
    };

    return { token, user: userResponse };
  }

  async login(email: string, password: string): Promise<{ token: string; user: UserResponseDTO }> {
    // Validações
    if (!email || !password) {
      throw createError('Email e senha são obrigatórios', 400);
    }

    // Buscar usuário
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw createError('Email ou senha inválidos', 401);
    }

    // Verificar senha
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      throw createError('Email ou senha inválidos', 401);
    }

    // Gerar token
    const token = this.generateToken(user.id);

    // Retornar dados sem senha
    const userResponse: UserResponseDTO = {
      id: user.id,
      email: user.email,
      name: user.name,
      created_at: user.created_at,
    };

    return { token, user: userResponse };
  }

  async getUserById(id: number): Promise<UserResponseDTO | null> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      return null;
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      created_at: user.created_at,
    };
  }

  private generateToken(userId: number): string {
    return jwt.sign({ userId }, jwtConfig.secret, { expiresIn: jwtConfig.expiresIn } as SignOptions);
  }

  verifyToken(token: string): { userId: number } {
    try {
      const decoded = jwt.verify(token, jwtConfig.secret) as { userId: number };
      return decoded;
    } catch (error) {
      throw createError('Token inválido ou expirado', 401);
    }
  }
}

import { Injectable, NotFoundException, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { randomUUID } from 'crypto';

export interface UserRecord {
  id: string;
  fullName: string;
  email: string;
  password: string;
  verified: boolean;
  roles: Array<'client' | 'provider' | 'admin'>;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  fullName: string;
  email: string;
  password: string;
  role: 'client' | 'provider';
}

export interface PasswordResetDto {
  token: string;
  password: string;
}

@Injectable()
export class AuthService {
  private users: UserRecord[] = [
    {
      id: 'u-pro-1',
      fullName: 'Laura Pineda',
      email: 'laura@logicai.io',
      password: 'Password123!',
      verified: true,
      roles: ['provider']
    },
    {
      id: 'u-cli-1',
      fullName: 'Ana García',
      email: 'ana@hp.com',
      password: 'Password123!',
      verified: true,
      roles: ['client']
    }
  ];

  private verificationTokens = new Map<string, string>();
  private resetTokens = new Map<string, { email: string; expiresAt: Date }>();

  async login(dto: LoginDto) {
    const user = this.users.find((candidate) => candidate.email === dto.email);
    if (!user || user.password !== dto.password) {
      throw new UnauthorizedException('Credenciales inválidas');
    }
    if (!user.verified) {
      const token = this.issueVerificationToken(user.email);
      return {
        requiresVerification: true,
        verificationToken: token,
        message: 'Tu cuenta aún no está verificada. Revisa tu correo.'
      };
    }
    return {
      accessToken: this.generateToken(),
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        roles: user.roles
      }
    };
  }

  async register(dto: RegisterDto) {
    const existing = this.users.find((candidate) => candidate.email === dto.email);
    if (existing) {
      throw new BadRequestException('El correo ya se encuentra registrado');
    }
    const newUser: UserRecord = {
      id: randomUUID(),
      fullName: dto.fullName,
      email: dto.email,
      password: dto.password,
      verified: false,
      roles: [dto.role]
    };
    this.users.push(newUser);
    const verificationToken = this.issueVerificationToken(newUser.email);
    return {
      userId: newUser.id,
      message: 'Usuario creado. Revisa tu correo electrónico para verificar la cuenta.',
      verificationToken
    };
  }

  async verifyEmail(token: string) {
    const email = this.verificationTokens.get(token);
    if (!email) {
      throw new BadRequestException('Token de verificación inválido o expirado');
    }
    const user = this.users.find((candidate) => candidate.email === email);
    if (user) {
      user.verified = true;
    }
    this.verificationTokens.delete(token);
    return { message: 'Correo verificado correctamente' };
  }

  async requestPasswordReset(email: string) {
    const user = this.users.find((candidate) => candidate.email === email);
    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }
    const token = this.generateToken();
    this.resetTokens.set(token, {
      email,
      expiresAt: new Date(Date.now() + 1000 * 60 * 30)
    });
    return {
      token,
      message: 'Si el correo existe, enviaremos un enlace de restablecimiento (simulado).'
    };
  }

  async resetPassword(dto: PasswordResetDto) {
    const entry = this.resetTokens.get(dto.token);
    if (!entry || entry.expiresAt.getTime() < Date.now()) {
      throw new BadRequestException('Token de recuperación inválido o expirado');
    }
    const user = this.users.find((candidate) => candidate.email === entry.email);
    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }
    user.password = dto.password;
    this.resetTokens.delete(dto.token);
    return { message: 'Contraseña actualizada correctamente' };
  }

  private issueVerificationToken(email: string): string {
    const token = this.generateToken();
    this.verificationTokens.set(token, email);
    return token;
  }

  private generateToken(): string {
    return randomUUID().replace(/-/g, '');
  }
}

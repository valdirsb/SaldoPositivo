import dotenv from 'dotenv';

dotenv.config();

export const jwtConfig: {
  secret: string;
  expiresIn: string;
} = {
  secret: process.env.JWT_SECRET || 'your_super_secret_jwt_key_change_this',
  expiresIn: process.env.JWT_EXPIRES_IN || '7d',
};

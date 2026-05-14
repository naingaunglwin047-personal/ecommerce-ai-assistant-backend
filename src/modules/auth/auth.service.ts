import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { AccessTokenPayload } from 'src/interfaces/jwt.interface';
import { SignOptions } from 'jsonwebtoken';
import { IApiResponse } from 'src/interfaces/api-response.interface';
import { LoginResponse } from 'src/interfaces/user.interface';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from '../user/entities/user.entity';
import { Repository } from 'typeorm';
import * as argon2 from 'argon2';

@Injectable()
export class AuthService {
	constructor(
		private jwtService: JwtService,
		@InjectRepository(Users)
		private readonly userRepository: Repository<Users>,
	) { }

	async login(email: string, password: string): Promise<IApiResponse<LoginResponse>> {
		const user = await this.userRepository.findOne({ where: { email } });

		if (!user) throw new UnauthorizedException('Invalid credentials');

		const isMatch = await argon2.verify(user.password_hash, password);
		if (!isMatch) throw new UnauthorizedException('Invalid credentials');

		const tokens = await this.generateTokens(user);

		await this.userRepository.update(user.id, {
			refresh_token: tokens.refreshToken,
		});

		return {
			success: true,
			statusCode: 200,
			data: {
				user: {
					id: user.id,
					email: user.email,
					role: user.role,
					is_active: user.is_active,
					is_verified: user.is_verified,
					created_at: user.created_at,
					updated_at: user.updated_at,
					deleted_at: user.deleted_at,
				},
				tokens: {
					access_token: tokens.accessToken,
					refresh_token: tokens.refreshToken,
				}
			},
			timestamp: new Date().toISOString(),
		};
	}

	async generateTokens(user: any) {
		const ACCESS_EXPIRES: SignOptions['expiresIn'] = '15m';
		const REFRESH_EXPIRES: SignOptions['expiresIn'] = '7d';

		const accessToken = this.jwtService.sign(
			{
				sub: user.id,
				email: user.email,
				role: user.role,
				type: 'access',
			} as AccessTokenPayload,
			{
				secret: process.env.JWT_ACCESS_SECRET!,
				expiresIn: ACCESS_EXPIRES,
			},
		);

		const refreshToken = this.jwtService.sign(
			{
				sub: user.id,
				type: 'refresh',
			} as AccessTokenPayload,
			{
				secret: process.env.JWT_REFRESH_SECRET!,
				expiresIn: REFRESH_EXPIRES,
			},
		);

		return { accessToken, refreshToken };
	}

	async refreshToken(refreshToken: string) {
		try {
			const payload = this.jwtService.verify(refreshToken, {
				secret: process.env.JWT_REFRESH_SECRET,
			});

			const user = await this.userRepository.findOne({
				where: { id: payload.sub },
			});

			if (!user || user.refresh_token !== refreshToken) {
				throw new UnauthorizedException('Invalid refresh token');
			}

			const tokens = await this.generateTokens(user);

			await this.userRepository.update(user.id, {
				refresh_token: tokens.refreshToken,
			});

			return tokens;
		} catch {
			throw new UnauthorizedException('Token expired or invalid');
		}
	}

	async logout(userId: string) {
		await this.userRepository.update(userId, {
			refresh_token: null,
		});

		return { message: 'Logged out successfully' };
	}
}
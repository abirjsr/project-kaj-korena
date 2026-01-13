import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,   // 👈 very important
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: 'postgresql://postgres:tlNLkSrzCNlkaPHxngisMmoYIDfaJjqW@maglev.proxy.rlwy.net:33322/railway',
      autoLoadEntities: true,
      synchronize: true,
    }),
    AdminModule,
  ],
})
export class AppModule {}

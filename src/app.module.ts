import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { SharedModule } from './shared/shared.module';
import { PostsModule } from './posts/posts.module';
import { ConfigModule } from '@nestjs/config';

@Module({
    imports: [UsersModule, PostsModule, SharedModule,
    ConfigModule.forRoot({
        isGlobal: true, 
        envFilePath: '.env',
    }),
    ],
    controllers: [],
    providers: [],
})
export class AppModule {}

import { Module } from '@nestjs/common';
import { PostsController } from './posts.controller';
import { UsersModule } from 'src/users/users.module';
import { PostsService } from './providers/posts.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Post } from './post.entity';
// import { MetaOptionsModule } from 'src/meta-options/meta-options.module';
import { MetaOption } from 'src/meta-options/meta-option.entity';
import { PaginationModule } from 'src/common/pagination/pagination.module';
import { TagsModule } from 'src/tags/tags.module';

@Module({
  controllers: [PostsController],
  providers: [PostsService],
  imports: [
    UsersModule,
    TypeOrmModule.forFeature([Post, MetaOption]),
    PaginationModule,
    TagsModule,
  ],
})
export class PostsModule {}

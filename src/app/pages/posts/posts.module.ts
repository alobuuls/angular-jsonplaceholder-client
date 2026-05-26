import { NgModule } from '@angular/core';
import { PostsComponent } from './posts.component';
import { PostsRoutingModule } from './posts.routing.module';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  declarations: [
    PostsComponent,
  ],
  imports: [
    SharedModule,
    PostsRoutingModule,
  ]
})
export class PostsModule {}

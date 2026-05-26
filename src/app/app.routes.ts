import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'posts',
    loadChildren: () => import('src/app/pages/posts/posts.module'). then(m => m.PostsModule)
  },

  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'posts'
  },

  {
    path: '**',
    redirectTo: 'posts'
  }
];

import { Component, OnInit } from '@angular/core';
import { ApiJsonPlaceholderService } from '../../services/api-json-placeholder.service';
import { Subscription } from 'rxjs';
import { IPosts } from 'src/app/interfaces/api-jsonplaceholder.interface';

@Component({
  selector: 'app-posts',
  templateUrl: './posts.component.html',
})
export class PostsComponent implements OnInit {

  posts: IPosts[] = [];
  error: string | null = null;
  loading: boolean = false;
  suscriptions: Subscription = new Subscription;

  constructor( private _json: ApiJsonPlaceholderService ) { }

  ngOnInit(): void {
    this.getPosts();
  }

  getPosts() {
    this.loading = true;

    let susPosts = this._json.getPosts().subscribe(
      res => {
        this.posts = res;
        this.loading = false;
      },
      err => {
        this.loading = false;
        this.error = 'Ha ocurrido un error';
      }
    );

    this.suscriptions.add(susPosts)
  }

  ngOnDestroy(): void {
    this.suscriptions.unsubscribe();
  }
}

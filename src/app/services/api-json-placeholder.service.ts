import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { IPosts } from '../interfaces/api-jsonplaceholder.interface';

@Injectable({
  providedIn: 'root'
})
export class ApiJsonPlaceholderService {

  private baseUrl = environment.apiJsonEndpointBaseUrl;
  private urlPosts = `${this.baseUrl}/posts`;

  constructor( private http: HttpClient) {}

  getPosts(): Observable<IPosts[]> {
    return this.http.get<IPosts[]>(this.urlPosts);
  }
}

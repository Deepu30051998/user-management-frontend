import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
      providedIn: 'root'
})
export class ApiService {
      baseUrl: any = '';

      constructor(
            private http: HttpClient) {
            this.baseUrl = `http://localhost:7500/`;
      }

      public sendPostRequest<t>(path: string, data: any = null, url: string = this.baseUrl, options = this.getPostOptions()) {
            return this.http.post<t>(url + path, data, options);
      }

      public sendGetRequest<t>(path: string, params: any = null, url: string = this.baseUrl): Observable<t> {
            const httpParams = new HttpParams({
                  fromObject: params
            });
            return this.http.get<t>(url + path, { params: httpParams });
      }

      private getPostOptions() {
            const httpHeaders = new HttpHeaders({
                  'Content-Type': 'application/json'
            });
            return {
                  headers: httpHeaders
            };
      }
}

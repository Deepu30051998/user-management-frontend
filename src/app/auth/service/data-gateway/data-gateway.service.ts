import { Injectable } from '@angular/core';
import { LoginRequest } from '../../models/login-request.model';
import { Observable } from 'rxjs';
import { LoginResponse } from '../../models/login-response.model';
import { ApiService } from '../api/api.service';
import { Routes } from '../../../core/models/routes';
import { UserModel, UserRequestModel } from '../../models/user.model';

@Injectable({
      providedIn: 'root'
})
export class DataGatewayService {

      constructor(public apiService: ApiService) {
      }

      loginUser(user: LoginRequest): Observable<LoginResponse> {
            return this.apiService.sendPostRequest<LoginResponse>(Routes.userLogin, user)
      }

      registerUser(user: UserRequestModel): Observable<UserModel> {
            return this.apiService.sendPostRequest<UserModel>(Routes.registerUser, user)
      }

}

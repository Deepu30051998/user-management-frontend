import { Injectable } from '@angular/core';
import { LoginRequest } from '../../models/login-request.model';
import { DataGatewayService } from '../data-gateway/data-gateway.service';
import { UserModel } from '../../models/user.model';

@Injectable({
      providedIn: 'root'
})
export class AuthService {
      loggedInUser: any;

      constructor(private dataGatewayService: DataGatewayService) {
      }

      loginUser(user: LoginRequest) {
            return this.dataGatewayService.loginUser(user)
      }

      setUser(user: UserModel) {
            this.loggedInUser = user;
      }

      getUser(): UserModel {
            return this.loggedInUser;
      }
}

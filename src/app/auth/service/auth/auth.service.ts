import { Injectable } from '@angular/core';
import { LoginRequest } from '../../models/login-request.model';
import { DataGatewayService } from '../data-gateway/data-gateway.service';

@Injectable({
      providedIn: 'root'
})
export class AuthService {

      constructor(private dataGatewayService: DataGatewayService) {
      }

      loginUser(user: LoginRequest) {
            return this.dataGatewayService.loginUser(user)
      }
}

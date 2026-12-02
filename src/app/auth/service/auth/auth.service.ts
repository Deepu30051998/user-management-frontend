import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { LoginRequest } from '../../models/login-request.model';
import { LoginResponse } from '../../models/login-response.model';
import { DataGatewayService } from '../data-gateway/data-gateway.service';

@Injectable({
      providedIn: 'root'
})
export class AuthService {

      constructor(private dataGatewayService: DataGatewayService) {
      }

      loginUser(user: LoginRequest) {
            return this.dataGatewayService.loginUser(user).pipe(
                  map((user: LoginResponse) => {
                        return user;
                  })
            );
      }
}

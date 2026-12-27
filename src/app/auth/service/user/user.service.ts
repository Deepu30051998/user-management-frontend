import { Injectable } from '@angular/core';
import { DataGatewayService } from '../data-gateway/data-gateway.service';
import { UserModel, UserRequestModel } from '../../models/user.model';
@Injectable({
    providedIn: 'root'
})
export class UserService {

    constructor(private dataGatewayService: DataGatewayService) {
    }

    registerUser(user: UserRequestModel) {
        return this.dataGatewayService.registerUser(user)
    }

}

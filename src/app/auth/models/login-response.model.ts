import { UserModel } from "./user.model";

export interface LoginResponse {
  token: string;
  user: UserModel;
}

import { Role } from "src/enum/role.interface";

export interface ResponseUser {
  id: string;
  email: string;
  role: Role;
  is_active: boolean;
  is_verified: boolean;
  created_at: Date;
  updated_at: Date;
  deleted_at: Date;
}
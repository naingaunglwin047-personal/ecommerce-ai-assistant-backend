import { Role } from "src/enum/role.interface";
import { PreferredLongevity, PreferredSillage, SensitivityLevel, SkinType, UserGender } from "src/enum/user-profile.interface";

export interface ResponseUserProfile {
  id: string;
	gender?: UserGender;
	skin_type: SkinType;
	sensitivity_level: SensitivityLevel;
	preferred_longevity: PreferredLongevity;
	preferred_sillage: PreferredSillage;
	created_at: Date;
	updated_at: Date;
}
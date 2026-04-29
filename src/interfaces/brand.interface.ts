export interface BrandResponse {
  id: string;
  name: string;
  origin_country: string;
  description?: string;
  created_at: Date;
  updated_at: Date;
  deleted_at: Date | null;
}

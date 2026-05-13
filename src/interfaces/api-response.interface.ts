export interface IApiResponse<T> {
  success: boolean;
  statusCode: number;
  message?: string;
  data: T;
  timestamp: string;
}


export interface IPaginatedResponse<T> extends IApiResponse<T> {
  pagination: {
    total: number;
    offset: number;
    limit: number;
  };
}
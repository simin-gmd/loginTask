export default interface ApiResponse<T = any> {
  data: T | null;
  error: any;
  status: boolean;
}

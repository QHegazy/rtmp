class SuccessResponse<T> {
  message: string;
  data: T;

  constructor(message: string, data: T) {
    this.message = message;
    this.data = data;
  }
}

class ErrorResponse<T = any> {
  message: string;
  error: T;

  constructor(message: string, error: T) {
    this.message = message;
    this.error = error;
  }
}


export { SuccessResponse,ErrorResponse };
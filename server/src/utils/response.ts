import { Response } from 'express';
import { ApiResponse, HTTP_STATUS } from '@polling-platform/shared-types';

export class ApiResponseUtil {
  static success<T>(
    res: Response,
    data: T,
    message = 'Success',
    statusCode: number = HTTP_STATUS.OK
  ) {
    const response: ApiResponse<T> = {
      success: true,
      data,
      message,
    };
    return res.status(statusCode).json(response);
  }

  static error(res: Response, message: string, statusCode: number = HTTP_STATUS.BAD_REQUEST) {
    const response: ApiResponse = {
      success: false,
      error: message,
    };
    return res.status(statusCode).json(response);
  }

  static created<T>(res: Response, data: T, message = 'Created successfully') {
    return this.success(res, data, message, HTTP_STATUS.CREATED);
  }

  static noContent(res: Response) {
    return res.status(HTTP_STATUS.NO_CONTENT).send();
  }
}

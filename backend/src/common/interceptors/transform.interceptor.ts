import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

@Injectable()
export class TransformInterceptor<T>
  implements NestInterceptor<T, ApiResponse<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ApiResponse<T>> {
    return next.handle().pipe(
      map((data) => {
        // If the data already contains custom success and message properties
        if (data && typeof data === 'object' && 'success' in data && 'data' in data) {
          return data;
        }

        const message =
          data && typeof data === 'object' && 'message' in data
            ? data.message
            : 'Operation successful';

        const payload =
          data && typeof data === 'object' && 'message' in data && 'data' in data
            ? data.data
            : data;

        return {
          success: true,
          message: typeof message === 'string' ? message : 'Operation successful',
          data: payload,
        };
      }),
    );
  }
}

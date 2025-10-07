export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    error?: ApiError;
    timestamp?: string;
}
export interface ApiError {
    message: string;
    code: string;
    details?: any;
}
export interface PaginatedResponse<T> extends ApiResponse<T[]> {
    pagination?: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}
export interface HealthResponse {
    status: 'ok' | 'error';
    timestamp: string;
    version?: string;
    uptime?: number;
}
export interface ValidationError {
    field: string;
    message: string;
    code: string;
}
export interface ValidationErrorResponse extends ApiResponse {
    error: ApiError & {
        details: ValidationError[];
    };
}
export declare enum HttpStatus {
    OK = 200,
    CREATED = 201,
    BAD_REQUEST = 400,
    UNAUTHORIZED = 401,
    FORBIDDEN = 403,
    NOT_FOUND = 404,
    CONFLICT = 409,
    UNPROCESSABLE_ENTITY = 422,
    INTERNAL_SERVER_ERROR = 500,
    NOT_IMPLEMENTED = 501,
    SERVICE_UNAVAILABLE = 503
}
export declare enum ApiErrorCode {
    VALIDATION_ERROR = "VALIDATION_ERROR",
    NOT_FOUND = "NOT_FOUND",
    INTERNAL_ERROR = "INTERNAL_ERROR",
    NOT_IMPLEMENTED = "NOT_IMPLEMENTED",
    INVALID_GAME_ID = "INVALID_GAME_ID",
    GAME_NOT_FOUND = "GAME_NOT_FOUND",
    INVALID_MOVE = "INVALID_MOVE",
    ENGINE_ERROR = "ENGINE_ERROR",
    DIFFICULTIES_ERROR = "DIFFICULTIES_ERROR"
}
//# sourceMappingURL=api.d.ts.map
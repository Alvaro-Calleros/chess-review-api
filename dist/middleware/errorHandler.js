export const errorHandler = (err, req, res, _next) => {
    console.error('API Error:', {
        message: err.message,
        stack: err.stack,
        url: req.url,
        method: req.method,
        timestamp: new Date().toISOString()
    });
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';
    const code = err.code || 'INTERNAL_ERROR';
    const responseMessage = process.env.NODE_ENV === 'production' && statusCode === 500
        ? 'Internal Server Error'
        : message;
    res.status(statusCode).json({
        error: {
            message: responseMessage,
            code,
            timestamp: new Date().toISOString()
        }
    });
};
//# sourceMappingURL=errorHandler.js.map
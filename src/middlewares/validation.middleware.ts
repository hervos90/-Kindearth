import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';

export const validationId = (schema: ZodSchema<any>) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.params);
      next();
    } catch (e: any) {
      return res.status(400).json({ error: e.errors[0].message });
    }
  };
};

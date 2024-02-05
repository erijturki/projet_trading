import ExiryInternalError from "@exiry/core/errors/ExiryInternalError";
import { handleException } from "@exiry/core/utils/error.helper";
import { NextFunction, Request, Response, Router } from "express";
import { RequestWithUser } from "../../../core/express/middleware/jwt.helpers";
const router = Router();

router.get(
  "/preview/:slug/:language",
  async (req: Request, res: Response, next: NextFunction) => {
    const { slug, language } = req.params;

    if (!slug) {
      res
        .status(400)
        .send("Oups ! Bad request :'/ Email template slug is required !");
      return;
    }

    if (!language) {
      res.status(400).send("Oups ! Language is required !");
      return;
    }

    next();
  },
  // auth,
  async (req: Request, res: Response, next) => {
    const { slug, language } = req.params;
    const { user } = req as RequestWithUser;
    try {
      const email = await services.email?.render({
        // @ts-ignore
        language,
        template: slug,
        context: { ...(user || {}) },
      });
      res.status(200).send(email?.html);
    } catch (error) {
      if (error instanceof ExiryInternalError) {
        let code: number = 500;
        if (
          error.code === "NOT_FOUND" ||
          error.code === "NO_EMAIL_TEMPLATE_FOR_LANGUAGE"
        ) {
          code = 404;
        }
        res.status(code).send(error.message);
        return;
      }
      handleException(error);
      res.status(500).send(`Oups ! Server error !`);
      return;
    }
  }
);

export default router;

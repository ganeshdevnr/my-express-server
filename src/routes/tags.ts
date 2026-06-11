import { Router } from "express";
import authMiddleware from "../middleware/auth.ts";
import { createTag, createTagSchema, getTags } from "../controllers/tags.ts";
import { validateBody } from "../middleware/validateBody.ts";
import { validateParams } from "../middleware/validateParams.ts";


const tagsRouter = Router({ mergeParams: true })





tagsRouter.use(authMiddleware)


tagsRouter.get('/', getTags)
tagsRouter.post('/', [validateBody(createTagSchema)], createTag)



export default tagsRouter
import Joi from 'joi';

export const addUserSchema = Joi.object({
login: Joi.string().required(),
    firstName: Joi.string().required(),
    lastName: Joi.string().required(),
    roles: Joi.array().items(Joi.string())
})
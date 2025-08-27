import Joi from "joi";

const userSchema = Joi.object({
  name: Joi.string().min(3).required(),
  email: Joi.string().min(6).required()
})

const vaildateUser = (req, res, next) => {
  const { error } = userSchema.validate(req.body);
  if (error) {
    return res.status(400).JSON({
      status: 400,
      message: error.details[0].message,
    });
  }
      next();
}

export default vaildateUser;

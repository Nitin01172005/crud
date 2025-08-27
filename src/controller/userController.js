import {
  createUserService,
  getAllUserbyIdService,
  getAllUserService,
  updateUserbyIdService,
  deleteUserService,
} from "../model/userModel.js";

const handleResponse = (res, status, message, data = null) => {
  res.status(status).json({
    status,
    message,
    data,
  });
};

export const createUser = async (req, res, next) => {
  const { name, email } = req.body;
  try {
    const newUser = await createUserService(name, email);
    handleResponse(res, 201, "User created successfully", newUser);
  } catch (err) {
    next(err);
  }
};

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await getAllUserService();
    handleResponse(res, 200, "Users fetched successfully", users);
  } catch (err) {
    next(err);
  }
};

export const getUserbyId = async (req, res, next) => {
  try {
    const user = await getAllUserbyIdService(req.params.id);
    if (!user) {
      return handleResponse(res, 404, "user not found");
    }
    handleResponse(res, 200, "User fetched successfully", user);
  } catch (err) {
    next(err);
  }
};


export const updateUser = async (req, res, next) => {
  const { name, email } = req.body;
  try {
    const updatedUser = await updateUserbyIdService(req.params.id, name, email);
     if (!updatedUser) {
       return handleResponse(res, 404, "user not found");
     }
    handleResponse(res, 200, "User updated successfully", updateUser);
  } catch (err) {
    next(err);
  }
};

export const deleteUser = async (req, res, next) => {

  try {
    const deletedUser = await deleteUserService(req.params.id);
    if (!deletedUser) {
      return handleResponse(res, 404, "user not found");
    }
    handleResponse(res, 200, "User deleted successfully", deletedUser);
  } catch (err) {
    next(err);
  }
};
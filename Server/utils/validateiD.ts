// utils is the short form of utilities which refers to a collection of helper function  od modules designed to perform common tasks on multiple function

//  these tasks often includes things like data validation formatting or other repetitive operations that are used across different parts of the application

import mongoose from "mongoose";

// a function that checks if the id is a valid mongodb objectiD
export const validateID = (id: string): boolean => {
  return mongoose.Types.ObjectId.isValid(id);
};

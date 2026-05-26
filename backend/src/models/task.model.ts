import mongoose from "mongoose";

const taskSchema =
  new mongoose.Schema({

    title: {
      type: String,
      required: true,
    },

    deadline: {
      type: String,
    },

    assignedTo: {
      type: String,
    },
  });

export const Task =
  mongoose.model(
    "Task",
    taskSchema
  );
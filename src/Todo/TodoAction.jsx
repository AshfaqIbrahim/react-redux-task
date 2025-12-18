import initialTodo from "./TodoReducer";
import { ADD_TODO } from "./TodoType";

export const AddToTodo = (todo = "") => {
  return {
    type: ADD_TODO,
    payload: todo,
  };
};

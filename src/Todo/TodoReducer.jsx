import { ADD_TODO } from "./TodoType";

const initialTodo = [];

function AddTodo(state = initialTodo, action) {
  switch (action.type) {
    case ADD_TODO:
      return {
        ...state,
        initialTodo: action.payload,
      };
    default:
      return state;
  }
}

export default initialTodo;

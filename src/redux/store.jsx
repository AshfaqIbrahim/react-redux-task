// import { createStore, applyMiddleware } from "redux";
// import cakeReducer from "./cake/cakeReducer";
// import logger from "redux-logger";

// const store = createStore(cakeReducer,applyMiddleware(logger));

// export default store;

import { createStore, applyMiddleware } from "redux";
import rootReducer from "./rootReducer";
import { createLogger } from "redux-logger";
import { composeWithDevTools } from "redux-devtools-extension";

const logger = createLogger();
const store = createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(logger))
);

export default store;

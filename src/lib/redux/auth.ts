type AuthState = {
  isAuthenticated: boolean;
};

type LoginAction = {
  type: "auth/login";
};

type LogoutAction = {
  type: "auth/logout";
};

type SetAuthenticatedAction = {
  type: "auth/setAuthenticated";
  payload: boolean;
};

export type AuthAction = LoginAction | LogoutAction | SetAuthenticatedAction;

const initialState: AuthState = {
  isAuthenticated: false,
};

export const authReducer = (
  state: AuthState = initialState,
  action: AuthAction,
): AuthState => {
  switch (action.type) {
    case "auth/login":
      return { ...state, isAuthenticated: true };
    case "auth/logout":
      return { ...state, isAuthenticated: false };
    case "auth/setAuthenticated":
      return { ...state, isAuthenticated: action.payload };
    default:
      return state;
  }
};

export const login = (): LoginAction => ({ type: "auth/login" });

export const logout = (): LogoutAction => ({ type: "auth/logout" });

export const setAuthenticated = (value: boolean): SetAuthenticatedAction => ({
  type: "auth/setAuthenticated",
  payload: value,
});

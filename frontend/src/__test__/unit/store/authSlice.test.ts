import authReducer, { login, logout } from "../../../store/authSlice";

describe("authSlice", () => {
  it("should return the initial state", () => {
    expect(authReducer(undefined, { type: "@@INIT" })).toEqual({
      isLoggedIn: false,
    });
  });

  it("should set isLoggedIn to true when login is dispatched", () => {
    const initialState = { isLoggedIn: false };
    const nextState = authReducer(initialState, login());
    expect(nextState.isLoggedIn).toBe(true);
  });

  it("should set isLoggedIn to false when logout is dispatched", () => {
    const initialState = { isLoggedIn: true };
    const nextState = authReducer(initialState, logout());
    expect(nextState.isLoggedIn).toBe(false);
  });
});

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth  } from "../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";


export default function Auth() {
  const location = useLocation();
  const [mode, setMode] = useState(location.state?.mode ?? "signup");
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const navigate = useNavigate()

  const { signUp, login, logout } = useAuth();
  function getUser() {

  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  function onSubmit(data) {
    setError(null);
    setSuccessMessage(null);

    if (mode === "signup") {
      const result = signUp(data.email, data.password);

      if (result.success) {
        // signUp() logs the new user in automatically; sign them back out
        // so switching to the login form below is a real login, not a no-op.
        logout();
        setMode("login");
        setSuccessMessage("Account created! Please log in.");
      } else {
        setError(result.error);
      }
    } else {
      const result = login(data.email, data.password);

      if (result.success) {
        navigate("/");
      } else {
        setError(result.error);
      }
    }
  }
  return (
    <div className="page">
      <div className="container">
        <div className="auth-container">
          <h1 className="page-title">
            {mode === "signup" ? "Sign Up" : "Login"}
          </h1>
          <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
            {error && <div className="error-message">{error}</div>}
            {successMessage && (
              <div className="success-message">{successMessage}</div>
            )}
            <div className="form-group">
              <label className="form-label" htmlFor="email">
                Email
              </label>
              <input
                className="form-input"
                type="email"
                id="email"
                {...register("email", { required: "Email is required " })}
              />
              {errors.email && (
                <p className="form-error">{errors.email.message}</p>
              )}
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="password">
                Password
              </label>
              <input
                className="form-input"
                type="password"
                id="password"
                {...register("password", { 
                    required: "Password is required ",
                    minLength: {
                        value: 6,
                        message: "Password must be at least 6 characters",
                    },
                    maxLength: {
                        value: 12,
                        message: "Password must be less than 12 characters",
                    },
                })}
              />
              {errors.password && (
                <p className="form-error">{errors.password.message}</p>
              )}
            </div>

            <button type="submit" className="btn btn-primary btn-large">
              {mode === "signup" ? "Sign Up" : "Login"}
            </button>
          </form>
          <div className="auth-switch">
            {mode === "signup" ? (
              <p>
                Already have an account?{" "}
                <span
                  className="auth-link"
                  onClick={() => {
                    setMode("login");
                    setError(null);
                    setSuccessMessage(null);
                  }}
                >
                  Login
                </span>
              </p>
            ) : (
              <p>
                {" "}
                Don't have an account?{" "}
                <span
                  className="auth-link"
                  onClick={() => {
                    setMode("signup");
                    setError(null);
                    setSuccessMessage(null);
                  }}
                >
                  {" "}
                  Sign up
                </span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
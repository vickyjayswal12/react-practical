import { Formik, Form, Field } from "formik";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <h3>Login</h3>

      <Formik
        initialValues={{ username: "", password: "" }}
        onSubmit={(values) => {
          const user = JSON.parse(localStorage.getItem("user"));

          if (
            user &&
            user.username === values.username &&
            user.password === values.password
          ) {
            localStorage.setItem("loggedIn", "true");
            navigate("/products");
          } else {
            alert("Invalid credentials");
          }
        }}
      >
        <Form>
          <Field
            name="username"
            className="form-control mb-2"
            placeholder="Username"
          />

          <Field
            name="password"
            type="password"
            className="form-control mb-2"
            placeholder="Password"
          />

          <button type="submit" className="btn btn-success">
            Login
          </button>
        </Form>
      </Formik>
    </div>
  );
};

export default Login;

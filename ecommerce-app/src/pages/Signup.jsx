import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h3 className="mb-3">Sign Up</h3>

      <Formik
        initialValues={{
          username: "",
          email: "",
          password: "",
          confirmPassword: "",
        }}
        validationSchema={Yup.object({
          username: Yup.string()
            .min(3, "Minimum 3 characters")
            .required("Username is required"),

          email: Yup.string()
            .email("Invalid email format")
            .required("Email is required"),

          password: Yup.string()
            .min(6, "Minimum 6 characters")
            .required("Password is required"),

          confirmPassword: Yup.string()
            .oneOf([Yup.ref("password")], "Passwords must match")
            .required("Confirm Password is required"),
        })}
        onSubmit={(values) => {
          localStorage.setItem("user", JSON.stringify(values));
          navigate("/login");
        }}
      >
        {() => (
          <Form>
            <Field
              name="username"
              className="form-control mb-1"
              placeholder="Username"
            />
            <ErrorMessage
              name="username"
              component="div"
              className="text-danger mb-2"
            />
            <Field
              name="email"
              type="email"
              className="form-control mb-1"
              placeholder="Email"
            />
            <ErrorMessage
              name="email"
              component="div"
              className="text-danger mb-2"
            />
            <Field
              name="password"
              type="password"
              className="form-control mb-1"
              placeholder="Password"
            />
            <ErrorMessage
              name="password"
              component="div"
              className="text-danger mb-2"
            />
            <Field
              name="confirmPassword"
              type="password"
              className="form-control mb-1"
              placeholder="Confirm Password"
            />
            <ErrorMessage
              name="confirmPassword"
              component="div"
              className="text-danger mb-3"
            />

            <button type="submit" className="btn btn-primary w-100">
              Sign Up
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Signup;

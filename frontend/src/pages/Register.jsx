import { Link } from "react-router-dom";
import AuthForm from "../AuthForm";

const fields = [
  ["username", "Username", "text"],
  ["email", "Email", "email"],
  ["password1", "Password", "password"],
  ["password2", "Confirm password", "password"],
];

export default function Register({ onDone }) {
  return (
    <AuthForm endpoint="register" title="Register" fields={fields} onDone={onDone}>
      Already have an account? <Link to="/login">Log in</Link>
    </AuthForm>
  );
}
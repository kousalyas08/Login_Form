import { Link } from "react-router-dom";
import AuthForm from "../AuthForm";

const fields = [["username", "Username", "text"], ["password", "Password", "password"]];

export default function Login({ onDone }) {
  return (
    <AuthForm endpoint="login" title="Login" fields={fields} onDone={onDone}>
      New here? <Link to="/register">Create an account</Link>
    </AuthForm>
  );
}
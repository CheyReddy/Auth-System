import axios from "axios";
import { useState } from "react";
import { toast } from 'react-toastify'
import './ResetPassword.css'
import * as yup from 'yup'
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, type FieldErrors } from "react-hook-form";
import { useNavigate } from "react-router-dom";

type FormValues = {
  password: string
}

const schema = yup.object({
  password: yup.string().required("Password is Required")
});

const ResetPassword = () => {
  const params = new URLSearchParams(window.location.search);
  const token = params.get("token");

  const navigate = useNavigate();

  const form = useForm<FormValues>({
    defaultValues: {
      password: ""
    },
    resolver: yupResolver(schema),
    mode: "onTouched",
    reValidateMode: "onChange",
    shouldFocusError: true
  })

  const { formState, register, handleSubmit } = form
  const { errors, isValid } = formState

  const [newPassword, setPassword] = useState("");

  const onError = (errors: FieldErrors<FormValues>) => {
    console.log("Errors: ", errors);
  };

  const onSubmit = async () => {
    await axios.post("http://localhost:8080/api/auth/reset-password", {token, newPassword}, {
      headers: { "Content-Type": "application/json" }
    });

    toast.success("Password reset successful");

    navigate("/dashboard");
  };

  return (
    <div className="reset-password-container">
      <h2>Reset Password</h2>
      <form onSubmit={handleSubmit(onSubmit, onError)}>
        <div className="form-control">
          <label htmlFor="password">Enter Password</label>
          <input type="password" {...register("password")} onChange={e => setPassword(e.target.value)} />
          <p className="error">{errors?.password?.message}</p>
          <button className="btn-submit" type="submit" disabled={!isValid}>Reset</button>
        </div>
      </form>
    </div>
  );
};

export default ResetPassword

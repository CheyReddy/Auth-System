import axios from "axios";
import { useState } from "react";
import { toast } from 'react-toastify'
import './ForgotPassword.css'
import { useForm, type FieldErrors } from "react-hook-form";
import * as yup from 'yup'
import { yupResolver } from "@hookform/resolvers/yup";

type FormValues = {
  email: string
}

const schema = yup.object({
  email: yup.string().email("Invalid email format").required("Email is Required")
});

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const form = useForm<FormValues>({
    defaultValues: {
      email: ""
    },
    resolver: yupResolver(schema),
    mode: "onTouched",
    reValidateMode: "onChange",
    shouldFocusError: true
  })

  const { formState, register, handleSubmit } = form
  const { errors, isValid } = formState

  const onSubmit = async (data: FormValues) => {
    try {
      await axios.post(
        "http://localhost:8080/api/auth/forgot-password",
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      toast.success("If email exists, reset link sent!");
    } catch (error) {
      toast.error("Something went wrong!");
      console.error(error);
    }
  };

  const onError = (errors: FieldErrors<FormValues>) => {
    console.log("Errors: ", errors);
  };

  return (
    <div className="forgot-password-container">
      <h2>Forgot Password</h2>
      <form onSubmit={handleSubmit(onSubmit, onError)}>
        <div className="form-control">
          <label htmlFor="email">Enter your Email</label>
          <input type="email" value={email} id="email" {...register("email")} onChange={e => setEmail(e.target.value)} />
          <p className="error">{errors?.email?.message}</p>
        </div>
        <button className="btn-submit" type="submit" disabled={ !isValid} >Submit</button>
      </form>
    </div>
  );
};

export default ForgotPassword;

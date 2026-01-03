import { useForm, type FieldErrors } from "react-hook-form"
import { toast } from "react-toastify";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import "./Register.css";
import * as yup from 'yup'
import { yupResolver } from "@hookform/resolvers/yup";
import { DevTool } from '@hookform/devtools'
import { useContext, useEffect, useState } from "react";
import { registerUser } from '../../service/UserService.ts'
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../context/AppContext.tsx";

import type { UserValues } from "../../context/AppContextProvider";

type FormValues = {
  username: string,
  email: string,
  password: string,
  cpassword: string,
  role: string
}

const schema = yup.object({
  username: yup.string().required('Username is required'),
  email: yup.string().email("Invalid email format").required('Email is required'),
  password: yup.string().required('Password is required'),
  cpassword: yup.string()
    .oneOf([yup.ref('password')], "Password must match")
    .required("Confirm Password is required"),
  role: yup.string().default('ROLE_USER')
})

const Register = () => {
  const { setUser } = useContext(AppContext) as unknown as { setUser: (user: UserValues) => void }
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const form = useForm<FormValues>({
    defaultValues: {
      username: "",
      email: "",
      password: "",
      role: "ROLE_USER"
    },
    resolver: yupResolver(schema),
    mode: "onTouched",
    reValidateMode: "onChange",
    shouldFocusError: true
  });

  const { register, formState, handleSubmit, control, reset } = form
  const { errors, isValid, isDirty, isLoading, isSubmitSuccessful, isSubmitted, isSubmitting, submitCount } = formState

  const onSubmit = async (data: FormValues) => {
    const { cpassword, ...payload } = data;

    try {
      const response = await registerUser(payload);
      if (response.status === 201) {
        toast.success("Registered successfully.!");
        console.log("Form Submitted: ", payload);
        setUser(payload);
        navigate("/login");
      }
    } catch (error) {
      toast.error("Something went wrong");
      console.error(error);
    }
  }

  const onError = (errors: FieldErrors<FormValues>) => {
    console.log("Errors: ", errors);
  }

  useEffect(() => {
    if (isSubmitSuccessful && !errors.username && !errors.email && !errors.password && !errors.cpassword) {
      reset();
    }
  }, [isSubmitSuccessful, errors, reset])

  useEffect(() => {
    if (submitCount > 3) {
      toast.warn("Still trying? Double-check your details!");
    }
  }, [submitCount])

  return (
    <div className="register-container">
      <h2>Create Account</h2>
      <form className="register-form" onSubmit={handleSubmit(onSubmit, onError)}>
        <div className="form-control">
          <label htmlFor="username">Username</label>
          <input type="text" id="username"
            {...register('username',
              // { required: "Username is required" }
            )}
          />
          <p className="error">{errors.username?.message}</p>
        </div>

        <div className="form-control">
          <label htmlFor="email">Email</label>
          <input type="email" id="email"
            {...register('email',
              // { required: "Email is required" }
            )}
          />
          <p className="error">{errors.email?.message}</p>
        </div>

        <div className="form-control">
          <label htmlFor="password">Password</label>
          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              {...register("password")}
            />
            <span
              className="password-toggle-icon"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
            </span>
          </div>
          <p className="error">{errors.password?.message}</p>
        </div>

        <div className="form-control">
          <label htmlFor="cpassword">Confirm Password</label>
          <div className="password-wrapper">
            <input type={showConfirmPassword ? "text" : "password"} id="cpassword"
              {...register('cpassword')}
            />
            <span
              className="password-toggle-icon"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
            </span>
          </div>
          <p className="error">{errors.cpassword?.message}</p>
        </div>


        <input type="hidden" {...register("role")} value="ROLE_USER" />

        <button type="submit" className="btn-submit" disabled={!isValid || !isDirty || isSubmitting}>{isLoading ? "Submitting..." : "Sign Up"}</button>
      </form>
      <DevTool control={control} />
    </div>
  )
}

export default Register

import { useForm, type FieldErrors } from 'react-hook-form'
import { toast } from "react-toastify";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import './Login.css'
import * as yup from 'yup'
import { yupResolver } from "@hookform/resolvers/yup";
import { DevTool } from '@hookform/devtools'
import { useState, useEffect, useContext } from "react";
import { processLogin } from '../../service/AuthService.ts';
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext.tsx';

type FormValues = {
  email: string;
  password: string;
};

const schema = yup.object({
  email: yup.string().email("Invalid email format").required("Email is Required"),
  password: yup.string().required("Password is Required")
});

const Login = () => {
  const {setAuthData} = useContext(AppContext)
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const form = useForm<FormValues>({
    defaultValues: {
      email: "",
      password: ""
    },
    resolver: yupResolver(schema),
    mode: "onTouched",
    reValidateMode: "onChange",
    shouldFocusError: true
  });

  const { formState, register, control, handleSubmit, reset, setError } = form;
  const { errors, isDirty, isValid, isSubmitSuccessful, isSubmitting, isSubmitted, submitCount, isLoading } = formState;

  const onSubmit = async (data: FormValues) => {
    try {
      const response = await processLogin(data);
      if (response.status === 200) {
        toast.success("Login Successful!");
        setAuthData(response.data.token, response.data.role);
        console.log("Form Submitted: ", data);
        navigate("/dashboard")
      }
    }
    catch (e) {
      toast.error("Incorrect email/password..!")
      setError("password", { message: "Incorrect credentials" });
      console.error(e);
    }
  };

  const onError = (errors: FieldErrors<FormValues>) => {
    console.log("Errors: ", errors);
  };

  useEffect(() => {
    if (isSubmitSuccessful && !errors.password && !errors.email) {
      reset();
    }
  }, [isSubmitSuccessful, errors, reset]);

  useEffect(() => {
    if (submitCount > 3) {
      toast.warn("Still trying? Double-check your details!");
    }
  }, [submitCount]);


  return (
    <div className="login-container">
      <h2>Sign into your Account</h2>
      <form className="login-form" onSubmit={handleSubmit(onSubmit, onError)}>

        <div className="form-control">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" {...register("email")} />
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
              style={{ color: "#fff" }}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
            </span>
          </div>

          <p className="error">{errors.password?.message}</p>
        </div>
        <div className='form-control forgot-wrapper'>
          <p className='forgot-text'>Forgot Password. <span><Link to="/forgot-password" className='forgot-btn'>Click here</Link></span></p>
        </div>


        <button type="submit" className="btn-submit" disabled={!isValid || !isDirty || isSubmitting}>
          {isLoading ? "Submitting..." : "Sign In"}
        </button>
        <div className='form-control register-wrapper'>
          <p className='register-text'>Don't have a account. <span><Link to="/register" className='register-btn'>Register</Link></span></p>
        </div>
      </form>
      {/* <DevTool control={control} /> */}
    </div>
  );
};

export default Login;

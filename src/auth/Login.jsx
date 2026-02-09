import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { login } from "./authService";
import { useNavigate } from "react-router-dom";

const formSchema = z.object({
  name: z.string().min(4, "Minimum length should be 4"),
  password: z.string().min(1,"Minimum length should be 1").max(4,"Password is 1234"),
});

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  const navigate = useNavigate()
  // console.log(navigate);
  

  const onSubmit = (data) => {
    console.log(data, "form data");

    const loginSuccessful = login({username:data?.name,password:data?.password})

    if(loginSuccessful){
      navigate("/dashboard")
    }else{
      alert("Invalid Credentials")
    }
    console.log(data?.name,data?.password,"data of form");

   
    
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col justify-center items-center h-screen w-screen bg-neutral-900 text-neutral-400">
          <div className="w-100">
            <label htmlFor="user" className="text-xl">
              Username:{" "}
            </label>
            <input
              id="user"
              type="text"
              placeholder="Enter Username"
              {...register("name")}
              className="text-white border border-neutral-400 rounded-md px-2 py-2 w-[70%] focus:outline-none"
            />
            <div className="flex justify-center mt-2 mb-5">
              <p>
                {errors.name && (
                  <span className="text-red-400">{errors.name.message}</span>
                )}
              </p>
            </div>
          </div>
          <div className="w-100">
            <label htmlFor="pass" className="text-xl">
              Password:
            </label>
            <input
              id="pass"
              type="password"
              placeholder="Enter Password"
              {...register("password")}
              className="text-white border border-neutral-400 rounded-md px-2 py-2 w-[71%] mx-2 focus:outline-none"
            />
            <div className="flex justify-center mt-2 mb-5">
              <p>
                {errors.password && (
                  <span className="text-red-400">{errors.password.message}</span>
                )}
              </p>
            </div>
          </div>
          <div>
            <button className="bg-gray-400 px-6 py-1 rounded-lg text-white cursor-pointer">
              Submit
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default Login;

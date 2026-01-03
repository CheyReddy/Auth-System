import axios from "axios"


export const processLogin = async (data: {
  email: string,
  password: string
}) => {
  return await axios.post("http://localhost:8080/api/auth/login", data);
}

import axios from "axios"



export const registerUser = async (data: {
  username: string,
  email: string,
  password: string,
  role: string
}) => {
  return await axios.post("http://localhost:8080/api/register", data);
}

export const deleteUser = async (data: {
  userId: string
}) => {
  return await axios.delete("http://localhost:8080/api/admin/users/" + data, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  })
}

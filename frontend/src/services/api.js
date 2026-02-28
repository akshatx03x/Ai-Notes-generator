import axios from "axios";
import { serverUrl } from "../App";
import { setUserData } from "../redux/userSlice";

export const getCurrentUser = async (dispatch) => {
  try {
    const result = await axios.get(
      `${serverUrl}/api/user/currentuser`,
      { withCredentials: true }
    );    
    dispatch(setUserData(result.data));
    console.log(result.data);
    return result.data;

  } catch (error) {
    // When token is not found (user not logged in), set userData to null
    if (error.response?.status === 401) {
      dispatch(setUserData(null));
      console.log("User not authenticated");
    } else {
      console.log(error.response?.data || error.message);
    }
    return null;
  }
};

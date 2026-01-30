import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserState {
  email: string;
  password: string;
  mobile: string;
  fullName: string;
  user_type: string;
  agreeTerms: string;
  otp_expiration: string;

  accessToken: string;
  refreshToken: string;

  userid: number | null;
  user_role: string;
  is_business_data_added: string;

  status: string;
  msg: string;
}

const initialState: UserState = {
  email: "",
  password: "",
  mobile: "",
  fullName: "",
  user_type: "",
  agreeTerms: "",
  otp_expiration: "",

  accessToken: "",
  refreshToken: "",

  userid: null,
  user_role: "",
  is_business_data_added: "",

  status: "",
  msg: "",
};

const slice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserData: (state, action: PayloadAction<Partial<UserState>>) => {
      Object.assign(state, action.payload);
    },
  },
});

export const { setUserData } = slice.actions;
export default slice.reducer;

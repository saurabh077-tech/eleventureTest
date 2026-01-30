import { api } from '@/services/api'

export const verifyOtp = api.injectEndpoints({
  endpoints: builder => ({
    getUserotpverify: builder.mutation({
      query: body => ({
        url: 'verify_otp.php',
        method: 'POST',
        body,
      }),
    }),
  }),
  overrideExisting: true,
})

export const {  useGetUserotpverifyMutation} = verifyOtp

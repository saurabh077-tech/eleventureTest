import { api } from '@/services/api'

export const userLogin = api.injectEndpoints({
  endpoints: builder => ({
    getUsers: builder.mutation({
      query: body => ({
        url: '/login.php',
        method: 'POST',
        body,
      }),
    }),
  }),
  overrideExisting: true,
})

export const {  useGetUsersMutation} = userLogin

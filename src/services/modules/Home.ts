import { api } from '@/services/api'

export const getdashboard = api.injectEndpoints({
  endpoints: builder => ({
    getdashboard: builder.mutation({
      query: body => ({
        url: '/dashboard.php',
        method: 'POST',
        body,
      }),
    }),
  }),
  overrideExisting: true,
})

export const {  useGetdashboardMutation} = getdashboard

import axios from 'axios'
import type { Customer } from './schemas'
import { z } from 'zod'
import customerSchema from './schemas'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

const BASE_URL = 'http://localhost:8080/customers'

export function useGetCustomers(){
    return useQuery({
        queryKey: ['customers'],
        queryFn: () => axios.get(`${BASE_URL}/get-customers`).then(response => {
            return z.array(customerSchema).parse(response.data)
        })
    })
}

export function useAddCustomer(){
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (Customer: Customer) => axios.post(`${BASE_URL}/add-customer`, Customer).then(response => {
            return customerSchema.parse(response.data)
        }),
        onSuccess: () => {queryClient .invalidateQueries({queryKey: ['customers']})}
        
    })
}

export function useRemoveCustomer(){
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (ids: number[]) => axios.post(`${BASE_URL}/remove-customers`, {ids}).then(response => {
            return z.array(customerSchema).parse(response.data)
        }),
        onSuccess: () => {queryClient .invalidateQueries({queryKey: ['customers']})}
    })
}
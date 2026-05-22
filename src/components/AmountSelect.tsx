
import { type UseFormRegister } from 'react-hook-form'
import type { Customer } from '../schemas'

interface AmountSelectProps {
    label: string
    field: keyof Customer
    register: UseFormRegister<Customer>
}

function AmountSelect({ label, field, register }: AmountSelectProps) {
    return (
        <div>
            <label>{label}</label>
            <select {...register(field, { valueAsNumber: true })} defaultValue='0'>
                {new Array(5).fill(null).map((_item, index) => (
                    <option key={index} value={index}>{index}</option>
                ))}
            </select>
        </div>
    )
}

export default AmountSelect
import './Home.css'
import {Box, Button} from '@chakra-ui/react'
import { useGetCustomers, useAddCustomer, useRemoveCustomer } from '../apis'
import  { type Customer } from '../schemas'
import { HStack, VStack } from '@chakra-ui/react'
import { Image } from '@chakra-ui/react'
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-quartz.css'
import type { ColDef } from 'ag-grid-community'
import { useForm } from 'react-hook-form'
import AmountSelect from './AmountSelect'
import { useRef, useState } from 'react'

function Home() {
    
    const gridRef = useRef<AgGridReact>(null)
    const [selectedIds, setSelectedIds] = useState<number[]>([])


    const form = useForm<Customer>({
        defaultValues: {
            first_name: '',
            last_name: '',
            num_chocolate: 0,
            num_vanilla: 0,
            num_strawberry: 0
         }
       })

    const columnDefs: ColDef[] = [
        {
        headerName: "",
        checkboxSelection: false,
        headerCheckboxSelection: false,
        width: 10,
    },
       
        { headerName: 'First Name', field: 'first_name' },
        { headerName: 'Last Name', field: 'last_name' },
        { headerName: 'Chocolate Cupcakes', field: 'num_chocolate' },
        { headerName: 'Vanilla Cupcakes', field: 'num_vanilla' },
        { headerName: 'Strawberry Cupcakes', field: 'num_strawberry' }
    ]

    const getCustomers = useGetCustomers()
    console.log(getCustomers.data)

    const addCustomer = useAddCustomer()
    
    const HandleAddCustomer = form.handleSubmit((data)=>{
     addCustomer.mutate(data) 
    form.reset()
     }) 
       
        
    

    const removeCustomer = useRemoveCustomer()

    const HandleRemoveCustomer =() =>{
        removeCustomer.mutate(selectedIds)

        }
    

    return (
        <VStack gap={8} align='center'> 
            <h1 className = "header">Cupcake Orders</h1>
           <HStack justify='center'>
            
             <Image 
        src='https://i.pinimg.com/originals/ed/28/62/ed2862cafaed539a51d83da43fe8ef4f.jpg'
        alt='Chocolate Cupcake'
        boxSize='165px'
        objectFit='cover'
        borderRadius='md'
        transform='rotate(10deg)'
        />
           {/*form */}
           <VStack border='2px solid pink' bg = 'pink.50' padding={4} borderRadius='md' gap={6}>
            <HStack gap={4} align='center' border='2px solid pink'>
                <div>
                <label>First Name </label>
                <input 
                className='input-field'
                {...form.register('first_name')} />
                </div>
                <div>
                    <label>Last Name </label>
                    <input 
                    className= 'input-field'
                    {...form.register('last_name')} />
                </div>

            </HStack>
            <HStack gap={4} align='center'>
                <AmountSelect label='Chocolate Cupcakes' field='num_chocolate' register={form.register} />
                <AmountSelect label='Vanilla Cupcakes' field='num_vanilla' register={form.register} />
                <AmountSelect label='Strawberry Cupcakes' field='num_strawberry' register={form.register} />
            </HStack>
            <Button bg='rosybrown'
                color='white'
                fontFamily='Times New Roman'
            
                onClick={HandleAddCustomer}
            > 
                Add Customer
            </Button>
           </VStack>
        
                
         <Image 
        src='https://i.etsystatic.com/41975932/r/il/6befe6/4943274992/il_600x600.4943274992_5813.jpg'
        alt='Chocolate Cupcake'
        boxSize='165px'
        objectFit='cover'
        borderRadius='md'
        transform='rotate(-10deg)'
        />
    
            </HStack> 
           <Box className='ag-theme-quartz'  width='1050px'>
              
                <AgGridReact
                    ref  = {gridRef}
                    rowData={getCustomers.data}
                    columnDefs={columnDefs}
                    rowSelection={{ mode: 'multiRow' }}
                    getRowId={(params) => String(params.data.id)}
                    domLayout='autoHeight'
                    onSelectionChanged = {()=> {
                        const selectedIds = gridRef.current?.api.getSelectedRows()
                        setSelectedIds(selectedIds?.map((row) => row.id)?? [])
                    }
                    }
                />
               
            </Box>
             <HStack gap={4} align='center'>
            
                <Button bg='rosybrown' 
                color='white' 
                fontFamily='Times New Roman'
                disabled={selectedIds.length === 0}
                onClick={HandleRemoveCustomer}> Delete Selected </Button>
            
                </HStack>
       </VStack>
    );
}

export default Home;
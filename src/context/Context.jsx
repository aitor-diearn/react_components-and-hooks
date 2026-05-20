import { createContext, useState } from "react"

export const Context = createContext()

export function ContextProvider(props) {

    const [ customerList, setCustomerList ] = useState([])
    const [ count, setCount ] = useState(0)

    function addCustomer(name, surname, age, gender){
        setCustomerList([...customerList, {
            id: count,
            name,
            surname,
            age,
            gender
        }])
        setCount(count + 1)
    }

    function deleteCustomer(id){
        setCustomerList(customerList.filter(customer => customer.id != id))
    }

    return (
        <Context.Provider value={{
            customerList,
            addCustomer,
            deleteCustomer,
        }}>
            {props.children}
        </Context.Provider>
    )
}
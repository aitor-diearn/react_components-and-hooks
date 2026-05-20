import Input from "./Input"
import { useContext, useState } from "react"
import { Context } from "../context/Context"

function AddCustomers() {

    const [ nameCustomer, setNameCustomer ] = useState('')
    const [ surnameCustomer, setSurnameCustomer ] = useState('')
    const [ ageCustomer, setAgeCustomer ] = useState(0)
    const [ genderCustomer, setGenderCustomer ] = useState('Male')

    const { addCustomer } = useContext(Context)

    const handleSubmit = (e) => {
        e.preventDefault()
        addCustomer(nameCustomer, surnameCustomer, ageCustomer, genderCustomer)
        setNameCustomer('')
        setSurnameCustomer('')
        setAgeCustomer(0)
        setGenderCustomer('Male')
    }

    const inputs = [{
            name: 'name',
            type: 'text',
            value: nameCustomer,
            change: setNameCustomer,
            pattern: '[A-Z][a-z]+(\\s[A-Z][a-z]+)?'
        },
        {
            name: 'surname',
            type: 'text',
            value: surnameCustomer,
            change: setSurnameCustomer,
            pattern: '[A-Z][a-z]+\\s[A-Z][a-z]+'
        },
        {
            name: 'age',
            type: 'text',
            value: ageCustomer,
            change: setAgeCustomer,
            pattern: '(1[8-9]|[2-8][1-9]|90)'
        },
        {
            name: 'gender',
            type: 'select',
            value: genderCustomer,
            change: setGenderCustomer,
            options: [
                {
                    id: 1,
                    value: 'Male',
                    text: 'Male',
                },
                {
                    id: 2,
                    value: 'Female',
                    text: 'Female',
                }
            ]
        }
    ]

    return (
        <section className="max-w text-center">
            <h1 className="pt-6 pb-4 text-2xl font-black">Add customer</h1>
            <form onSubmit={handleSubmit}>
                {inputs.map((input, index) => <Input key={index} name={input.name} type={input.type} value={input.value} change={input.change} options={input.options === undefined ? {} : input.options} pattern={input.pattern === undefined ? '' : input.pattern}/>
                )}
                <button className="pt-1 pb-1 pl-2 pr-2 mb-5 bg-button-add border border-black rounded-full">Add customer</button>
            </form>
        </section>
    )
}

export default AddCustomers
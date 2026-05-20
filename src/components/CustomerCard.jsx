import { useContext } from "react"
import { Context } from "../context/Context"

function CustomerCard() {

    const { customerList, deleteCustomer } = useContext(Context)

    const spanStyle = 'font-black'
    const pStyle = 'pb-0.5'

    const handleClick = (id) => {
        deleteCustomer(id)
    }

    if(customerList.length === 0){
        return <h3 className="text-xl">No customers registered</h3>
    }else{
        return (
            <>
                { customerList.map(customer => 
                    <article key={customer.id} className="bg-secondary p-3 mb-3">
                        <p className={pStyle}><span className={spanStyle}>Name and surname:</span> {customer.name} {customer.surname}</p>
                        <p className={pStyle}><span className={spanStyle}>Age:</span> {customer.age}</p>
                        <p className={pStyle}><span className={spanStyle}>Gender:</span> {customer.gender}</p>
                        <button className="pt-1 pb-1 pl-2 pr-2 bg-button-delete border border-black rounded-full" onClick={() => handleClick(customer.id)}>Delete customer</button>
                    </article>
                ) }
            </>
        )
    }
}

export default CustomerCard
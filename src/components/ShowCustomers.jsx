import CustomerCard from "./CustomerCard"

function ShowCustomers() {
    return (
        <section className="pb-4">
            <h1 className="text-2xl pt-3 pb-3 font-black">Customers list</h1>
            <article className="grid grid-cols-3 gap-5">
                <CustomerCard/>
            </article>
        </section>
    )
}

export default ShowCustomers
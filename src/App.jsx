import AddCustomers from "./components/AddCustomers"
import ShowCustomers from "./components/ShowCustomers"

function App() {
    return (
        <main className="bg-primary h-screen">
            <div className="container mx-auto">
                <AddCustomers/>
                <hr/>
                <ShowCustomers/>
            </div>
        </main>
    )
}

export default App
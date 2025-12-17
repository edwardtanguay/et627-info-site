import employees from '../data/employees.json'

function App() {
  return (
    <>
    <h1>Our {employees.length} Employees</h1>
    <ul>
      {employees.map((employee) => (
        <li key={employee.employeeID}>
          {employee.firstName} {employee.lastName}
        </li>
      ))}
    </ul>
    </>
  )
}
export default App
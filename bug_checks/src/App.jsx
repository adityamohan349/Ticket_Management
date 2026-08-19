import './App.css'
import './styles.css'
import  TicketForm  from './Components/TicketForm'
import { useReducer } from 'react'
import ticketReducer from './Reducers/ticketReducer'
import TicketList from './Components/TicketList'
import { sortTicket } from './Utilities/SortingUtilities'
function App() {

  const initialState = {tickets: [], editingTicket: null,sortPreference: "High to Low"};

  const[state,dispatch]=useReducer(ticketReducer,initialState);

  const sortedTickets = sortTicket(state.tickets, state.sortPreference);

  return (
    <div className="App">
      <div className="container">
        <h1>Bug Blaster </h1>
        <TicketForm dispatch={dispatch} editingTicket={state.editingTicket}/>
        
        {state.tickets.length > 0 && (
          <div className="results">
            <h2 className="results-heading">All Tickets</h2>

            <select value={state.sortPreference}onChange={e=>dispatch({type:"SET_SORTING",payload:e.target.value})}>
              <option value="High to Low">High to Low</option>
              <option value="Low to High">Low to High</option>
            </select>

            <TicketList tickets={sortedTickets}  dispatch={dispatch} />
          </div>
        )}
      </div>
    </div>
  )
}

export default App

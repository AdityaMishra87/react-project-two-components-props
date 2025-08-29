
import UserCard from "./components/UserCard"
import Adityamishra from "./assets/adityamishra.jpg"
import Sam from "./assets/sam.jpeg"
import Ober from "./assets/ober.jpeg"


function App() {
  
  return (
    
    <div className="container">
      <UserCard name="Aditya Mishra" description ="Expert in Web" image= {Adityamishra} style={{"border-radius":"10px"}}/>
      <UserCard name="sam"  description ="Expert in AI" image= {Sam} style={{"border-radius":"10px"}} />
      <UserCard name="ober" description ="Expert in Data Science"   image= {Ober} style={{"border-radius":"10px"}}/>
      </div>
    
  )
}

export default App

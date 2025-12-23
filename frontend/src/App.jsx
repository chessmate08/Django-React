import { useState, useEffect } from 'react'
import logo from './assets/react.png'
import './App.css'

function App() {
   const [users, setUsers] = useState([{}])
   const [maker, setMaker] = useState('')
   const [deleter, setDeleter] = useState(false)

   const getUsers = async () => {
         const response = await fetch('http://localhost:8000/users/')
         if (!response.ok) {
            throw new Error('retrieval error when getting users')            
         }
         const data = await response.json()
         setUsers(data)
      }
   useEffect(() => {
      
      getUsers()
   }, [maker, deleter])

   async function makeUser(params) {
      
   
      const data = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=1&offset=${Math.floor(Math.random()*1350)}`)
      .then((response) => {
         if (response.ok) {
            return response.json()
         } else {
            return `${response.status} error while getting pokemon name`
         }
      })
      console.log(`pokemon name: ${data.results[0].name}`)
      setMaker(() => data.results[0].name)
   }
   
   useEffect(()=>{
      if (maker != '') {
         const chars = 'QWERTYUIOPASDFGHJKLZXCVBNM1234567890qwertyuiopasdfghjklzxcvbnm'
         
         const username = maker
         const password = [0,1,2,3,4,5,6,7,8,9,3].reduce((prev)=>{return prev + chars.charAt(Math.floor(Math.random() * chars.length))}, '')
         console.log('---------\n', {username: username, password: password}, '\n---------')
         
         fetch('http://localhost:8000/create-user/', {
            method: 'POST', 
            headers: {
               'Content-Type': 'application/json'
            },
            body: JSON.stringify({
               "password": password,
               "username": username
            })
         }).then((response) => {
            if (response.ok) {
               return response.json()
            }
         }).catch((err) => {
            console.log('this error when creating user:', err)
         })
         getUsers()
      }
   }, [maker])
   

   async function delUser() {
      console
      const userID = users[users.length -1].id
      
      const response = await fetch(`http://localhost:8000/delete-user/${userID}/`, {
         method: "DELETE",
         headers:{
            'Content-Type': "application/json"
         }
      })
      if (!response.ok) {
         throw new Error(`this error when deleting user: ${response.status}`)
      }
      setDeleter(!deleter)

   



   }
   return (
      <>
         <img src={logo} className='logo' />
         <div id='makeUser'>
            <div>
               <p>make new user</p>
            </div>
            <button onClick={makeUser}>create User</button>
         </div>
         <div>
            <table>
               <thead>
                  <tr>
                     <td>ID</td>
                     <td>userName</td>
                  </tr>
               </thead>
               <tbody>
                  {users.map((user)=> {
                     return (
                        <tr key={user.id}>
                           <td>{user.id}</td>
                           <td>{user.username}</td>
                        </tr>
                     )
                  })}
               </tbody>
            </table><br /><br />
            <button onClick={delUser}>delete User</button>
         </div>
      </>
   )
}

export default App

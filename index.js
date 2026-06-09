//to use import statement HTML type="module"
// to useFirebase functionality in our project import some code
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-app.js"
import { getDatabase,ref,
                    push,
                    onValue,
                remove } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-database.js"

// an object
//Realtime Database from firebase 
 const firebaseConfig = {
     //databaseURL:process.env.DATABASE_URL
    databaseURL:"https://leads-tracker-app-d8d2c-default-rtdb.firebaseio.com"
 }

  const app = initializeApp(firebaseConfig)
  const database = getDatabase(app)
  const referenceInDB = ref(database,"Leads")
 
//****************************************************************** */


const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const deleteBtn = document.getElementById("delete-btn")


function render(leads) {
    let listItems = ""
    for (let i = 0; i < leads.length; i++) {
        listItems += `
            <li>
                <a target='_blank' href='${leads[i]}'>
                    ${leads[i]}
                </a>
            </li>
        `
    }
    ulEl.innerHTML = listItems
}

onValue(referenceInDB,function(snapshot){
    const snapshotDoesExist = snapshot.exists()
    if (snapshotDoesExist){

        const snapshotValues = snapshot.val()
        //const leads array containing the values inside of snapshotValues object
        const leads = Object.values(snapshotValues)
        render(leads)

    }
    
})

deleteBtn.addEventListener("dblclick", function() {
    remove(referenceInDB)
    //removes all leads manually on screen(all leads from ulEl)
    
    ulEl.innerHTML = ""
    
})

inputBtn.addEventListener("click", function() {
    push(referenceInDB, inputEl.value)
    inputEl.value = ""
  
   
})
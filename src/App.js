import { useState } from "react";
import * as XLSX from "xlsx";
import axios from "axios"


//One total component//
function App() {
  //email state//
  const [emaillist, setemaillist] = useState([])
  //msg box state//
  const [text, settext] = useState("")
  //send button state//
  const [status, setstatus] = useState(false)


  //text box //
  function handlechange(e) {
    settext(e.target.value)
  }


  //input file read//
  function handleemail(event) {
    const file = event.target.files[0]

    const reader = new FileReader()

    reader.onload = (e) => {
      const data = e.target.result
      const workbook = XLSX.read(data, { type: "binary" })
      const sheetname = workbook.SheetNames[0]
      const worksheet = workbook.Sheets[sheetname]
      const emailist = XLSX.utils.sheet_to_json(worksheet, { header: "A" })
      const totalemail = emailist.map((item) => { return item.A })
      //emails to push array//
      setemaillist(totalemail)
    }
    reader.readAsBinaryString(file);
  }


  //for send click api call to send emaillist and what type msg//
  function handlemail() {
    setstatus(true)
    settext("")
    axios.post("http://localhost:5000/sendemail", { text: text, emaillist: emaillist })
      .then(function (data) {
        if (data.data === true) {               //responce true nu vantha alert msg varu//
          alert("Email was sccesfully send")
          setstatus(false)                    //next sending ui aa button to send change//
        }
        else {
          alert("Email was not send")        //api false nu vantha this alert call setstaus sending layae iruku alert varu//
        }
      })
  }

  //UI elementes//
  return (
    <div>

      <div className="bg-blue-900 p-5 text-center text-3xl ">
        <h1>Bulkmail</h1>
      </div>

      <div className="bg-blue-600 p-5 text-center  ">
        <h1>We can help your bussines with sending multiple emails at once</h1>
      </div>

      <div className="bg-blue-400 p-5 text-center  ">
        <h1>Drag and Drop</h1>
      </div>

      <div className="bg-blue-200 p-5  flex flex-col items-center">
        <textarea onChange={handlechange} value={text} className="w-96 h-32 outline-none p-4  border border-black rounded" placeholder="Type Emails..."></textarea>

        <div className="border-2 border-dashed p-4 m-3">
          <input type="file" onChange={handleemail}></input>
        </div>

        <p>Total emails in the file:{emaillist.length}</p>
        <button onClick={handlemail} className="bg-black text-white py-1 px-3 m-3 hover:bg-blue-400 hover:text-black">{status ? "sending" : "send"}</button>
      </div>

      <div className="bg-blue-400 p-5 "></div>

      <div className="bg-blue-300 p-5  "></div>

      <div className="bg-blue-200 p-5 "></div>

    </div>
  )
}
export default App;

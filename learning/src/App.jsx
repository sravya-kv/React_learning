import "./App.css";
import Table from "./components/Table";
// import Card from "./components/Card";
// import Products from "./components/Products";
// import Form from "./components/Form";
// import Display_form from "./components/Display_form";

function App() {

  const theaders=[
    {
      key:"name",label:"Name"
    },
    {
      key:"totalMarks",label:"Total Marks"

    }
  ]
  const tdata=[


    {
      id:1,
      name:"Sarvaya",
      totalMarks:50,
    },

    
    {id:2,
      name:"Kiran",
      totalMarks:55,
    },
      {
      id:3,
      name:"Ram",
      totalMarks:20,
      },

  ]


  return(
  <Table theaders={theaders} tdata={tdata}/>

  
  )
}

export default App;

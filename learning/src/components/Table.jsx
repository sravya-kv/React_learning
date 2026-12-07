import { useState } from 'react'
import './table.css'
export default function Table({theaders,tdata}) {
  const [searchTerm,setSearchTerm]=useState("")
  const [filteredData, setFilteredData] = useState(tdata)



  // function handleSearch(e){
  //   setSearchTerm(e.target.value)

  //   const filterResult = filteredData?.filter((item)=>{
  //     return(
  //       item.name.toLowerCase().includes(e.target.value.toLowerCase())
  //     )
  //   })

  //   setFilteredData(filterResult)



  // }



  return (
    <div className='center'>
      <div className='search-container'>
        {/* <input type="text" className='search-input' name="searchValue" value={searchTerm} onChange={handleSearch}/> */}
      </div>
      <table className='table'>
        <thead>
            <tr>
                {theaders?.map((item,index)=>{
                  return(
                    <th key={index}> {item.label}</th>
                  )
                })}
                
            </tr>
        </thead>
        <tbody>
          {filteredData?.map((item)=>{
            return(
              <tr key={item.id}>{theaders?.map((th)=>{
                return(
                  <td key={th.key}>{item[th.key]}</td>
                )
              })}</tr>

            )

          })}
          
          
        </tbody>
    
      </table>
    </div>
  )
}

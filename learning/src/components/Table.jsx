import React from 'react'
import './table.css'
export default function Table() {
  return (
    <div className='center'>
      <table className='table'>
        <thead>
            <tr>
                <th> Name</th>
                <th> Age</th>
                <th id='email'>email</th>
                <th>status</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>
                    Sravya
                </td>
                <td>24</td>
                <td>afsdddf</td>
                <td>active</td>
            </tr>
              <tr>
                <td>
                    Sravya
                </td>
                <td>24</td>
                <td>afsdddf</td>
                <td>active</td>
            </tr>
              <tr>
                <td>
                    Sravya
                </td>
                <td>24</td>
                <td>afsdddf</td>
                <td>active</td>
            </tr>
        </tbody>
    
      </table>
    </div>
  )
}

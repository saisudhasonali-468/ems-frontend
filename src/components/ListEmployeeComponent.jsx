import React, { useEffect } from 'react'
import { useState } from 'react';
import { listEmployees } from '../services/EmployeeService';

export const ListEmployeeComponent = () => {

const [employees,setEmployees]=useState([])
useEffect(()=>{
    listEmployees().then((response)=>
    {
        setEmployees(response.data);
    }).catch(error=>console.error(error))
},[])

const dummyData=[
    {
        "id":1,
        "firstName":"Ramesh",
        "lastName":"Fedare",
        "email":"ramesh@gmail.com"
    },
    {
        "id": 2,
        "firstName": "Keerthi",
        "lastName": "Suresh",
        "email": "ks@gmail.com"
    },
    {
        "id": 3,
        "firstName": "Mahesh",
        "lastName": "Babu",
        "email": "mahesh@gmail.com"
    }
    ,
    {
        "id": 4,
        "firstName": "Nani",
        "lastName": "Gupta",
        "email": "nani@gmail.com"
    }

]



  return (
      <div className='container'>
        <h2 className='text-center'>List of Employees</h2>
          <table className='table table-striped table-bordered'>
            <thead>
                <tr>
                      <th>Employee Id</th>
                    <th>Employee First Name</th>
                      <th>Employee Last Name</th>
                      <th>Employee Email Id</th>
                </tr>
            </thead>
            <tbody>
                {
                    employees.map(employee => 
                        <tr key={employee.id}>
                            <td>{employee.id}</td>
                            <td>{employee.firstName}</td>
                            <td>{employee.lastName}</td>
                            <td>{employee.email}</td>
                        </tr>)
                }
                
            </tbody>
        </table>


    </div>
  )
}

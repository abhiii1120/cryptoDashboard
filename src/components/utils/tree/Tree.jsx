import React from 'react'
import TreeItem from './TreeItem'

const Tree = ({data}) => {
    console.log(data)
  return (
    <div className=''>
        {data.map((item,index)=>{
           return <TreeItem key={index} item={item}/>
        })}
    </div>
  )
}

export default Tree
import React from 'react'

function Book({id,volumeInfo}) {
    console.log(volumeInfo)
  return (
    <div className='m-5  -10 flex h-[300px] w-[650px] font-bold text-white  rounded-2xl bg-teal-600 shadow-2xl  border border-2 flex-row  justify-center gap-5'>
    <div className='h-300px] w-[500px]'><img className='rounded-2xl h-[300px] w-[400px]' src={volumeInfo.imageLinks.smallThumbnail} /></div>
    <div className='h-[500px] w-[900px]'>
        <h1>Book Title : {volumeInfo.title}</h1>
        <h1>Author Name : {volumeInfo.authors}</h1>
        <h1>Publishers : {volumeInfo.publisher}</h1>
        <h1>Description : {volumeInfo.description.substring(0,200)}...</h1>
        </div>
    </div>
  )
}

export default Book
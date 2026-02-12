"use client"
import React from 'react'
import { useState } from 'react'
import Link from 'next/link'

const Shorten = () => {
  const [url, seturl] = useState("")
  const [shorturl, setshorturl] = useState("")
  const [generated, setgenerated] = useState("")

  const generate = () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      "url": url,
      "shorturl": shorturl
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    fetch("http://localhost:3000/api/generate", requestOptions)
      .then((response) => response.json())
      .then((result) => {
        setgenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
        seturl("")
        setshorturl("")
        alert(result.message)
        console.log(result)
      })
      .catch((error) => console.error(error));
  }



  return (
    <div className='mx-auto max-w-lg bg-purple-100 my-16 p-8 rounded-lg flex flex-col gap-8'>
      <h1 className="text-3xl font-bold text-center">Generate your short URL</h1>

      <div className='flex flex-col gap-4'>
        <input type="text"
          value={url}
          placeholder="Enter your long URL here"
          className='px-4 py-2 bg-white '
          onChange={(e) => seturl(e.target.value)} />

        <input type="text"
          value={shorturl}
          placeholder="Enter your preferred short URL"
          className='px-4 py-2 bg-white'
          onChange={(e) => setshorturl(e.target.value)} />

        <button onClick={generate} className="bg-purple-500 text-white px-2 py-1 rounded-lg font-semibold">Generate</button>
      </div>

      {generated && <> <span className='font-bold'>Links:</span>
      <code>
        
        <Link href={generated} target="_blank" className='bg-violet-200 p-2 rounded-lg'> {generated}</Link>
        </code> </>}
    </div>
  )
}

export default Shorten

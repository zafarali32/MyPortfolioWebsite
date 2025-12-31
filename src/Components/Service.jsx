import React from 'react'

const Service = () => {
    const services = [
        {
            id:1,
            title: "Web Design",
            description: "Creating visually appealing and user-friendly web designs."
        },
        {
            id:2,
            title: "Frontend Development",
            description: "Building responsive and interactive user inter-faces."
        },
        {
            id:3,
            title: "Ms Words",
            description: "Creating any type of Documents and Excels Sheets."
        },
        {
            id:4,
            title: "Backend Develoment",
            description: "Developing robust server-side logic and database."
        },
        {
            id:5,
            title: "Content Writing",
            description: "Content writing for your business and companies."
        },
        {
            id:6,
            title: "Digital Marketing",
            description: "promote your business with our digital marketing team."
        }
    ]
  return (
        <div className=' bg-black text-white py-20 relative ' id='Services'>
            <div className=' container mx-auto px-8 md:px-16 lg:px-24 '>
                <h1 className=' text-4xl font-bold text-center mb-12 hover:hover:text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500'>Services</h1>
                <div className=' grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                    {services.map(service =>(
                        <div key={service.id} className=' bg-gray-800 px-6 pb-6 rounded-lg hover:shadow-lg transform transition-transform
                         duration-300 hover:scale-105'>
                            <div className=' text-2xl font-bold text-right  hover:hover:text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-400'>
                                {service.id}
                            </div>
                            <h3 className=' mt-2 text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500'>
                                {service.title}
                            </h3>
                            <p className=' mt-2 text-gray-300'>{service.description}</p>
                            <a href="#" className=' mt-4 inline-block text-green-400 hover:text-blue-500 rounded-lg px-4 py-2'>Read More</a>
                        </div>
                    ))}
                </div>
            </div>
         </div>
  )
}

export default Service

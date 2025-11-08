import React from 'react'
import Holidays from './Holidays'
import Navbar from './Navbar'
import WebDiv from './WebDiv'

function App() {
  const obj=[
    {
      url:"https://www.themaharajatrain.com/wp-content/uploads/2024/09/Why-did-IRCTC-launch-the-Maharajas-Express.webp",
      description:`Maharajas' Express train package combines the opulence of luxury with charm 
      A Maharajas' Express tariff for Indian Maharajas' booking encompasses each and every need of their customers. This `},
      {
        url:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4OD8WiThel6uY1YexxlFG1p4jxaV_E_BwVg&s",
        description:"International temple packages focus on destinations with a significant presence of temples and religious sites, such as Thailand, Cambodia, Nepal, Indonesia, Japan, and Sri Lanka, often including tours to temples in Thailand. Travel agencies specializing in spiritual or international travel,"
      },
      {
        url:"https://5.imimg.com/data5/NJ/WT/GLADMIN-71528124/2-500x500.png",
        description:"Indian destinations such as Goa, Kerala, Rajasthan, and Andaman. These packages provide a convenient and cost-effective way to travel within India, with options ranging from spiritual tours to short getaways and family-friendly itineraries"

      }


  ];

  const arrobj = [
  {
    title: "E-commerce Features",
    description: "Support for online transactions, shopping carts, and product payment gateways. If you plan to run an online store.",
    icon: "🛒",
    link: "Learn more"
  },
  {
    title: "Disk Space",
    description: "The amount of storage space provided for your website files, emails, databases, etc.",
    icon: "💽",
    link: "Learn more"
  },
  {
    title: "Server Location",
    description: "The physical location of the server hosting your website, which can affect page load times and SEO.",
    icon: "🗄️",
    link: "Learn more"
  },
  {
    title: "One-Click Installers",
    description: "Tools like Softaculous or Fantastico that simplify the installation of popular web applications like WordPress, Joomla, or Drupal.",
    icon: "⚙️",
    link: "Learn more"
  },
  {
    title: "Script Support",
    description: "Support for programming languages and scripts such as PHP, Python, Perl, and Ruby on Rails.",
    icon: "📜",
    link: "Learn more"
  },
  {
    title: "Domain Hosting",
    description: "The ability to host one or more domain names on the same hosting account.",
    icon: "🌐",
    link: "Learn more"
  }
];



  return (
    <>
    <Navbar/>
    <div className='flex my-5 justify-center bg-gray-200 h-160'>
      {
        obj.map((ob,index) => <Holidays  key={index}  {...ob}  />)

      }
    </div>
    <div className='flex flex-wrap justify-center'>
      {
       arrobj.map((obj,index)=> <WebDiv key={index} {...obj} />)
      }
    </div>
    </>
  )
}

export default App
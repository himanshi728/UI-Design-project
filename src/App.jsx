
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {

  const users = [
    {
      img:'https://images.unsplash.com/photo-1600275669439-14e40452d20b?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8b2ZmaWNlJTIwd29tZW58ZW58MHx8MHx8fDA%3D', 
      intro:'',
      tag:'Satisfied'
    },
    {
      img:'https://images.unsplash.com/photo-1562071707-7249ab429b2a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 
      intro:'',
      tag:' Underserved'
    },
    {
      img:'https://images.unsplash.com/photo-1507206130118-b5907f817163?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG9mZmljZSUyMHdvbWVufGVufDB8fDB8fHww', 
      intro:'',
      tag:'Underbanked'
    },
    {
      img: 'https://images.unsplash.com/photo-1590650153855-d9e808231d41?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8b2ZmaWNlJTIwd29tYW58ZW58MHx8MHx8fDA%3D',
      intro: '',
      tag: 'Workingwomen'
    },
    {
      img: 'https://images.unsplash.com/photo-1545184180-25d471fe75eb?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2luZyUyMG1lbnxlbnwwfHwwfHx8MA%3D%3D',
      intro: '',
      tag: 'Undermeeting'
    },
    {
      img: 'https://images.unsplash.com/photo-1756670164589-08daf1a0d236?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fHdvcmtpbmclMjBtZW58ZW58MHx8MHx8fDA%3D',
      intro: '',
      tag: 'Woodshaper'
    },
  ]
  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  )
}

export default App

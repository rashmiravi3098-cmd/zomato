import React,{useRef} from 'react'

const Task3 = () => {
    const homeRef = useRef(null)
    const aboutRef = useRef(null)
    const contactRef = useRef(null)

    const scroll = (sectionRef) => {
        sectionRef.current.scrollIntoView({
            behavior: "smooth"
        })
    }
  return (
    <div>
          <h1>Scroll to Section</h1>

            <button onClick={() => scroll(homeRef)}>Home</button>

            <button onClick={() => scroll(aboutRef)}>About</button>

            <button onClick={() => scroll(contactRef)}>Contact</button>

            <div ref={homeRef} style={{height:"300px",
                                       backgroundColor:"pink",
                                       padding:"20px"
                                     }}>
                <h2>Home Section</h2>
                <p>Welcome to Home Page!</p>
            </div>

            <div ref={aboutRef} style={{height:"300px",
                                        backgroundColor:"red",
                                        padding:"20px"
                                      }}>
                <h2>About Section</h2>
                <p>This is About Section.</p>
            </div>

            <div ref={contactRef} style={{height:"300px",
                                          backgroundColor:"lightgreen",
                                          padding:"20px"
                                        }}>
                <h2>Contact Section</h2>
                <p>This is Contact Section.</p>
            </div>
    </div>
  )
}

export default Task3
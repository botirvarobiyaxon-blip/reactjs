import { use } from "react"
import { useState, useEffect } from "react"
function About() {
    const [sanash, sanashniUlash] = useState(0)
    const [box, boxniUlash] = useState(false)
    const [scroll, scrollniulash] = useState(false)
    useEffect(() => {
        const scrollQilish = () => {
            if (window.scrollY > 300) {
            scrollniulash(true)
            } else {
            scrollniulash(false)
        }
        }
        window.addEventListener('scroll', scrollQilish)
        
        return () => {
        window.removeEventListener('scroll', scrollQilish)

        }
    })
    return (
        <div>
            <button onClick={() => sanashniUlash(sanash + 1)}>
                qoshish
            </button>
            <br />
            <button onClick={() => sanashniUlash(sanash - 1)}>
                ayrish
            </button>
            <p>{sanash}</p>



           


            
        </div>
    )
}
export default About
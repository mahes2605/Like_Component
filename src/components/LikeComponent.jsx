import { useState } from "react"

export default function LikeComponent(props) {
    const [Ison,setIson]=useState(false)
    function ChangeIson(){
        if(Ison){
            setIson(false)
        }else{
            setIson(true)
        }
    }
    return(
        <>
        <h3 style={{fontSize:'25px'}}>{Ison ? <i class="bi bi-heart"></i>:<i class="bi bi-heart-fill"  style={{color:'red'}}></i>}</h3>
        <button onClick={ChangeIson}>Like</button>





        </>
    )
    
};

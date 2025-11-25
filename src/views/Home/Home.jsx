import React, { useState } from 'react'
import "./Home.css"
import Emojibutton from '../../components/EmojiButton/EmojiButton';
import ColorButton from '../../components/ColorButton/ColorButton';
import imgRotate from "./rotate.png";

function Home() {
const[emoji,setEmoji]= useState("😇")
const [slidervalue,setslidervalue]=useState(50);
const[bgColor,setBgcolor]=useState("#ffffff")
const[angle,setAngle]=useState(0);

  return (
    <div>
 <h1 className='header'> Playing with Emoji using{" "}
     <span className='header-highlight'>UseState</span></h1>
      
<p className='app-description'> 
    useState is a React Hooks were introduced,
     <code>Usestate</code> was primarily managed in class components.
</p>
<div 
className='emoji-container'
 style={{
    fontSize:`${slidervalue}px`,
   backgroundColor: bgColor,
}}> 
<span style={{transform:`rotate(${angle}deg)`
}}
className='emoji'>
  {emoji}
 
</span>

</div>
<div className='slider-container'>
    
    <input type='range' min="0" max="100" className='slider'
    onChange={(e)=>{setslidervalue(e.target.value)}}
    value={slidervalue}/>
</div>
<div className="angle-rotate">
    <img 
    src={imgRotate} 
    alt='rotate' 
    className='rotate-image'
    onClick={()=>{
      setAngle(angle + 45);
    }}/>
    
</div>
<div className='emoji-picker'>  
    <Emojibutton emoji={"☺️"}setEmoji={setEmoji}/>
    <Emojibutton emoji={"🐒"}setEmoji={setEmoji}/>
    <Emojibutton emoji={"👑"}setEmoji={setEmoji}/>
   <Emojibutton emoji={"💐"}setEmoji={setEmoji}/>
   <Emojibutton emoji={"🌍"}setEmoji={setEmoji}/>
   <Emojibutton emoji={"🏆"}setEmoji={setEmoji}/>
<Emojibutton emoji={"💧"}setEmoji={setEmoji}/>
<Emojibutton emoji={"💰"}setEmoji={setEmoji}/>

<Emojibutton emoji={"🦢"}setEmoji={setEmoji}/>
<Emojibutton emoji={"👒"}setEmoji={setEmoji}/>


</div>
<div className='color-picker'>
        
<ColorButton bgColor={"#fcfdfcff"} setBgcolor={setBgcolor}/>
<ColorButton bgColor={"#f7ecbcff"} setBgcolor={setBgcolor}/>
<ColorButton bgColor={"#f7dadaff"} setBgcolor={setBgcolor}/>
<ColorButton bgColor={"#e4f1b5ff"} setBgcolor={setBgcolor}/>
<ColorButton bgColor={"#d1efb8ff"} setBgcolor={setBgcolor}/>
<ColorButton bgColor={"#fae3f2ff"} setBgcolor={setBgcolor}/>
<ColorButton bgColor={"#1f2218ff"} setBgcolor={setBgcolor}/>
<ColorButton bgColor={"#c7fdc5ff"} setBgcolor={setBgcolor}/>
<ColorButton bgColor={"#bdebfcff"} setBgcolor={setBgcolor}/>
<ColorButton bgColor={"#d5dee0ff"} setBgcolor={setBgcolor}/>


       </div>
    </div>
  )
}

export default Home

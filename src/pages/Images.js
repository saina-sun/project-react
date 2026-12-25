import React, { useState, useEffect, useRef } from 'react';
import '../App.css';
import Pop from '../component/PopUp'
import HoverableIcon from '../component/HoverableIcon';
import FlashCard from'../component/FlashCard';


function Images() {
  const inputRef = useRef(null);

       useEffect(() => {
  inputRef.current.focus();
}, []);

  return (
    <main className="images-page" style={{width:"100%",height:"100%"}}>
      <div style={{ display: "flex", gap: "5px", right: "10px", marginRight: "10px", top: "5px", left: "5px", justifyContent: "space-between" }} >
          <div className="lipop chattext" style={{ display: "flex" }}>
          <p style={{ fontSize: "15px", fontWeight: "bold", margin: 0 }}>ChatGPT</p>
          <img src={`${process.env.PUBLIC_URL}/photo/inline-svg-20.svg`} alt="SVG" className='mobile' style={{ width: "15px", height: "15px" }} />
          <div className="popup-container"><Pop

            firstColor="#78a4ea"
            secColor="#f7f7f7"
            title="Try advanced features for free"
            explain="Get smarter responses, upload files, create images, and more by logging in."

          /></div>
        </div>
          <div style={{ display: "flex", gap: "5px", right: "10px", marginRight: "10px", top: "5px", left: "5px", justifyContent: "flex-end" }} >
          <button className="" style={{ width: "65px", height: "50px", backgroundColor: "#E8E8E8", color: "black", borderRadius: "50px", border: "solid #E8E8E8 1px", fontWeight: "bold" }}>Log in</button>
          <button className='' style={{ width: "120px", height: "50px", backgroundColor: "#212121", color: "white", borderRadius: "50px", border: "solid #414141 1px", fontWeight: "bold" }}>Sign up for free</button>
        </div>
        </div>
        
        
        <div className="mainimagepage" >
          <p style={{ fontSize: "28px",marginTop:"30px",marginBottom:"20px"}}>Images</p>
          <div className="inputboximage">
            <div className="plus">
             <img
                src={`${process.env.PUBLIC_URL}/photo/inline-svg-27.svg`}
                alt="SVG"
                style={{ margin: "10px" }}
              />
              <HoverableIcon tooltipText="Add files and more" />
            </div>

            <input
               className="main-input"
              type="text"
              ref={inputRef}
              placeholder="Describe a new image "
            />

           <div style={{ display: "flex", alignItems: "center" }}>
              <div className="plus">
               <img
                  src={`${process.env.PUBLIC_URL}/photo/inline-svg-22.svg`}
                  alt="SVG"
                 style={{ margin: "0px 20px", width: "20px", height: "auto" }}
                />
               <HoverableIcon tooltipText="Start dictation" />
              </div>

             <div className="plus send-button">
                <img
                  src={`${process.env.PUBLIC_URL}/photo/inline-svg-41.svg`}
                  alt="SVG"
                  style={{ margin: "20px" }}
                />
                <HoverableIcon tooltipText="send message" />
              </div>
           </div>  {/* بستن div دکمهها */}
         </div>
         <p style={{ marginTop:"50px",marginBottom:"20px"}}><b>Create an image</b></p>
         <div className="wrapper"style={{ position: "relative" }}>
          <div className="content"style={{ display: "grid",gridTemplateColumns: "repeat(4, 1fr)", gap: "8px"}}>
            <FlashCard
        text="Aerial view"
        image={`${process.env.PUBLIC_URL}/photo/drone-view-ada14b68403f230a0210b2dee6ff8353f52a5632e06cfb38f55048a1990853b6.webp`}/>
        
        <FlashCard
        text="Collector's tin"
        image={`${process.env.PUBLIC_URL}/photo/collectors-tin-31391d96e4f005b1bebdd4b3c266513aa8964303352764954dc583c60ce15e4e.webp`}/>

        <FlashCard
        text="80s flashback"
        image={`${process.env.PUBLIC_URL}/photo/80s-flashback-a00031b0a07c584db431969185a66fa7a682675803f4be5cda3ba17c61d405eb.webp`}/>
        
        <FlashCard
        text="caricature"
        image={`${process.env.PUBLIC_URL}/photo/caricature-32705045db0710f0d140c562c82cd424c0d0a4cb4cbcf546a9cd9e8b278bdee3.webp`}/>
        
        <FlashCard
        text="sketch"
        image={`${process.env.PUBLIC_URL}/photo/sketch-d7b1709f2b3a7a60e79fa8bfbe7c843c18f27f4c6a221fc5c0ecf6d18d3a1fe2.webp`}/>
        
        <FlashCard
        text="stickers"
        image={`${process.env.PUBLIC_URL}/photo/stickers-18de392f7686bfb1d3099d5196f05a69f915a95c3078b1f3f8d618dba2a21cae.webp`}/>
        
        <FlashCard
        text="photo booth"
        image={`${process.env.PUBLIC_URL}/photo/photo-booth-afb1f5541d9765123efa3f17cf069e4f62f635e639bd8463d1a3976a9433baa8.webp`}/>
        
        <FlashCard
        text="y2k digicam"
        image={`${process.env.PUBLIC_URL}/photo/y2k-c83c217f3d66d6330f707c270ae4e4f2446f8716c94e29788606288649151db5.webp`}/>
        
        <FlashCard
        text=""
        image={`${process.env.PUBLIC_URL}/photo/anime-sheet.webp`}/>
        
        <FlashCard
        text=""
        image={`${process.env.PUBLIC_URL}/photo/70s-bc70a746219f072abdc031abae89d9083624826fe20cf80e77e613710e1ef913.webp`}/>

        <FlashCard
        text=""
        image={`${process.env.PUBLIC_URL}/photo/impressionism-8a90c0c21d2cca8fe4d5c3309d39bafb03315cbb05c2750729f9229fc57cd680.webp`}/>
        
        <FlashCard
        text=""
        image={`${process.env.PUBLIC_URL}/photo/pin-collection-34b419410824b90fed76556057d79f55a58cfd5c4734417add1c8f28954abbf3.webp`}/>
        
        <FlashCard
        text=""
        image={`${process.env.PUBLIC_URL}/photo/underwater-sheet.webp`}/>
        
        <FlashCard
        text=""
        image={`${process.env.PUBLIC_URL}/photo/3d-avatar-sheet.webp`}/>
        
        <FlashCard
        text=""
        image={`${process.env.PUBLIC_URL}/photo/acrylic-fd94a9623f976f198b81481543db5f65a3258ce5dee1434de0cc782ad9b7f25a.webp`}/>
        
        <FlashCard
        text=""
        image={`${process.env.PUBLIC_URL}/photo/felt-2d344687da002475665d73044e8e231076f6e442bc2c3af80ea5f52637acaebb.webp`}/>
       
        
        </div>
        <div class="blur-overlay"></div>
         
         <div className="white-overlay">  <button
    className=""
    style={{
      position: "absolute",
      left: "50%",
      bottom: "300px",          // ← ارتفاع دکمه از پایین wrapper؛ برای وسط ناحیه محو تنظیم کن
      transform: "translateX(-50%)",
      width: "210px",
      height: "45px",
      backgroundColor: "#E8E8E8",
      color: "black",
      borderRadius: "50px",
      border: "solid #E8E8E8 1px",
      zIndex: 20,              // ← بالاتر از overlayها
      cursor: "pointer",
      fontSize:"14px",
      padding:"5px",
      fontWeight:"initial"
    }}
  >
    Log in or Sign up to see more
  </button></div>
         
        </div>
          
        </div>
          <p style={{ margin: "20px 310px",paddingBottom:"20px",fontSize:"12px",color:"#ADADAD" }}>ChatGPT is AI. By using it, you agree to our Terms & Privacy Policy. Chats may be reviewed and used to improve our AI models. Learn more</p>
    </main>
    

  );
}

export default Images;
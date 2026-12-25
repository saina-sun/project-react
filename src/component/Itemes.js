// function Itemes({  text,image,header }) {
//   return (
    

//     <div className="Itemes" style={{}}>
//         <div style={{backgroundColor:"black",width:"64px",height:"64px"}} >
// <img src={image}/>
//         </div>
//       <div>
//        <h1>{header} </h1>
//        <p style={{}}> {text}</p></div>
//       </div>
     
function Itemes({ text, image, header }) {
  return (
    <div
      className="Itemes"
      style={{
        display: "flex",
        alignItems: "flex-start", // یا "center" اگه می‌خوای عمودی وسط باشه
        gap: "16px",cursor:"pointer"
      }}
    >
      {/* بخش عکس */}
      <div
        style={{
          backgroundColor: "black",
          width: "64px",
          height: "64px",
          flexShrink: 0, // جلوگیری از کوچک شدن عکس
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "8px", // اختیاری
          overflow: "hidden",
        }}
      >
        <img
          src={image}
          
          style={{
            width: "36px",
            height: "36px",
            objectFit: "contain", // یا "cover" بسته به طراحی
          }}
        />
      </div>

      {/* بخش متن */}
      <div style={{ flex: 1 }}>
        <h1 style={{ margin:"", fontSize: "18px",color:"black" }}>{header}</h1>
        <p style={{ margin: "4px 0 0", color: "#555", fontSize: "14px" }}>
          {text}
        </p>
      </div>
    </div>
  );
}

export default Itemes;
//   );
// }

// export default Itemes;
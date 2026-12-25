function FlashCard({  text, image }) {
  return (
    

    <div className="flashcard" style={{ backgroundImage: `url(${image})` , 
  backgroundSize: "cover",
  backgroundPosition: "center",
  width: "190px",
  height: "250px",
  display: "flex",
  alignItems: "flex-end",      // وسط عمودی
  justifyContent: "left",  // وسط افقی
  color: "white",
  fontSize: "12px",
  fontWeight: "bold",
  textShadow: "1px 1px 4px black",borderRadius: "25px"}}><p style={{margin:"12px"}}> {text}</p></div>
  
  );
}

export default FlashCard;
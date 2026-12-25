import Itemes from'../component/Itemes';
import { NavLink } from 'react-router-dom';

function Help() {
  return (

        <div className="help-page" style={{
      backgroundColor: "#FFFFFF",
      minHeight: "100dvh",
      width: "100%",className:"help-page"
    }}>
    <main style={{ backgroundColor:"#FFFFFF" ,  minHeight: "100vh",
  minHeight: "100dvh",
  width:"100%" ,padding:"50px 200px 0px 200px",width: "100%",boxSizing:"border-box"}}>

    <div style={{display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',marginBottom:"50px"}}>
     <h1 style={{color:"black"}}>OpenAI</h1>
     <div style={{gap:"8px",position: 'relative'}}>
      <button
    className=""
    style={{
      width: "",
      height: "",
      backgroundColor: "#E8E8E8",
      color: "black",
      borderRadius: "50px",
      border: "solid #E8E8E8 1px",
      cursor: "pointer",
      fontSize:"14px",
      padding:"5px",
      fontWeight:"initial",
      display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        padding: '8px 16px',
        lineHeight: 1,
        border: 'none',
        cursor: 'pointer',
        marginRight:"15px"
    }}
  >
   <img style={{width: "20px",
      height: "20px",}} src={`${process.env.PUBLIC_URL}/photo/help (10).svg`}/> English 
  </button>
 
  <NavLink style={{color:"black"}} to="/deep-research"><p >Login</p></NavLink>
          

  
    
  
  </div>
    </div>

    <div className="search-input"style={{ 
    borderBottom: "2px solid black",
    backgroundColor: "white",
    padding: "20px 4px",
  }}
>
   
  <img src={`${process.env.PUBLIC_URL}/photo/help (1).svg`} style={{width: "20px",
    height: "20",margin:" 0px 10px"}}/>
  
  <input
    type="text"
    placeholder="Search for articles..."
    style={{
      color:"black",
     width: "928px",
    height: "",
      border: "none",
      outline: "none",
      background: "transparent",
      fontSize: "16px"}} />
</div>

<div className="item" style={{marginTop:"70px",display: "grid",gridTemplateColumns: "repeat(3, 1fr)", gap: "90px"}}>
<Itemes
        header="Account, login and billing"
        text="Refund requests, billing and login issues"

        image={`${process.env.PUBLIC_URL}/photo/help (2).svg`}/>

   <Itemes
        header="API"
        text="Common questions related to our APIs and models"

        image={`${process.env.PUBLIC_URL}/photo/help (3).svg`}/>
     <Itemes
        header="ChatGPT"
        text="All things about ChatGPT"
        image={`${process.env.PUBLIC_URL}/photo/help (4).svg`}/>
     <Itemes
        header="ChatGPT Ads"
        text="Learn how to set up, launch, and manage campaigns for ChatGPT Ads."
        image={`${process.env.PUBLIC_URL}/photo/help (5).svg`}/>
     <Itemes
        header="ChatGPT Business"
        text="Guides and FAQs to help you manage your ChatGPT Business workspace, including billing, roles and permissions, and troubleshooting."
        image={`${process.env.PUBLIC_URL}/photo/help (5).svg`}/>
     <Itemes
        header="ChatGPT Enterprise and Edu"
        text="Guides for workspace setup, security, and day-to-day use in ChatGPT Enterprise and Edu."
        image={`${process.env.PUBLIC_URL}/photo/help (6).svg`}/>
     <Itemes
        header="ChatGPT Sites"
        text="Learn how to create, publish, and manage websites and apps with ChatGPT Sites."
        image={`${process.env.PUBLIC_URL}/photo/help (5).svg`}/>
     <Itemes
        header="Codex"
                text="Learn more about Codex, our AI coding agent that helps you write, review, and ship code faster."
        image={`${process.env.PUBLIC_URL}/photo/help (5).svg`}/>
     <Itemes
        header="Open Models (gpt-oss)"
        text="Information regarding our open-weight models, gpt-oss"
        image={`${process.env.PUBLIC_URL}/photo/help (5).svg`}/>

        <Itemes
        header="Privacy and policies"
        text="Details on data privacy and usage policies"
        image={`${process.env.PUBLIC_URL}/photo/help (7).svg`}/>
         
         <Itemes
        header="Secure sign in"
        text="Signing into connected apps"
        image={`${process.env.PUBLIC_URL}/photo/help (5).svg`}/>
        
        <Itemes
        header="SSO, SCIM, and User Management"
        text="
Guides for configuring SSO, SCIM, and User Management on Enterprise Accounts"
        image={`${process.env.PUBLIC_URL}/photo/help (5).svg`}/>
        
         
</div>
<div>
 <div style={{display: 'flex', gap:"20px",justifyContent: 'center' ,margin:"40px"}}>
  <img src={`${process.env.PUBLIC_URL}/photo/help (6).png`} style={{width:"35px",height:"35px",display: 'flex', justifyContent: 'center'}}></img>
</div> 
<div style={{display: 'flex', gap:"25px",justifyContent: 'center',marginBottom:"40px"}}>
<a href="/page" style={{ textDecoration: 'none',color:"#5d5d5d" ,fontSize: "14px",marginBottom:"60px"}}>
 ChatGPT
</a>
<a href="/page" style={{ textDecoration: 'none',color:"#5d5d5d",fontSize: "14px" }}>
 API
</a>
<a href="/page" style={{ textDecoration: 'none',color:"#5d5d5d" ,fontSize: "14px"}}>
 Service Status
</a>
<a href="/page" style={{ textDecoration: 'none' ,color:"#5d5d5d",fontSize: "14px"}}>
 Cookie Preferences
</a>
  
</div>


</div>
    </main>
   </div> 
  );
}

export default Help;
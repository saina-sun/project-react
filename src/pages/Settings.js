import Switch_Button  from '../component/Switch_Button';

function Settings() {
  return (
    <main className="sett"style={{ width: "100%", minHeight: "100vh", boxSizing: "border-box", height: "100%", margin: "0px", padding: "0px" ,fontSize:"13px"}}>
      <div style={{ display: "flex", gap: "5px", margin: "5px 15px 0", justifyContent: "flex-end" }} >
        <button className="login" style={{ width: "65px", height: "50px", backgroundColor: "#E8E8E8", color: "black", borderRadius: "50px", border: "solid #E8E8E8 1px", fontWeight: "bold" }}>Log in</button>
        <button className='mobile' style={{ width: "120px", height: "50px", backgroundColor: "#212121", color: "white", borderRadius: "50px", border: "solid #414141 1px", fontWeight: "bold" }}>Sign up for free</button>
      </div>
      <div style={{ margin: "0 auto", width: "80%",  display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", justifyContent: "flex-start", flexDirection: "column" }}>
          <p style={{ fontSize: "25px", color: "white", fontWeight: "bold" }}>Settings</p>

          <div>
            <div style={{marginLeft:"110px" ,marginBottom:"5px",fontWeight:"bold"}}><p>General</p> </div>
            <div style={{ display: "flex", width: "100%", height: "200px", flexDirection: "column", alignItems: "center", alignItems: "center" }}>
              
              <div className="settbox"style={{ display: "flex", flexDirection: "column", backgroundColor: "#3a3939", border: "1px black solid", borderRadius: "30px", margin: "0 auto", width: "80%", height: "auto", padding: "10px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" ,margin    :"20px"}}>
                  <p>Apearence </p>
                  <select style={{ width: "100%",textAlign: "right" }}>
                    <option>system</option>
                    <option>light</option>
                    <option>dark</option>
                  </select>
                </div>
                <div style={{ flexShrink: 0, height: "1px", backgroundColor: "gray" ,width:"90%",margin:"0 auto"}}></div>
                 
                <div style={{ display: "flex", justifyContent: "space-between" ,margin:"20px"}}>
                 <p>Language</p>
                  <select style={{ width: "100%",textAlign: "right" }}>
                    <option value="fa">فارسی</option>
                    <option value="en">English</option>
                    <option value="ar">العربية</option>
                    <option value="de">Deutsch</option>
                    <option value="fr">Français</option>
                    <option value="es">Español</option>
                    <option value="it">Italiano</option>
                    <option value="pt">Português</option>
                    <option value="ru">Русский</option>
                    <option value="zh">中文</option>
                    <option value="ja">日本語</option>
                    <option value="ko">한국어</option>
                    <option value="tr">Türkçe</option>
                    <option value="nl">Nederlands</option>
                    <option value="sv">Svenska</option>
                    <option value="no">Norsk</option>
                    <option value="da">Dansk</option>
                    <option value="fi">Suomi</option>
                    <option value="pl">Polski</option>
                    <option value="uk">Українська</option>
                    <option value="el">Ελληνικά</option>
                    <option value="he">עברית</option>
                    <option value="hi">हिन्दी</option>
                    <option value="ur">اردو</option>
                    <option value="bn">বাংলা</option>
                    <option value="th">ไทย</option>
                    <option value="vi">Tiếng Việt</option>
                    <option value="id">Bahasa Indonesia</option>
                    <option value="ms">Bahasa Melayu</option>
                    <option value="sw">Kiswahili</option>
                    <option value="ro">Română</option>
                    <option value="hu">Magyar</option>
                    <option value="cs">Čeština</option>
                    <option value="sk">Slovenčina</option>
                    <option value="bg">Български</option>
                    <option value="hr">Hrvatski</option>
                    <option value="sr">Српски</option>
                    <option value="ca">Català</option>
                    <option value="fa-AF">دری</option>
                    <option value="ps">پښتو</option>
                    <option value="az">Azərbaycan dili</option>
                    <option value="ka">ქართული</option>
                    <option value="hy">Հայերեն</option>
                  </select>

                </div>

              </div>


            </div>
            <div style={{marginLeft:"110px" ,marginBottom:"5px",fontWeight:"bold"}}><p>Data controls</p> </div>
            
            <div style={{ display: "flex", width: "100%", height: "200px", flexDirection: "column", alignItems: "center", alignItems: "center"}}>

              <div className="settbox" style={{ display: "flex", flexDirection: "column", backgroundColor: "#3a3939", border: "1px black solid", borderRadius: "30px", margin: "0 auto", width: "80%", height: "auto", padding: "10px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" ,margin    :"20px"}}>
                  <div className="settpart" style={{width:"90%"}}><h4 style={{fontWeight:"bold",marginBottom:"5px"}}>Improve the model for everyone</h4><p>Allow your content to be used to train our models, which makes ChatGPT better for you and everyone who uses it. We take steps to protect your privacy. Learn more</p></div>
                  <Switch_Button/>
                </div>
                <div style={{ flexShrink: 0, height: "1px", backgroundColor: "gray" ,width:"90%",margin:"0 auto"}}></div>
                 
                <div style={{ display: "flex", justifyContent: "space-between" ,margin:"20px"}}>
                 <div style={{width:"90%"}}><h4 style={{fontWeight:"bold",marginBottom:"5px"}}>Marketing measurement</h4><p>These cookies help us measure the effectiveness of our marketing campaigns.</p></div>
                  <Switch_Button />
                </div>

              </div>


            </div>
          </div>
        </div>

      </div>

    </main>
  );
}

export default Settings;
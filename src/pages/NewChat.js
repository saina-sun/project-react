import React, { useState, useEffect, useRef } from 'react';
import '../App.css';
import Pop from '../component/PopUp';
import HoverableIcon from '../component/HoverableIcon';

function NewChat() {
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const newMessages = [...messages, { role: 'user', content: text }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.REACT_APP_OPENROUTER_KEY}`,
        },
        body: JSON.stringify({
          model: 'openrouter/free',
          messages: newMessages,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`HTTP ${res.status}: ${errText}`);
      }

      const data = await res.json();
      const reply = data.choices?.[0]?.message?.content ?? 'پاسخی دریافت نشد.';

      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: `⚠️ خطا: ${err.message}` },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };


  const inputBox = (
    <div className="input-box">
      <div className="plus">
        <img src={`${process.env.PUBLIC_URL}/photo/inline-svg-21.svg`} alt="SVG" style={{ margin: "10px" }} />
        <HoverableIcon tooltipText="Add files and more" />
      </div>

      <input
        className="main-input"
        type="text"
        ref={inputRef}
        placeholder="Ask ChatGPT..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <div style={{ display: "flex", alignItems: "center" }}>
        <div className="plus">
          <img src={`${process.env.PUBLIC_URL}/photo/inline-svg-22.svg`} alt="SVG" style={{ margin: "0px 20px", width: "20px", height: "auto" }} />
          <HoverableIcon tooltipText="Start dictation" />
        </div>

        <div
          className="plus send-button"
          onClick={sendMessage}
          style={{ cursor: 'pointer', opacity: loading ? 0.5 : 1 }}
        >
          <img src={`${process.env.PUBLIC_URL}/photo/inline-svg-23.svg`} alt="SVG" style={{ margin: "20px" }} />
          <HoverableIcon tooltipText="send message" />
        </div>
      </div>
    </div>
  );

  const hasMessages = messages.length > 0 || loading;

  return (
     
    
    <div className={`chat-wrapper ${hasMessages ? 'has-messages' : ''}`}>
      <div className="top-title" style={{ display: "flex", justifyContent: "space-between", width: "100%", backgroundColor: "black",padding:"10px",paddingLeft:"20px" }}>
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


        <div style={{ display: "flex", gap: "5px", right: "10px", marginRight: "10px", }} >
          <button className="login" style={{ width: "65px", height: "50px", backgroundColor: "#E8E8E8", color: "black", borderRadius: "50px", border: "solid #E8E8E8 1px", fontWeight: "bold" }}>Log in</button>
          <button className='mobile' style={{ width: "120px", height: "50px", backgroundColor: "#212121", color: "white", borderRadius: "50px", border: "solid #414141 1px", fontWeight: "bold" }}>Sign up for free</button>
        </div>
      </div>
      {/* هدر بالا */}
     

      {!hasMessages ? (
        // 🟡 حالت خالی: welcome + input وسط صفحه
        <div className="empty-state">
          <p className="welcome-text">Where should we begin?</p>
          {inputBox}
        </div>
      ) : (
        // 🟢 حالت چت: پیام‌ها بالا، input پایین
        <>
          <div className="messages-container">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`message ${m.role === 'user' ? 'message-user' : 'message-assistant'}`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="message message-assistant typing">...</div>
            )}
            <div ref={bottomRef} />
          </div>
          {inputBox}
        </>
      )}

      {/* policy پایین */}
      <p className="policy" style={{
        margin: 0,
        color: "#8a8a8a",
        fontSize: "12px",
        textAlign: "center",
        flexShrink: 0,
      }}>
        ChatGPT is AI. By using it, you agree to our Terms & Privacy Policy...
      </p>
    </div>
  );
}

export default NewChat;
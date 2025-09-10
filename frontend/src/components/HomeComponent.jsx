import React from "react";
import { ArrowRight, PlayCircle } from "lucide-react";

const HomeComponent = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #fff 0%, #fff 100%)",
        // background: "linear-gradient(135deg, #97acbcff 0%, #0052cc 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Noto Sans", "Ubuntu", "Droid Sans", "Helvetica Neue", sans-serif',
      }}
    >
      <div
        style={{
          background: "#ffffff",
          borderRadius: "12px",
          boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15)",
          padding: "48px",
          // width: "100%",
          // maxWidth: "1200px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          alignItems: "center",
          gap: "40px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative elements */}
        <div
          style={{
            position: "absolute",
            top: "-60px",
            right: "-60px",
            width: "120px",
            height: "120px",
            background: "linear-gradient(135deg, #667eea, #0052cc)",
            borderRadius: "50%",
            opacity: "0.1",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-40px",
            left: "-40px",
            width: "80px",
            height: "80px",
            background: "linear-gradient(135deg, #667eea, #0052cc)",
            borderRadius: "50%",
            opacity: "0.1",
          }}
        />

        {/* Left Section */}
        <div>
          <h1
            style={{
              fontSize: "42px",
              fontWeight: "800",
              color: "#172b4d",
              lineHeight: "1.2",
              marginBottom: "20px",
              letterSpacing: "-0.5px",
            }}
          >
            Capture, organize, and <br />
            tackle your to-dos from <br />
            anywhere.
          </h1>

          <p
            style={{
              color: "#5e6c84",
              fontSize: "18px",
              lineHeight: "1.6",
              marginBottom: "30px",
              maxWidth: "500px",
            }}
          >
            Escape the clutter and chaos — unleash your productivity with Trello.
          </p>

          {/* Email Input + Button */}
          <form
            style={{
              display: "flex",
              maxWidth: "450px",
              marginBottom: "12px",
              boxShadow: "0 8px 16px rgba(102, 126, 234, 0.2)",
              borderRadius: "12px",
              overflow: "hidden",
            }}
          >
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                flex: 1,
                padding: "16px 20px",
                fontSize: "16px",
                border: "2px solid #e4e6ea",
                outline: "none",
                backgroundColor: "#fafbfc",
              }}
            />
            <button
              type="submit"
              style={{
                background: "linear-gradient(135deg, #667eea 0%, #0052cc 100%)",
                color: "#fff",
                fontWeight: "600",
                fontSize: "16px",
                padding: "0 24px",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.opacity = "0.9";
              }}
              onMouseLeave={(e) => {
                e.target.style.opacity = "1";
              }}
            >
              Sign up – it’s free! <ArrowRight size={18} />
            </button>
          </form>

          <p
            style={{
              fontSize: "12px",
              color: "#5e6c84",
              marginBottom: "20px",
            }}
          >
            By entering my email, I acknowledge the{" "}
            <a
              href="#"
              style={{
                color: "#0052cc",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              Atlassian Privacy Policy
            </a>
          </p>

          <a
            href="#"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              color: "#0052cc",
              fontWeight: "600",
              textDecoration: "none",
              fontSize: "15px",
            }}
          >
            <PlayCircle size={20} /> Watch video
          </a>
        </div>

        {/* Right Section */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <img
            src="/videoframe.png"
            alt="Trello Preview"
            style={{
              maxWidth: "100%",
              height: "auto",
              borderRadius: "12px",
              boxShadow: "0 12px 24px rgba(0,0,0,0.1)",
              transition: "transform 0.3s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          />
        </div>
      </div>
    </div>
  );
};

export default HomeComponent;
